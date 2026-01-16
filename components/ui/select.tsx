import { type SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
}

export function Select({ label, hint, className = "", children, ...props }: SelectProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-ink-600 dark:text-ink-200">
      {label && <span>{label}</span>}
      <select
        className={`rounded-2xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm focus:border-accent-500 focus:outline-none dark:border-ink-700 dark:bg-ink-900 dark:text-white ${className}`}
        {...props}
      >
        {children}
      </select>
      {hint && <span className="text-xs font-normal text-ink-500 dark:text-ink-400">{hint}</span>}
    </label>
  );
}
