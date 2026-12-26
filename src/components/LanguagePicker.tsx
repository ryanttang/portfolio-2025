"use client";

import { languages, type Lang } from "@/lib/i18n/translations";

export default function LanguagePicker({
  lang,
  onChange,
  label,
}: {
  lang: Lang;
  onChange: (lang: Lang) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex shrink-0 rounded-md bg-[#18181b]/70"
      style={{ fontFamily: "var(--font-saira), Saira, sans-serif" }}
    >
      {languages.map((option) => {
        const selected = option.code === lang;
        return (
          <button
            key={option.code}
            type="button"
            lang={option.code}
            title={option.name}
            aria-label={option.name}
            aria-pressed={selected}
            onClick={() => onChange(option.code)}
            className={`h-8 w-7 cursor-pointer text-xs font-semibold transition focus-visible:outline-1 focus-visible:outline-current ${
              selected
                ? "text-[#fdf0d5] underline underline-offset-4"
                : "text-[#a1a1aa] hover:text-white"
            }`}
            style={{ minWidth: "auto", minHeight: "auto" }}
          >
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
