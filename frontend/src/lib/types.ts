export type DiseaseCategory = "COMMUNICABLE" | "NCD" | "CHILD_UNDER5" | "OTHER";
export type AgeGroup = "INFANT" | "CHILD" | "TEEN" | "ADULT" | "ELDERLY";
export type Gender = "ALL" | "MALE" | "FEMALE";
export type Severity = "MILD" | "MODERATE" | "SEVERE";

export interface DiseaseSummary {
  id: string;
  slug: string;
  nameSw: string;
  nameEn: string;
  category: DiseaseCategory;
  ageGroups: AgeGroup[];
  gender: Gender;
  severity: Severity;
}

export interface Disease extends DiseaseSummary {
  descriptionSw: string;
  symptomsSw: string[];
  causesSw: string[];
  preventionSw: string[];
  treatmentSw: string;
  redFlagsSw: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PageMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PageMeta;
}

export interface FilterOption<T extends string = string> {
  value: T;
  labelSw: string;
}

export interface DiseaseFilterOptions {
  categories: FilterOption<DiseaseCategory>[];
  ageGroups: FilterOption<AgeGroup>[];
  genders: FilterOption<Gender>[];
}

export interface DiseaseQuery {
  category?: DiseaseCategory;
  ageGroup?: AgeGroup;
  gender?: Gender;
  search?: string;
  page?: number;
  pageSize?: number;
}

export type HospitalType = "public" | "private" | "fbo" | "ngo" | "uncertain";
export type HospitalTab = "all" | "public" | "private";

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

export interface NearbyResponse {
  data: Hospital[];
  meta: { count: number; radius: number; center: { lat: number; lng: number } };
}

export interface HospitalDetails {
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

export interface Coords {
  lat: number;
  lng: number;
}

export interface ApiErrorBody {
  error: { code: string; message: string; details?: unknown };
}
