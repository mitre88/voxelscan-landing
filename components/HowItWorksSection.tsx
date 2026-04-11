"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useLanguage } from "@/lib/LanguageContext";

const stepColors = ["#00D4FF", "#7B2FFF", "#0040FF"];
const stepNumbers = ["01", "02", "03"];

export function HowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section className="py-32 px-6 relative" id="how-it-works">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-purple-400 font-medium">{t.howItWorks.badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            {t.howItWorks.heading1}{" "}
            <span className="gradient-text">{t.howItWorks.heading2}</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.howItWorks.description}
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.6%)] right-[calc(16.6%)] h-px"
            style={{ background: "linear-gradient(90deg, #00D4FF, #7B2FFF, #0040FF)" }} />

          {t.howItWorks.steps.map((step, i) => {
            const color = stepColors[i];
            const rgb = color === "#00D4FF" ? "0, 212, 255" : color === "#7B2FFF" ? "123, 47, 255" : "0, 64, 255";
            return (
              <StaggerItem key={i}>
                <div className="relative text-center lg:text-left">
                  <div className="relative inline-flex lg:flex items-center justify-center w-16 h-16 rounded-2xl mb-6 mx-auto lg:mx-0"
                    style={{
                      background: `rgba(${rgb}, 0.1)`,
                      border: `1px solid ${color}30`,
                      boxShadow: `0 0 30px ${color}20`,
                    }}>
                    <span className="text-2xl font-black" style={{ color }}>
                      {stepNumbers[i]}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
