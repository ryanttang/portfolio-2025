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
      className="inline-flex shrink-0 overflow-hidden rounded-full border-2 border-[#fdf0d5]/50 bg-[#232323]"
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
            className={`h-11 cursor-pointer px-3 md:px-4 text-sm font-semibold whitespace-nowrap transition focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current ${
              selected
                ? "bg-[#fdf0d5] text-[#18181b]"
                : "text-[#f5f5f5] hover:bg-[#fdf0d5]/15"
            }`}
          >
            <span className="md:hidden">{option.short}</span>
            <span className="hidden md:inline">{option.name}</span>
          </button>
        );
      })}
    </div>
  );
}
