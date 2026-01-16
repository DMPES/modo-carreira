import { type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
}

export function Input({ label, hint, className = "", ...props }: InputProps) {
  return (
    <label className="flex flex-col gap-2 text-sm font-semibold text-ink-600 dark:text-ink-200">
      {label && <span>{label}</span>}
      <input
        className={`rounded-2xl border border-ink-200 bg-white px-4 py-3 text-sm text-ink-900 shadow-sm focus:border-accent-500 focus:outline-none dark:border-ink-700 dark:bg-ink-900 dark:text-white ${className}`}
        {...props}
      />
      {hint && <span className="text-xs font-normal text-ink-500 dark:text-ink-400">{hint}</span>}
    </label>
  );
}
