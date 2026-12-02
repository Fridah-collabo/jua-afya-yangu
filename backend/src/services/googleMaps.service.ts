import { env } from "../config/env";
import { AppError } from "../utils/errors";
import { logger } from "../utils/logger";
import { MESSAGES_SW } from "../utils/swahili";

export type HospitalType = "public" | "private" | "fbo" | "ngo" | "uncertain";

const GOOGLE_TIMEOUT_MS = 8000;
const NEARBY_URL = "https://places.googleapis.com/v1/places:searchNearby";
const DETAILS_URL = "https://places.googleapis.com/v1/places";

// ---------------------------------------------------------------------------
// Classification heuristic
// ---------------------------------------------------------------------------
// LIMITATION: the Places API does NOT expose whether a facility is public or
// private. The primary source of truth is the Kenya Health Facility Registry
// (see lookupFacilityOwnership). When the registry has no match (or times out)
// we fall back to this name-based heuristic, which is only a best guess:
//   - it works for Kenyan naming conventions ("County Referral Hospital",
//     "Level 4") and a few well-known private brands;
//   - it will miss facilities with neutral names and can be wrong when a
//     private clinic borrows a public-sounding word;
//   - unknown names return null and are reported as "uncertain" to the user.
// Extend the lists below as real-world gaps are found. Matching is on whole
// words so that "mater" does not match "maternity".
// ---------------------------------------------------------------------------

const PUBLIC_MARKERS = [
  "county",
  "district",
  "sub-county",
  "subcounty",
  "sub county",
  "referral",
  "government",
  "level 4",
  "level 5",
  "level 6",
  "kenyatta national",
  "kenyatta university teaching", // state-owned teaching & referral hospital
  "muhimbili", // Tanzania national hospital
  "regional hospital",
  "wilaya",
  "mkoa",
];

/** Mission hospitals are faith-based: partnered with government, so they show under "public". */
const FBO_MARKERS = ["mission", "catholic", "pcea", "anglican"];

const PRIVATE_MARKERS = [
  "nairobi women",
  "aga khan",
  "mp shah",
  "mater",
  "avenue",
  "the nairobi hospital",
];

function toWordRegex(markers: string[]): RegExp {
  const escaped = markers.map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"));
  return new RegExp(`(?:^|[^a-z0-9])(?:${escaped.join("|")})(?:$|[^a-z0-9])`, "i");
}

const PUBLIC_RE = toWordRegex(PUBLIC_MARKERS);
const FBO_RE = toWordRegex(FBO_MARKERS);
const PRIVATE_RE = toWordRegex(PRIVATE_MARKERS);

/** Best-effort guess from the facility name. Returns null when there is no signal. */
export function classifyHospital(name: string): "public" | "private" | "fbo" | null {
  // Well-known private brands win over generic public words in their names.
  if (PRIVATE_RE.test(name)) return "private";
  if (FBO_RE.test(name)) return "fbo";
  if (PUBLIC_RE.test(name)) return "public";
  return null;
}

// ---------------------------------------------------------------------------
// Google Places (New)
// ---------------------------------------------------------------------------

export interface GooglePlaceSummary {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  rating: number | null;
  openNow: boolean | null;
}

export interface GooglePlaceDetails {
  placeId: string;
  name: string;
  address: string;
  phone: string | null;
  website: string | null;
  openNow: boolean | null;
  hours: string[] | null;
  lat: number;
  lng: number;
}

interface RawPlace {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  location?: { latitude?: number; longitude?: number };
  rating?: number;
  currentOpeningHours?: { openNow?: boolean; weekdayDescriptions?: string[] };
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
}

async function googleFetch(url: string, init: RequestInit & { headers: Record<string, string> }): Promise<Response> {
  try {
    return await fetch(url, {
      ...init,
      headers: { ...init.headers, "X-Goog-Api-Key": env.GOOGLE_PLACES_KEY },
      signal: AbortSignal.timeout(GOOGLE_TIMEOUT_MS),
    });
  } catch (err) {
    logger.error({ err }, "google places request failed (network/timeout)");
    throw new AppError(502, "GOOGLE_UPSTREAM_ERROR", MESSAGES_SW.googleUpstream);
  }
}

async function readGoogleError(res: Response): Promise<string> {
  try {
    return (await res.text()).slice(0, 500);
  } catch {
    return "";
  }
}

export async function searchNearbyPlaces(lat: number, lng: number, radius: number): Promise<GooglePlaceSummary[]> {
  const res = await googleFetch(NEARBY_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.currentOpeningHours.openNow",
    },
    body: JSON.stringify({
      includedTypes: ["hospital"],
      locationRestriction: { circle: { center: { latitude: lat, longitude: lng }, radius } },
      maxResultCount: 20,
      languageCode: "sw",
    }),
  });

  if (!res.ok) {
    logger.error({ status: res.status, body: await readGoogleError(res) }, "google searchNearby returned an error");
    throw new AppError(502, "GOOGLE_UPSTREAM_ERROR", MESSAGES_SW.googleUpstream);
  }

  const json = (await res.json()) as { places?: RawPlace[] };
  const places: GooglePlaceSummary[] = [];

  for (const p of json.places ?? []) {
    const name = p.displayName?.text;
    const plat = p.location?.latitude;
    const plng = p.location?.longitude;
    if (!p.id || !name || typeof plat !== "number" || typeof plng !== "number") continue;
    places.push({
      id: p.id,
      name,
      address: p.formattedAddress ?? "",
      lat: plat,
      lng: plng,
      rating: typeof p.rating === "number" ? p.rating : null,
      openNow: typeof p.currentOpeningHours?.openNow === "boolean" ? p.currentOpeningHours.openNow : null,
    });
  }
  return places;
}

export async function fetchPlaceDetails(placeId: string): Promise<GooglePlaceDetails> {
  // NOTE: the spec asked for `formattedPhoneNumber`, which is a field of the legacy
  // Places API. Places API (New) rejects unknown fields with HTTP 400, so we request
  // its equivalents: nationalPhoneNumber / internationalPhoneNumber.
  const res = await googleFetch(`${DETAILS_URL}/${encodeURIComponent(placeId)}`, {
    method: "GET",
    headers: {
      "X-Goog-FieldMask":
        "id,displayName,formattedAddress,nationalPhoneNumber,internationalPhoneNumber,websiteUri,currentOpeningHours,location",
    },
  });

  if (res.status === 404) throw new AppError(404, "PLACE_NOT_FOUND", MESSAGES_SW.placeNotFound);
  if (!res.ok) {
    logger.error({ status: res.status, body: await readGoogleError(res) }, "google place details returned an error");
    throw new AppError(502, "GOOGLE_UPSTREAM_ERROR", MESSAGES_SW.googleUpstream);
  }

  const p = (await res.json()) as RawPlace;
  const lat = p.location?.latitude;
  const lng = p.location?.longitude;
  if (!p.id || typeof lat !== "number" || typeof lng !== "number") {
    throw new AppError(404, "PLACE_NOT_FOUND", MESSAGES_SW.placeNotFound);
  }

  return {
    placeId: p.id,
    name: p.displayName?.text ?? "",
    address: p.formattedAddress ?? "",
    phone: p.nationalPhoneNumber ?? p.internationalPhoneNumber ?? null,
    website: p.websiteUri ?? null,
    openNow: typeof p.currentOpeningHours?.openNow === "boolean" ? p.currentOpeningHours.openNow : null,
    hours: p.currentOpeningHours?.weekdayDescriptions?.length ? p.currentOpeningHours.weekdayDescriptions : null,
    lat,
    lng,
  };
}

// ---------------------------------------------------------------------------
// Kenya Health Facility Registry
// ---------------------------------------------------------------------------

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function normaliseName(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function firstString(rec: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const v = rec[key];
    if (typeof v === "string" && v.trim()) return v;
    if (isRecord(v) && typeof v["name"] === "string") return v["name"];
  }
  return null;
}

/** The registry's response envelope is not formally documented, so accept the common shapes. */
function extractRecords(json: unknown): Record<string, unknown>[] {
  if (Array.isArray(json)) return json.filter(isRecord);
  if (isRecord(json)) {
    for (const key of ["data", "results", "facilities", "content", "items"]) {
      const inner = json[key];
      if (Array.isArray(inner)) return inner.filter(isRecord);
      if (isRecord(inner)) {
        const nested = extractRecords(inner);
        if (nested.length) return nested;
      }
    }
  }
  return [];
}

export function mapOwnership(raw: string): HospitalType | null {
  const v = raw.toLowerCase();
  if (/(faith|fbo|church|mission|catholic|christian|muslim)/.test(v)) return "fbo";
  if (/(ngo|non[\s-]?gov|community)/.test(v)) return "ngo";
  if (v.includes("private")) return "private";
  if (/(public|ministry of health|moh|county|government|national)/.test(v)) return "public";
  return null;
}

/**
 * Looks a facility up by name in the Kenya Health Facility Registry.
 * Returns null on timeout, HTTP error, or no usable match so the caller can fall back.
 */
export async function lookupFacilityOwnership(displayName: string): Promise<HospitalType | null> {
  const url = `${env.KENYA_FACILITY_REGISTRY_URL}?name=${encodeURIComponent(displayName)}`;
  try {
    const res = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(env.KENYA_FACILITY_REGISTRY_TIMEOUT_MS),
    });
    if (!res.ok) return null;

    const records = extractRecords(await res.json());
    const wanted = normaliseName(displayName);

    const match = records.find((rec) => {
      const name = firstString(rec, ["name", "facility_name", "facilityName", "official_name", "officialName"]);
      if (!name) return false;
      const n = normaliseName(name);
      return n === wanted || n.includes(wanted) || wanted.includes(n);
    });
    if (!match) return null;

    const ownership = firstString(match, ["facilityOwnership", "facility_ownership", "ownership", "owner"]);
    return ownership ? mapOwnership(ownership) : null;
  } catch {
    // Timeouts and network errors are expected; the heuristic takes over.
    return null;
  }
}
