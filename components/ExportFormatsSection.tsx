"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useLanguage } from "@/lib/LanguageContext";
import { ReactNode } from "react";

const formatMeta: { ext: string; color: string; useCases: string[]; icon: ReactNode }[] = [
  {
    ext: "USDZ",
    color: "#00D4FF",
    useCases: ["AR Quick Look", "iOS Share", "Reality Composer"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 7V17M4 7L12 12L20 7" stroke="#00D4FF" strokeWidth="1" strokeOpacity="0.5"/>
      </svg>
    ),
  },
  {
    ext: "OBJ",
    color: "#7B2FFF",
    useCases: ["Blender", "Maya", "Cinema 4D"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M3 6L7 4L12 6L17 4L21 6V18L17 20L12 18L7 20L3 18V6Z" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 6V18M7 4V20M17 4V20" stroke="#7B2FFF" strokeWidth="1" strokeOpacity="0.5"/>
      </svg>
    ),
  },
  {
    ext: "STL",
    color: "#0040FF",
    useCases: ["Bambu Studio", "Cura", "PrusaSlicer"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L4 6V10L12 14L20 10V6L12 2Z" stroke="#0040FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M4 10V14L12 18L20 14V10" stroke="#0040FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M4 14V18L12 22L20 18V14" stroke="#0040FF" strokeWidth="1" strokeOpacity="0.5" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    ext: "PLY",
    color: "#FF6B35",
    useCases: ["MeshLab", "CloudCompare", "Research"],
    icon: (
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
        {([[5,5],[12,3],[19,5],[7,12],[12,10],[17,12],[5,19],[12,21],[19,19]] as [number,number][]).map(([cx,cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="1.5" fill="#FF6B35" fillOpacity={0.6 + i * 0.04}/>
        ))}
      </svg>
    ),
  },
];

export function ExportFormatsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-32 px-6 relative" id="export">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-cyan-400 font-medium">{t.exportFormats.badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            {t.exportFormats.heading1}{" "}
            <span className="gradient-text">{t.exportFormats.heading2}</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.exportFormats.description}
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.exportFormats.formats.map((fmt, i) => {
            const meta = formatMeta[i];
            return (
              <StaggerItem key={i}>
                <div className="glass glass-hover rounded-2xl p-6 h-full relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 opacity-10 pointer-events-none"
                    style={{ background: `radial-gradient(circle, ${meta.color}, transparent 70%)` }} />

                  <div className="relative">
                    <div className="mb-4">{meta.icon}</div>

                    <div className="inline-block px-3 py-1 rounded-lg text-sm font-black mb-2"
                      style={{
                        background: `${meta.color}15`,
                        color: meta.color,
                        border: `1px solid ${meta.color}30`,
                      }}>
                      .{meta.ext}
                    </div>

                    <h3 className="text-base font-bold text-white mb-2">{fmt.name}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-4">{fmt.description}</p>

                    <div className="space-y-1">
                      {meta.useCases.map((uc, j) => (
                        <div key={j} className="flex items-center gap-2 text-xs text-gray-400">
                          <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: meta.color }} />
                          {uc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
