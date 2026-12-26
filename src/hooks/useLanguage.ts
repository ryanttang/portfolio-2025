"use client";

import { useCallback, useEffect, useState } from "react";
import { isLang, translate, type Lang } from "@/lib/i18n/translations";

const STORAGE_KEY = "rt_lang";

function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Storage blocked: the choice lasts until the page is left
  }
}

function readStoredLang(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

/** Viewer's language: a ?lang= link wins, then the saved choice, then English. */
export function useLanguage() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isLang(fromUrl)) {
      setLangState(fromUrl);
      storeLang(fromUrl);
      return;
    }
    const stored = readStoredLang();
    if (isLang(stored)) setLangState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = "en";
    };
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    storeLang(next);
    // Keep a ?lang= link in step so a reload doesn't undo the choice. Passing the
    // existing history state keeps the router out of it, so no extra pageview is logged.
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState(window.history.state, "", url);
    }
  }, []);

  const t = useCallback((text: string) => translate(lang, text), [lang]);

  return { lang, setLang, t };
}
