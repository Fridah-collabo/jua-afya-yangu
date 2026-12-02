import type { LucideIcon } from "lucide-react";

interface SymptomListProps {
  items: string[];
  icon: LucideIcon;
  /** Accessible name for the list, e.g. "Dalili". */
  label: string;
}

export function SymptomList({ items, icon: Icon, label }: SymptomListProps) {
  return (
    <ul aria-label={label} className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Icon aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
