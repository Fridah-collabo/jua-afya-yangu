import { Search } from "lucide-react";
import { AGE_LABEL, CATEGORY_LABEL, GENDER_LABEL } from "../../lib/swahili";
import type { AgeGroup, DiseaseCategory, DiseaseFilterOptions, Gender } from "../../lib/types";
import { Button } from "../ui/Button";
import { Input } from "../ui/Input";
import { Select, type SelectOption } from "../ui/Select";

export interface DiseaseFilterValues {
  search: string;
  category: DiseaseCategory | "";
  ageGroup: AgeGroup | "";
  gender: Gender | "";
}

interface DiseaseFilterBarProps {
  filters: DiseaseFilterOptions | null;
  values: DiseaseFilterValues;
  onChange: (patch: Partial<DiseaseFilterValues>) => void;
  onReset: () => void;
}

export function DiseaseFilterBar({ filters, values, onChange, onReset }: DiseaseFilterBarProps) {
  // Built-in labels keep the bar usable if the filter endpoint is unreachable.
  const categoryOptions: SelectOption[] =
    filters?.categories.map((o) => ({ value: o.value, label: o.labelSw })) ??
    (Object.keys(CATEGORY_LABEL) as DiseaseCategory[]).map((v) => ({ value: v, label: CATEGORY_LABEL[v] }));
  const ageOptions: SelectOption[] =
    filters?.ageGroups.map((o) => ({ value: o.value, label: o.labelSw })) ??
    (Object.keys(AGE_LABEL) as AgeGroup[]).map((v) => ({ value: v, label: AGE_LABEL[v] }));
  const genderOptions: SelectOption[] =
    filters?.genders.map((o) => ({ value: o.value, label: o.labelSw })) ??
    (Object.keys(GENDER_LABEL) as Gender[]).map((v) => ({ value: v, label: GENDER_LABEL[v] }));

  const searchTooShort = values.search.trim().length === 1;
  const hasFilters = Boolean(values.search || values.category || values.ageGroup || values.gender);

  return (
    <form
      role="search"
      aria-label="Chuja magonjwa"
      onSubmit={(e) => e.preventDefault()}
      className="space-y-6"
    >
      <Input
        label="Tafuta ugonjwa"
        type="search"
        value={values.search}
        onChange={(e) => onChange({ search: e.target.value })}
        placeholder="Tafuta ugonjwa…"
        leading={<Search aria-hidden="true" className="h-5 w-5" />}
        hint={searchTooShort ? "Andika herufi mbili au zaidi." : undefined}
        autoComplete="off"
      />
      <Select
        label="Kundi"
        value={values.category}
        onChange={(e) => onChange({ category: e.target.value as DiseaseCategory | "" })}
        options={categoryOptions}
        placeholder="Makundi yote"
      />
      <Select
        label="Umri"
        value={values.ageGroup}
        onChange={(e) => onChange({ ageGroup: e.target.value as AgeGroup | "" })}
        options={ageOptions}
        placeholder="Umri wote"
      />
      <Select
        label="Jinsia"
        value={values.gender}
        onChange={(e) => onChange({ gender: e.target.value as Gender | "" })}
        options={genderOptions}
        placeholder="Jinsia zote"
      />
      {hasFilters ? (
        <Button variant="ghost" onClick={onReset} className="w-full">
          Futa vichujio vyote
        </Button>
      ) : null}
    </form>
  );
}
