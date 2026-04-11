"use client";

import { AnimatedSection } from "./AnimatedSection";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export function DownloadSection() {
  const { t } = useLanguage();

  return (
    <section className="py-32 px-6 relative" id="download">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-4xl relative">
        <AnimatedSection direction="scale">
          <div className="relative rounded-3xl p-12 text-center overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(0, 212, 255, 0.08), rgba(123, 47, 255, 0.08))",
              border: "1px solid rgba(0, 212, 255, 0.15)",
            }}>
            {/* Background orbs */}
            <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, #00D4FF, transparent 70%)" }} />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-20 pointer-events-none"
              style={{ background: "radial-gradient(circle, #7B2FFF, transparent 70%)" }} />

            <div className="relative">
              {/* Logo mark */}
              <div className="w-20 h-20 rounded-3xl mx-auto mb-6 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #7B2FFF)",
                  boxShadow: "0 20px 60px rgba(0, 212, 255, 0.3)",
                }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M12 7V17M4 7L12 12L20 7" stroke="white" strokeWidth="1.2" strokeOpacity="0.6"/>
                  <circle cx="12" cy="12" r="2.5" fill="white" fillOpacity="0.9"/>
                </svg>
              </div>

              <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
                {t.download.heading1}{" "}
                <span className="gradient-text">{t.download.heading2}</span>
              </h2>

              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                {t.download.description}
              </p>

              {/* App Store badge */}
              <div className="flex justify-center mb-8">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform hover:scale-105 active:scale-95"
                >
                  <Image
                    src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                    alt={t.download.appStoreAlt}
                    width={200}
                    height={67}
                    className="h-16 w-auto"
                  />
                </a>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M9 12L11 14L15 10M12 2L14.5 7H20L15.5 10.5L17.5 16L12 12.5L6.5 16L8.5 10.5L4 7H9.5L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                  <span>{t.download.stat1}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#7B2FFF" strokeWidth="1.5"/>
                  </svg>
                  <span>{t.download.stat2}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <rect x="3" y="3" width="18" height="18" rx="3" stroke="#00D4FF" strokeWidth="1.5"/>
                    <path d="M9 12L11 14L15 10" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>{t.download.stat3}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#7B2FFF" strokeWidth="1.5"/>
                    <path d="M9 12L11 14L15 10" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                  <span>{t.download.stat4}</span>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
