import type { AgeGroup, DiseaseCategory, Gender, Severity } from "@prisma/client";

export interface SeedDisease {
  slug: string;
  nameSw: string;
  nameEn: string;
  category: DiseaseCategory;
  descriptionSw: string;
  symptomsSw: string[];
  causesSw: string[];
  preventionSw: string[];
  treatmentSw: string;
  redFlagsSw: string[];
  ageGroups: AgeGroup[];
  gender: Gender;
  severity: Severity;
}

export const ALL_AGES: AgeGroup[] = ["INFANT", "CHILD", "TEEN", "ADULT", "ELDERLY"];
