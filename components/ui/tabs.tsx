"use client";

interface TabsProps<T extends string> {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}

export function Tabs<T extends string>({ options, value, onChange }: TabsProps<T>) {
  return (
    <div className="inline-flex rounded-full border border-ink-200 bg-white p-1 text-sm font-semibold text-ink-600 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-200">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-full px-4 py-2 transition ${
            option.value === value
              ? "bg-ink-900 text-white dark:bg-white dark:text-ink-900"
              : "hover:text-ink-900 dark:hover:text-white"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
