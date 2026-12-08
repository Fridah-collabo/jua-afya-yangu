import type { ReactNode } from "react";

export type BadgeTone = "neutral" | "green" | "amber" | "red";

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-sand text-ink",
  green: "bg-primary-tint text-primary",
  amber: "bg-[#FBEBCF] text-ink",
  red: "bg-alert-tint text-alert",
};

interface BadgeProps {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}

export function Badge({ tone = "neutral", children, className = "" }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}
