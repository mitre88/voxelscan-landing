"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { Lang } from "@/lib/i18n";

const LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "en", label: "EN", flag: "🇬🇧" },
  { code: "fr", label: "FR", flag: "🇫🇷" },
  { code: "es", label: "ES", flag: "🇪🇸" },
];

export function Navbar() {
  const { lang, setLang, t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Voxy logo mark */}
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #00D4FF, #7B2FFF)",
            }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 7V17L12 22L4 17V7L12 2Z"
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M12 2V22M4 7L20 17M20 7L4 17"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight">VoxelScan</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          <a href="#features" className="hover:text-white transition-colors">{t.nav.features}</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">{t.nav.howItWorks}</a>
          <a href="#export" className="hover:text-white transition-colors">{t.nav.export}</a>
          <a href="#compatibility" className="hover:text-white transition-colors">{t.nav.compatibility}</a>
        </div>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-xl glass">
            {LANGS.map(({ code, label, flag }) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-all ${
                  lang === code
                    ? "bg-cyan-400/20 text-cyan-400 border border-cyan-400/30"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                <span>{flag}</span>
                <span>{label}</span>
              </button>
            ))}
          </div>

          <a
            href="#download"
            className="btn-primary px-5 py-2 rounded-full text-sm font-semibold text-white"
          >
            {t.nav.download}
          </a>
        </div>
      </div>
    </nav>
  );
}
