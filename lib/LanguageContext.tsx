"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { translations, Lang, Translations } from "./i18n";

type LanguageContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "en",
  setLang: () => {},
  t: translations.en,
});

const SUPPORTED: Lang[] = ["en", "fr", "es"];

function detectLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const stored = localStorage.getItem("voxelscan-lang") as Lang | null;
    if (stored && SUPPORTED.includes(stored)) return stored;
    const browser = navigator.language?.toLowerCase().split("-")[0];
    if (browser === "fr" || browser === "es") return browser;
  } catch {
    // ignore — localStorage may be blocked in private mode
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Initial render must match server output to avoid hydration mismatch.
  // The inline no-flash script in <head> already sets <html lang> correctly,
  // so screen readers and CSS see the right language immediately. The visible
  // text content swaps once useEffect runs (single re-render, no flash for
  // returning users since they're served the same static HTML either way).
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const detected = detectLang();
    if (detected !== "en") setLangState(detected);
    document.documentElement.lang = detected;
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("voxelscan-lang", l);
    } catch {
      // ignore
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = l;
      document.documentElement.setAttribute("data-lang", l);
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
