import { Loader2 } from "lucide-react";

interface SpinnerProps {
  label?: string;
  className?: string;
}

export function Spinner({ label = "Inapakia…", className = "" }: SpinnerProps) {
  return (
    <span role="status" className={`inline-flex items-center gap-3 text-muted ${className}`}>
      <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin text-primary" />
      <span>{label}</span>
    </span>
  );
}
