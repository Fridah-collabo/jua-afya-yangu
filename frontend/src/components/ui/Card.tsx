import { createElement, type HTMLAttributes, type ReactNode } from "react";

type CardTag = "div" | "article" | "section" | "li" | "aside";

interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardTag;
  children: ReactNode;
}

export const CARD_CLASSES =
  "rounded-2xl border border-[rgba(15,92,63,0.08)] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.06)]";

export function Card({ as = "div", className = "", children, ...rest }: CardProps) {
  return createElement(as, { className: `${CARD_CLASSES} ${className}`.trim(), ...rest }, children);
}
