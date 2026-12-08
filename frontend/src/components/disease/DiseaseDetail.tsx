import type { LucideIcon } from "lucide-react";
import { CheckCircle2, HelpCircle, Info, Pill, ShieldCheck, Stethoscope } from "lucide-react";
import type { ReactNode } from "react";
import { AGE_LABEL, CATEGORY_LABEL, GENDER_LABEL, SEVERITY_LABEL } from "../../lib/swahili";
import type { Disease, Severity } from "../../lib/types";
import { Badge, type BadgeTone } from "../ui/Badge";
import { Card } from "../ui/Card";
import { RedFlagAlert } from "./RedFlagAlert";
import { SymptomList } from "./SymptomList";

const SEVERITY_TONE: Record<Severity, BadgeTone> = { MILD: "green", MODERATE: "amber", SEVERE: "red" };

interface SectionProps {
  id: string;
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}

function Section({ id, title, icon: Icon, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <Card as="section" aria-labelledby={titleId} className="space-y-4 p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <Icon aria-hidden="true" className="h-6 w-6 text-primary" />
        <h2 id={titleId} className="text-2xl">
          {title}
        </h2>
      </div>
      {children}
    </Card>
  );
}

interface DiseaseDetailProps {
  disease: Disease;
}

export function DiseaseDetail({ disease }: DiseaseDetailProps) {
  return (
    <article className="space-y-8">
      <header className="space-y-4">
        <h1 className="text-4xl sm:text-5xl">{disease.nameSw}</h1>
        <p className="text-lg text-muted">{disease.nameEn}</p>
        <div className="flex flex-wrap gap-2">
          <Badge tone="green">{CATEGORY_LABEL[disease.category]}</Badge>
          <Badge tone={SEVERITY_TONE[disease.severity]}>{SEVERITY_LABEL[disease.severity]}</Badge>
          {disease.gender !== "ALL" ? <Badge>{GENDER_LABEL[disease.gender]}</Badge> : null}
          {disease.ageGroups.length < 5
            ? disease.ageGroups.map((a) => <Badge key={a}>{AGE_LABEL[a]}</Badge>)
            : <Badge>Kila umri</Badge>}
        </div>
      </header>

      <Section id="maelezo" title="Maelezo" icon={Info}>
        <p>{disease.descriptionSw}</p>
      </Section>

      <Section id="dalili" title="Dalili" icon={Stethoscope}>
        <SymptomList items={disease.symptomsSw} icon={CheckCircle2} label="Dalili" />
      </Section>

      <Section id="sababu" title="Sababu" icon={HelpCircle}>
        <SymptomList items={disease.causesSw} icon={CheckCircle2} label="Sababu" />
      </Section>

      <Section id="kinga" title="Kinga" icon={ShieldCheck}>
        <SymptomList items={disease.preventionSw} icon={CheckCircle2} label="Kinga" />
      </Section>

      <Section id="matibabu" title="Matibabu" icon={Pill}>
        <p>{disease.treatmentSw}</p>
      </Section>

      <RedFlagAlert items={disease.redFlagsSw} />
    </article>
  );
}
