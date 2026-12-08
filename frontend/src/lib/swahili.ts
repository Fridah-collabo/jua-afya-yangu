import type { AgeGroup, DiseaseCategory, Gender, HospitalType, Severity } from "./types";

export const CATEGORY_LABEL: Record<DiseaseCategory, string> = {
  COMMUNICABLE: "Magonjwa ya kuambukiza",
  NCD: "Magonjwa yasiyoambukiza",
  CHILD_UNDER5: "Watoto chini ya miaka 5",
  OTHER: "Mengineyo",
};

export const AGE_LABEL: Record<AgeGroup, string> = {
  INFANT: "Watoto wachanga (0–5)",
  CHILD: "Watoto (6–12)",
  TEEN: "Vijana (13–19)",
  ADULT: "Watu wazima (20–59)",
  ELDERLY: "Wazee (60+)",
};

export const GENDER_LABEL: Record<Gender, string> = {
  ALL: "Wote",
  MALE: "Wanaume",
  FEMALE: "Wanawake",
};

export const SEVERITY_LABEL: Record<Severity, string> = {
  MILD: "Hali nyepesi",
  MODERATE: "Hali ya wastani",
  SEVERE: "Hali ya hatari",
};

export const HOSPITAL_TYPE_LABEL: Record<HospitalType, string> = {
  public: "Ya serikali",
  private: "Ya private",
  fbo: "Ya kidini (mission)",
  ngo: "Ya NGO",
  uncertain: "Haijulikani kama ni ya serikali au private",
};

export function formatDistance(meters: number): string {
  if (meters < 1000) return `Mita ${Math.round(meters / 10) * 10}`;
  return `Kilomita ${(meters / 1000).toFixed(1)}`;
}

export function directionsUrl(lat: number, lng: number): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}
