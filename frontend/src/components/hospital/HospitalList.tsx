import { Building2 } from "lucide-react";
import type { Hospital } from "../../lib/types";
import { EmptyState } from "../ui/EmptyState";
import { ErrorState } from "../ui/ErrorState";
import { Spinner } from "../ui/Spinner";
import { HospitalCard } from "./HospitalCard";

interface HospitalListProps {
  hospitals: Hospital[];
  loading: boolean;
  error: string | null;
  selectedId: string | null;
  onSelect: (placeId: string) => void;
  onOpenDetails: (placeId: string) => void;
  onRetry: () => void;
  radiusKm: number;
}

export function HospitalList({
  hospitals,
  loading,
  error,
  selectedId,
  onSelect,
  onOpenDetails,
  onRetry,
  radiusKm,
}: HospitalListProps) {
  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner label="Tunatafuta hospitali zilizo karibu nawe…" />
      </div>
    );
  }

  if (error) return <ErrorState message={error} onRetry={onRetry} />;

  if (hospitals.length === 0) {
    return (
      <EmptyState
        icon={Building2}
        title="Hakuna hospitali zilizopatikana"
        description={`Hatukupata hospitali ndani ya kilomita ${radiusKm} za eneo hili. Jaribu kuongeza umbali wa utafutaji au kubadilisha kundi.`}
      />
    );
  }

  return (
    <ul className="space-y-4" aria-label="Orodha ya hospitali">
      {hospitals.map((h) => (
        <HospitalCard
          key={h.placeId}
          hospital={h}
          selected={h.placeId === selectedId}
          onSelect={onSelect}
          onOpenDetails={onOpenDetails}
        />
      ))}
    </ul>
  );
}
