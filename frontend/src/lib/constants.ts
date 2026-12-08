import type { Coords, HospitalTab } from "./types";

export const API_URL: string = (import.meta.env.VITE_API_URL ?? "http://localhost:4000").replace(/\/$/, "");
export const GOOGLE_MAPS_KEY: string = import.meta.env.VITE_GOOGLE_MAPS_KEY ?? "";

export const APP_NAME = "Jua Afya Yangu";
export const SLOGAN = "Jua afya yako. Chukua hatua mapema.";

export const DISCLAIMER = "Taarifa hizi si mbadala wa ushauri wa daktari. Kama una wasiwasi, nenda hospitali.";

/** Emergency contacts shown in the footer. 1195 is the national gender-based violence helpline, not a general emergency line. */
export const EMERGENCY = {
  general: [
    { label: "999", href: "tel:999" },
    { label: "112", href: "tel:112" },
  ],
  gbv: { label: "1195", href: "tel:1195" },
} as const;

export const DEFAULT_RADIUS_METERS = 5000;

export const RADIUS_OPTIONS: { value: string; label: string }[] = [
  { value: "2000", label: "Kilomita 2" },
  { value: "5000", label: "Kilomita 5" },
  { value: "10000", label: "Kilomita 10" },
  { value: "20000", label: "Kilomita 20" },
];

export const HOSPITAL_TABS: { value: HospitalTab; label: string }[] = [
  { value: "all", label: "Zote" },
  { value: "public", label: "Za Serikali" },
  { value: "private", label: "Za Kibinafsi" },
];

export interface County {
  name: string;
  center: Coords;
}

/** Hardcoded city centers used when location permission is denied. */
export const COUNTIES: County[] = [
  { name: "Nairobi", center: { lat: -1.2921, lng: 36.8219 } },
  { name: "Mombasa", center: { lat: -4.0435, lng: 39.6682 } },
  { name: "Kisumu", center: { lat: -0.0917, lng: 34.768 } },
  { name: "Nakuru", center: { lat: -0.3031, lng: 36.08 } },
  { name: "Eldoret", center: { lat: 0.5143, lng: 35.2698 } },
  { name: "Thika", center: { lat: -1.0396, lng: 37.09 } },
  { name: "Nyeri", center: { lat: -0.4201, lng: 36.9476 } },
  { name: "Machakos", center: { lat: -1.5177, lng: 37.2634 } },
  { name: "Kisii", center: { lat: -0.6773, lng: 34.7796 } },
  { name: "Meru", center: { lat: 0.047, lng: 37.6559 } },
  { name: "Kakamega", center: { lat: 0.2827, lng: 34.7519 } },
  { name: "Garissa", center: { lat: -0.4532, lng: 39.6461 } },
  { name: "Malindi", center: { lat: -3.2192, lng: 40.1169 } },
  { name: "Dar es Salaam", center: { lat: -6.7924, lng: 39.2083 } },
  { name: "Dodoma", center: { lat: -6.163, lng: 35.7516 } },
  { name: "Arusha", center: { lat: -3.3869, lng: 36.683 } },
  { name: "Mwanza", center: { lat: -2.5164, lng: 32.9175 } },
];
