import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n/translations";

// Inline SVG because Windows doesn't render flag emoji. Drawn on a 30x20 grid.
const flags: Record<Lang, ReactNode> = {
  // United States, simplified to stay legible at icon size
  en: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path
        fill="#b22234"
        d="M0 0h30v2.86H0zM0 5.71h30v2.86H0zM0 11.43h30v2.86H0zM0 17.14h30V20H0z"
      />
      <path fill="#3c3b6e" d="M0 0h13v11.43H0z" />
      <g fill="#fff">
        <circle cx="3" cy="3" r="1" />
        <circle cx="6.5" cy="3" r="1" />
        <circle cx="10" cy="3" r="1" />
        <circle cx="4.75" cy="5.7" r="1" />
        <circle cx="8.25" cy="5.7" r="1" />
        <circle cx="3" cy="8.4" r="1" />
        <circle cx="6.5" cy="8.4" r="1" />
        <circle cx="10" cy="8.4" r="1" />
      </g>
    </>
  ),
  // Vietnam
  vi: (
    <>
      <path fill="#da251d" d="M0 0h30v20H0z" />
      <path
        fill="#ff0"
        d="M15 4l1.35 4.15h4.36l-3.53 2.56 1.35 4.14L15 12.29l-3.53 2.56 1.35-4.14-3.53-2.56h4.36z"
      />
    </>
  ),
  // Mexico, with the eagle emblem simplified (without it, this reads as Italy)
  es: (
    <>
      <path fill="#fff" d="M0 0h30v20H0z" />
      <path fill="#006847" d="M0 0h10v20H0z" />
      <path fill="#ce1126" d="M20 0h10v20H20z" />
      <ellipse cx="15" cy="9.3" rx="2.6" ry="3" fill="#8c5a2b" />
      <path
        fill="none"
        stroke="#3f8f3a"
        strokeWidth="1.3"
        strokeLinecap="round"
        d="M11.6 10.6a3.6 3.6 0 0 0 6.8 0"
      />
    </>
  ),
};

export default function LanguageFlag({ lang }: { lang: Lang }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 30 20"
      className="h-[11px] w-[16px] shrink-0 rounded-[2px]"
    >
      {flags[lang]}
    </svg>
  );
}
