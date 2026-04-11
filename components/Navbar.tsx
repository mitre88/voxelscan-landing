"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Navbar() {
  const { t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 py-4">
      <div className="mx-auto max-w-6xl flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-shrink-0">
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

        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <LanguageSwitcher />

          <a
            href="#download"
            className="btn-primary px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap"
          >
            {t.nav.download}
          </a>
        </div>
      </div>
    </nav>
  );
}
