import { AlertTriangle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { buttonClasses } from "../ui/Button";

interface RedFlagAlertProps {
  items: string[];
}

export function RedFlagAlert({ items }: RedFlagAlertProps) {
  return (
    <section
      aria-labelledby="red-flags-title"
      className="space-y-6 rounded-2xl border-2 border-alert bg-alert-tint p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <AlertTriangle aria-hidden="true" className="h-8 w-8 shrink-0 text-alert" />
        <h2 id="red-flags-title" className="text-2xl text-alert">
          Alama za hatari
        </h2>
      </div>
      <p className="text-lg font-semibold text-ink">Ukiona mojawapo ya dalili hizi, nenda hospitali mara moja:</p>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span aria-hidden="true" className="mt-2.5 h-2.5 w-2.5 shrink-0 rounded-full bg-alert" />
            <span className="font-medium text-ink">{item}</span>
          </li>
        ))}
      </ul>
      <Link
        to="/hospitali?locate=1"
        className={buttonClasses("primary", "lg", "w-full bg-alert hover:bg-[#8F1C13] sm:w-auto")}
      >
        Tafuta hospitali iliyo karibu
        <ArrowRight aria-hidden="true" className="h-5 w-5" />
      </Link>
    </section>
  );
}
