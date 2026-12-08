import { API_URL } from "./constants";
import type {
  ApiErrorBody,
  Disease,
  DiseaseFilterOptions,
  DiseaseQuery,
  DiseaseSummary,
  HospitalDetails,
  HospitalTab,
  NearbyResponse,
  Paginated,
} from "./types";

export class ApiError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

function isErrorBody(value: unknown): value is ApiErrorBody {
  if (typeof value !== "object" || value === null) return false;
  const err = (value as { error?: unknown }).error;
  return (
    typeof err === "object" &&
    err !== null &&
    typeof (err as { code?: unknown }).code === "string" &&
    typeof (err as { message?: unknown }).message === "string"
  );
}

async function get<T>(path: string, params: Record<string, string | number | undefined> = {}, signal?: AbortSignal): Promise<T> {
  const url = new URL(`${API_URL}${path}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") url.searchParams.set(key, String(value));
  }

  let res: Response;
  try {
    res = await fetch(url, { signal, headers: { Accept: "application/json" } });
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err;
    throw new ApiError(0, "NETWORK_ERROR", "Hatuwezi kuunganisha. Angalia internet yako kisha ujaribu tena.");
  }

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    // Non-JSON body: handled below.
  }

  if (!res.ok) {
    if (isErrorBody(body)) throw new ApiError(res.status, body.error.code, body.error.message);
    throw new ApiError(res.status, "UNKNOWN_ERROR", "Kuna tatizo. Tafadhali jaribu tena baadaye.");
  }
  return body as T;
}

export function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === "AbortError";
}

export function errorMessage(err: unknown): string {
  if (err instanceof ApiError) return err.message;
  return "Kuna tatizo. Tafadhali jaribu tena.";
}

export function getDiseases(query: DiseaseQuery, signal?: AbortSignal): Promise<Paginated<DiseaseSummary>> {
  return get<Paginated<DiseaseSummary>>("/api/diseases", { ...query }, signal);
}

export function getDisease(slug: string, signal?: AbortSignal): Promise<Disease> {
  return get<Disease>(`/api/diseases/${encodeURIComponent(slug)}`, {}, signal);
}

export function getDiseaseFilters(signal?: AbortSignal): Promise<DiseaseFilterOptions> {
  return get<DiseaseFilterOptions>("/api/diseases/meta/filters", {}, signal);
}

export function getNearbyHospitals(
  args: { lat: number; lng: number; radius: number; type: HospitalTab },
  signal?: AbortSignal,
): Promise<NearbyResponse> {
  return get<NearbyResponse>("/api/hospitals/nearby", args, signal);
}

export function getHospitalDetails(placeId: string, signal?: AbortSignal): Promise<HospitalDetails> {
  return get<HospitalDetails>(`/api/hospitals/details/${encodeURIComponent(placeId)}`, {}, signal);
}
