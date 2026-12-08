import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AGE_LABEL, CATEGORY_LABEL, GENDER_LABEL, SEVERITY_LABEL } from "../../lib/swahili";
import type { DiseaseSummary, Severity } from "../../lib/types";
import { Badge, type BadgeTone } from "../ui/Badge";
import { Card } from "../ui/Card";

const SEVERITY_TONE: Record<Severity, BadgeTone> = {
  MILD: "green",
  MODERATE: "amber",
  SEVERE: "red",
};

interface DiseaseCardProps {
  disease: DiseaseSummary;
}

export function DiseaseCard({ disease }: DiseaseCardProps) {
  const ages =
    disease.ageGroups.length === 5
      ? "Kila umri"
      : disease.ageGroups.map((a) => AGE_LABEL[a].replace(/ \(.*\)/, "")).join(", ");

  return (
    <li className="h-full">
      <Link to={`/magonjwa/${disease.slug}`} className="group block h-full rounded-2xl">
        <Card className="flex h-full flex-col space-y-4 p-6 transition-colors group-hover:border-primary/40">
          <div className="space-y-1">
            <h3 className="text-xl">{disease.nameSw}</h3>
            <p className="text-base text-muted">{disease.nameEn}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge tone="green">{CATEGORY_LABEL[disease.category]}</Badge>
            <Badge tone={SEVERITY_TONE[disease.severity]}>{SEVERITY_LABEL[disease.severity]}</Badge>
            {disease.gender !== "ALL" ? <Badge tone="neutral">{GENDER_LABEL[disease.gender]}</Badge> : null}
          </div>

          <p className="text-base text-muted">Umri: {ages}</p>

          <span className="mt-auto inline-flex items-center gap-2 font-semibold text-primary">
            Soma zaidi
            <ArrowRight aria-hidden="true" className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </span>
        </Card>
      </Link>
    </li>
  );
}
