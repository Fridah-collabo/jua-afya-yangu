import { Info } from "lucide-react";
import { DISCLAIMER } from "../../lib/constants";

export function HospitalDisclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start gap-3 rounded-xl bg-primary-tint p-4 text-base text-ink ${className}`}>
      <Info aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-primary" />
      <span>{DISCLAIMER}</span>
    </p>
  );
}
