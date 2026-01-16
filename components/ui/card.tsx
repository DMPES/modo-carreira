import { type HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: "default" | "highlight";
}

export function Card({ tone = "default", className = "", ...props }: CardProps) {
  const toneClass =
    tone === "highlight"
      ? "border-accent-500/40 bg-gradient-to-br from-white via-white to-accent-500/10 dark:from-ink-900 dark:via-ink-900 dark:to-accent-500/10"
      : "";
  return <div className={`card-surface ${toneClass} ${className}`} {...props} />;
}
