"use client";

import { StaggerContainer, StaggerItem, AnimatedSection } from "./AnimatedSection";
import { useLanguage } from "@/lib/LanguageContext";
import { ReactNode } from "react";

const featureConfig: { icon: ReactNode; color: string; accentRgb: string }[] = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" stroke="#00D4FF" strokeWidth="1.5"/>
        <path d="M12 9V7M12 17V15M9 12H7M17 12H15" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: "#00D4FF",
    accentRgb: "0, 212, 255",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M3 6L7 4L12 6L17 4L21 6V18L17 20L12 18L7 20L3 18V6Z" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 6V18M7 4V20M17 4V20" stroke="#7B2FFF" strokeWidth="1" strokeOpacity="0.5"/>
      </svg>
    ),
    color: "#7B2FFF",
    accentRgb: "123, 47, 255",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke="#00D4FF" strokeWidth="1.5"/>
        <rect x="13" y="3" width="8" height="8" rx="2" stroke="#7B2FFF" strokeWidth="1.5"/>
        <rect x="3" y="13" width="8" height="8" rx="2" stroke="#7B2FFF" strokeWidth="1.5"/>
        <rect x="13" y="13" width="8" height="8" rx="2" stroke="#00D4FF" strokeWidth="1.5"/>
      </svg>
    ),
    color: "#0040FF",
    accentRgb: "0, 64, 255",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M2 12C2 12 5 6 12 6C19 6 22 12 22 12C22 12 19 18 12 18C5 18 2 12 2 12Z" stroke="#00D4FF" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="3" stroke="#00D4FF" strokeWidth="1.5"/>
      </svg>
    ),
    color: "#00D4FF",
    accentRgb: "0, 212, 255",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2V16M12 16L8 12M12 16L16 12" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 18H21M3 18V20H21V18" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: "#7B2FFF",
    accentRgb: "123, 47, 255",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#00D4FF",
    accentRgb: "0, 212, 255",
  },
];

export function FeaturesSection() {
  const { t } = useLanguage();

  const [featured, ...rest] = t.features.items;
  const [featuredCfg, ...restCfg] = featureConfig;

  return (
    <section className="py-24 sm:py-32 px-6 relative" id="features">
      {/* Background orb */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full opacity-[0.04]"
          style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 70%)", filter: "blur(40px)" }} />
      </div>

      <div className="mx-auto max-w-6xl relative">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm text-cyan-400 font-medium">{t.features.badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 tracking-tight">
            {t.features.heading1}{" "}
            <span className="gradient-text">{t.features.heading2}</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.features.description}
          </p>
        </AnimatedSection>

        {/* Featured card (first feature — full width) */}
        <AnimatedSection className="mb-6">
          <div
            className="relative rounded-3xl p-8 sm:p-10 overflow-hidden cursor-default"
            style={{
              background: `linear-gradient(135deg, rgba(${featuredCfg.accentRgb}, 0.07) 0%, rgba(10,10,15,0.9) 60%)`,
              border: `1px solid rgba(${featuredCfg.accentRgb}, 0.15)`,
              boxShadow: `0 0 40px rgba(${featuredCfg.accentRgb}, 0.04)`,
              transition: "box-shadow 0.3s ease, border-color 0.3s ease",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 60px rgba(${featuredCfg.accentRgb}, 0.1)`;
              (e.currentTarget as HTMLDivElement).style.borderColor = `rgba(${featuredCfg.accentRgb}, 0.3)`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 40px rgba(${featuredCfg.accentRgb}, 0.04)`;
              (e.currentTarget as HTMLDivElement).style.borderColor = `rgba(${featuredCfg.accentRgb}, 0.15)`;
            }}
          >
            {/* Decorative grid lines */}
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(rgba(${featuredCfg.accentRgb},0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(${featuredCfg.accentRgb},0.3) 1px, transparent 1px)`,
                backgroundSize: "40px 40px",
                maskImage: "radial-gradient(ellipse 60% 80% at 0% 50%, black, transparent)",
              }} />

            <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: `rgba(${featuredCfg.accentRgb}, 0.1)`,
                  border: `1px solid rgba(${featuredCfg.accentRgb}, 0.2)`,
                  boxShadow: `0 0 30px rgba(${featuredCfg.accentRgb}, 0.15)`,
                }}
              >
                {featuredCfg.icon}
              </div>
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-3 text-xs font-semibold"
                  style={{ background: `rgba(${featuredCfg.accentRgb},0.1)`, color: featuredCfg.color }}>
                  ✦ Flagship Feature
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">{featured.title}</h3>
                <p className="text-gray-400 leading-relaxed max-w-2xl">{featured.description}</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Remaining 5 cards grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {rest.map((feature, i) => {
            const cfg = restCfg[i];
            return (
              <StaggerItem key={i}>
                <div
                  className="rounded-2xl p-6 h-full cursor-default"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border: `1px solid rgba(${cfg.accentRgb}, 0.1)`,
                    transition: "all 0.25s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = `rgba(${cfg.accentRgb}, 0.04)`;
                    el.style.borderColor = `rgba(${cfg.accentRgb}, 0.25)`;
                    el.style.transform = "translateY(-4px)";
                    el.style.boxShadow = `0 16px 48px rgba(0,0,0,0.3), 0 0 30px rgba(${cfg.accentRgb}, 0.08)`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.background = "rgba(255,255,255,0.02)";
                    el.style.borderColor = `rgba(${cfg.accentRgb}, 0.1)`;
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                    style={{
                      background: `rgba(${cfg.accentRgb}, 0.08)`,
                      border: `1px solid rgba(${cfg.accentRgb}, 0.14)`,
                    }}
                  >
                    {cfg.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
