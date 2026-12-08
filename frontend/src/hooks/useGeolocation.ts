import { useCallback, useState } from "react";
import { COUNTIES } from "../lib/constants";
import type { Coords } from "../lib/types";

export type GeoStatus = "idle" | "loading" | "granted" | "denied" | "unavailable" | "error";
export type GeoSource = "gps" | "manual";

interface GeoState {
  status: GeoStatus;
  coords: Coords | null;
  source: GeoSource | null;
  countyName: string | null;
}

const INITIAL: GeoState = { status: "idle", coords: null, source: null, countyName: null };

/**
 * Wraps navigator.geolocation. If permission is denied (or unsupported) the caller
 * can fall back to selectCounty(), which uses hardcoded city centers.
 */
export function useGeolocation() {
  const [state, setState] = useState<GeoState>(INITIAL);

  const request = useCallback((): void => {
    if (!("geolocation" in navigator)) {
      setState((s) => ({ ...s, status: "unavailable" }));
      return;
    }
    setState((s) => ({ ...s, status: "loading" }));
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setState({
          status: "granted",
          coords: { lat: pos.coords.latitude, lng: pos.coords.longitude },
          source: "gps",
          countyName: null,
        });
      },
      (err) => {
        setState((s) => ({ ...s, status: err.code === err.PERMISSION_DENIED ? "denied" : "error" }));
      },
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 300_000 },
    );
  }, []);

  const selectCounty = useCallback((name: string): void => {
    const county = COUNTIES.find((c) => c.name === name);
    if (!county) return;
    setState({ status: "granted", coords: county.center, source: "manual", countyName: county.name });
  }, []);

  return { ...state, request, selectCounty };
}
