import type { Prisma } from "@prisma/client";
import { logger } from "../utils/logger";
import { prisma } from "../utils/prisma";
import type { NearbyQuery } from "../utils/validators";
import {
  classifyHospital,
  fetchPlaceDetails,
  lookupFacilityOwnership,
  searchNearbyPlaces,
  type GooglePlaceDetails,
  type HospitalType,
} from "./googleMaps.service";

const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const REGISTRY_CONCURRENCY = 5;

export interface Hospital {
  placeId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number | null;
  openNow: boolean | null;
  distanceMeters: number;
  type: HospitalType;
}

export interface NearbyResult {
  data: Hospital[];
  meta: { count: number; radius: number; center: { lat: number; lng: number } };
}

/** Great-circle distance in meters between two WGS84 points. */
export function haversineMeters(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371008.8;
  const toRad = (d: number): number => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(a))));
}

function matchesType(h: Hospital, type: NearbyQuery["type"]): boolean {
  switch (type) {
    case "all":
      return true;
    case "public":
      // Mission (FBO) facilities are government-partnered and open to the public.
      return h.type === "public" || h.type === "fbo";
    case "private":
      return h.type === "private";
  }
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await fn(items[index] as T);
    }
  });
  await Promise.all(workers);
  return results;
}

function isHospitalArray(value: unknown): value is Hospital[] {
  return (
    Array.isArray(value) &&
    value.every(
      (h) =>
        typeof h === "object" &&
        h !== null &&
        typeof (h as Hospital).placeId === "string" &&
        typeof (h as Hospital).lat === "number" &&
        typeof (h as Hospital).lng === "number",
    )
  );
}

function withDistances(hospitals: Hospital[], lat: number, lng: number): Hospital[] {
  return hospitals
    .map((h) => ({ ...h, distanceMeters: haversineMeters(lat, lng, h.lat, h.lng) }))
    .sort((a, b) => a.distanceMeters - b.distanceMeters);
}

async function readNearbyCache(key: string): Promise<Hospital[] | null> {
  try {
    const row = await prisma.hospitalCache.findUnique({ where: { cacheKey: key } });
    if (row && row.expiresAt > new Date() && isHospitalArray(row.payload)) return row.payload;
  } catch (err) {
    logger.warn({ err }, "hospital cache read failed; continuing without cache");
  }
  return null;
}

async function writeNearbyCache(key: string, hospitals: Hospital[]): Promise<void> {
  try {
    const payload = hospitals as unknown as Prisma.InputJsonValue;
    const expiresAt = new Date(Date.now() + CACHE_TTL_MS);
    await prisma.hospitalCache.upsert({
      where: { cacheKey: key },
      create: { cacheKey: key, payload, expiresAt },
      update: { payload, expiresAt },
    });
    // Opportunistic cleanup keeps the table small without a cron job.
    await prisma.hospitalCache.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  } catch (err) {
    logger.warn({ err }, "hospital cache write failed");
  }
}

export async function getNearbyHospitals(query: NearbyQuery): Promise<NearbyResult> {
  const { lat, lng, radius, type } = query;
  const cacheKey = `${lat.toFixed(3)}:${lng.toFixed(3)}:${radius}:${type}`;

  const meta = (count: number): NearbyResult["meta"] => ({ count, radius, center: { lat, lng } });

  const cached = await readNearbyCache(cacheKey);
  if (cached) {
    // The key is rounded to ~110 m, so distances are recomputed from the exact request point.
    const data = withDistances(cached, lat, lng);
    return { data, meta: meta(data.length) };
  }

  const places = await searchNearbyPlaces(lat, lng, radius);

  const classified = await mapWithConcurrency(places, REGISTRY_CONCURRENCY, async (place): Promise<Hospital> => {
    // 1) authoritative registry, 2) name heuristic, 3) uncertain
    const fromRegistry = await lookupFacilityOwnership(place.name);
    const resolved: HospitalType = fromRegistry ?? classifyHospital(place.name) ?? "uncertain";
    return {
      placeId: place.id,
      name: place.name,
      address: place.address,
      lat: place.lat,
      lng: place.lng,
      rating: place.rating,
      openNow: place.openNow,
      distanceMeters: haversineMeters(lat, lng, place.lat, place.lng),
      type: resolved,
    };
  });

  const data = withDistances(
    classified.filter((h) => matchesType(h, type)),
    lat,
    lng,
  );

  await writeNearbyCache(cacheKey, data);
  return { data, meta: meta(data.length) };
}

function isDetails(value: unknown): value is GooglePlaceDetails {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as GooglePlaceDetails).placeId === "string" &&
    typeof (value as GooglePlaceDetails).lat === "number"
  );
}

export async function getHospitalDetails(placeId: string): Promise<GooglePlaceDetails> {
  try {
    const row = await prisma.hospitalDetailCache.findUnique({ where: { placeId } });
    if (row && row.expiresAt > new Date() && isDetails(row.payload)) return row.payload;
  } catch (err) {
    logger.warn({ err }, "hospital detail cache read failed; continuing without cache");
  }

  const details = await fetchPlaceDetails(placeId);

  try {
    const payload = details as unknown as Prisma.InputJsonValue;
    const expiresAt = new Date(Date.now() + CACHE_TTL_MS);
    await prisma.hospitalDetailCache.upsert({
      where: { placeId },
      create: { placeId, payload, expiresAt },
      update: { payload, expiresAt },
    });
    await prisma.hospitalDetailCache.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  } catch (err) {
    logger.warn({ err }, "hospital detail cache write failed");
  }

  return details;
}
