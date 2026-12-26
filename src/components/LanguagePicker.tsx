"use client";

import LanguageFlag from "@/components/icons/LanguageFlag";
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
            className={`inline-flex h-8 cursor-pointer items-center gap-1 px-1 sm:px-1.5 text-xs font-semibold transition focus-visible:outline-1 focus-visible:outline-current ${
              selected
                ? "text-[#fdf0d5] underline underline-offset-4"
                : "text-[#a1a1aa] hover:text-white"
            }`}
            style={{ minWidth: "auto", minHeight: "auto" }}
          >
            <LanguageFlag lang={option.code} />
            {option.short}
          </button>
        );
      })}
    </div>
  );
}
