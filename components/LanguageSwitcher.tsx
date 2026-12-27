"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { Lang } from "@/lib/i18n";

const LANG_OPTIONS: { code: Lang; label: string; name: string }[] = [
  { code: "es", label: "ES", name: "Español" },
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
];

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center rounded-full bg-md-surface p-0.5 md-border"
    >
      {LANG_OPTIONS.map((opt) => {
        const active = lang === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-pressed={active}
            aria-label={opt.name}
            className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors duration-150 ${
              active
                ? "bg-md-primary-container text-md-on-primary-container"
                : "text-md-on-surface-variant hover:text-md-on-surface hover:bg-md-surface-high"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
