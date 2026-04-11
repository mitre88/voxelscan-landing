"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useLanguage } from "@/lib/LanguageContext";

export function ScanModesSection() {
  const { t } = useLanguage();
  const { objectMode, roomMode } = t.scanModes;

  return (
    <section className="py-32 px-6 relative">
      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-cyan-400 font-medium">{t.scanModes.badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            {t.scanModes.heading1}{" "}
            <span className="gradient-text">{t.scanModes.heading2}</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.scanModes.description}
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid lg:grid-cols-2 gap-6">
          {/* Object Mode */}
          <StaggerItem>
            <div className="glass glass-hover rounded-3xl p-8 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 opacity-10 pointer-events-none"
                style={{ background: "radial-gradient(circle, #00D4FF, transparent 70%)" }} />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(0, 212, 255, 0.1)", border: "1px solid rgba(0, 212, 255, 0.2)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
                      <circle cx="12" cy="12" r="2" fill="#00D4FF" fillOpacity="0.5"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-cyan-400 font-medium uppercase tracking-wider">{objectMode.badge}</span>
                    <h3 className="text-xl font-bold text-white">{objectMode.title}</h3>
                  </div>
                </div>

                <p className="text-gray-400 mb-6 leading-relaxed">{objectMode.description}</p>

                <ul className="space-y-3">
                  {objectMode.features.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
                    <span>{objectMode.bestFor}</span>
                    {objectMode.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Room Mode */}
          <StaggerItem>
            <div className="glass glass-hover rounded-3xl p-8 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 opacity-10 pointer-events-none"
                style={{ background: "radial-gradient(circle, #7B2FFF, transparent 70%)" }} />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: "rgba(123, 47, 255, 0.1)", border: "1px solid rgba(123, 47, 255, 0.2)" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M3 9L12 3L21 9V21H3V9Z" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M9 21V12H15V21" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-purple-400 font-medium uppercase tracking-wider">{roomMode.badge}</span>
                    <h3 className="text-xl font-bold text-white">{roomMode.title}</h3>
                  </div>
                </div>

                <p className="text-gray-400 mb-6 leading-relaxed">{roomMode.description}</p>

                <ul className="space-y-3">
                  {roomMode.features.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs text-gray-500 flex-wrap">
                    <span>{roomMode.bestFor}</span>
                    {roomMode.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 rounded-full bg-purple-400/10 text-purple-400 border border-purple-400/20">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
