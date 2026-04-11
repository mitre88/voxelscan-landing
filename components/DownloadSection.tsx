"use client";

import { AnimatedSection } from "./AnimatedSection";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";

export function DownloadSection() {
  const { t } = useLanguage();

  return (
    <section className="py-24 sm:py-32 px-6 relative overflow-hidden" id="download">
      <div className="section-divider mb-24 sm:mb-32" />

      {/* Full-section ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] opacity-[0.12]"
          style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 60%)", filter: "blur(80px)" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] opacity-[0.08]"
          style={{ background: "radial-gradient(ellipse, #7B2FFF, transparent 60%)", filter: "blur(80px)" }} />
      </div>

      <div className="mx-auto max-w-4xl relative">
        <AnimatedSection direction="scale">
          <div
            className="relative rounded-[2rem] overflow-hidden text-center"
            style={{
              background:
                "linear-gradient(145deg, rgba(0,212,255,0.06) 0%, rgba(10,10,15,0.95) 40%, rgba(123,47,255,0.06) 100%)",
              border: "1px solid rgba(0,212,255,0.12)",
              boxShadow: "0 40px 120px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)",
            }}
          >
            {/* Mesh grid overlay */}
            <div
              className="absolute inset-0 opacity-[0.04] pointer-events-none"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(0,212,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,1) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />

            {/* Top glow strip */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
              style={{ background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.4), rgba(123,47,255,0.4), transparent)" }}
            />

            <div className="relative p-10 sm:p-16">
              {/* App icon */}
              <div
                className="w-24 h-24 rounded-3xl mx-auto mb-8 flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, #00D4FF, #0040FF 50%, #7B2FFF)",
                  boxShadow: "0 20px 60px rgba(0,212,255,0.3), 0 0 0 1px rgba(255,255,255,0.1), inset 0 1px 0 rgba(255,255,255,0.2)",
                }}
              >
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M12 7V17M4 7L12 12L20 7" stroke="white" strokeWidth="1.2" strokeOpacity="0.6"/>
                  <circle cx="12" cy="12" r="2.5" fill="white" fillOpacity="0.9"/>
                </svg>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 tracking-tight"
                style={{ letterSpacing: "-0.02em" }}>
                {t.download.heading1}{" "}
                <span className="gradient-text">{t.download.heading2}</span>
              </h2>

              <p className="text-gray-400 text-lg sm:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
                {t.download.description}
              </p>

              {/* App Store badge */}
              <div className="flex justify-center mb-10">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-all hover:scale-105 active:scale-95 hover:drop-shadow-[0_0_20px_rgba(0,212,255,0.4)]"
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
              <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
                {[
                  { text: t.download.stat1, color: "#00D4FF" },
                  { text: t.download.stat2, color: "#7B2FFF" },
                  { text: t.download.stat3, color: "#00D4FF" },
                  { text: t.download.stat4, color: "#7B2FFF" },
                ].map(({ text, color }, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                    <div
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: color, boxShadow: `0 0 6px ${color}` }}
                    />
                    <span>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
