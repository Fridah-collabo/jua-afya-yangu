import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center space-y-4 rounded-2xl border border-dashed border-primary/25 px-6 py-12 text-center">
      <Icon aria-hidden="true" className="h-10 w-10 text-primary" />
      <h2 className="text-xl">{title}</h2>
      <p className="max-w-md text-muted">{description}</p>
      {action}
    </div>
  );
}
