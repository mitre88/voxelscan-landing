"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";
import { useLanguage } from "@/lib/LanguageContext";

const avatarColors = ["#00D4FF", "#7B2FFF", "#0040FF"];
const avatarInitials = ["MH", "SR", "DK"];
const ratings = [5, 5, 5];

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFB800">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
    </svg>
  );
}

export function TestimonialsSection() {
  const { t } = useLanguage();

  return (
    <section className="py-32 px-6 relative">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-yellow-400 font-medium">{t.testimonials.badge}</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            {t.testimonials.heading1}{" "}
            <span className="gradient-text">{t.testimonials.heading2}</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            {t.testimonials.description}
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid lg:grid-cols-3 gap-6">
          {t.testimonials.items.map((testimonial, i) => (
            <StaggerItem key={i}>
              <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
                {/* Accent corner */}
                <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                  style={{ background: `linear-gradient(to bottom, ${avatarColors[i]}, transparent)` }} />

                <div className="flex items-center gap-3 mb-4 pl-2">
                  {/* Avatar */}
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${avatarColors[i]}40, ${avatarColors[i]}20)`,
                      border: `1px solid ${avatarColors[i]}30`,
                      color: avatarColors[i],
                    }}>
                    {avatarInitials[i]}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{testimonial.name}</div>
                    <div className="text-xs text-gray-500">{testimonial.role}</div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-4 pl-2">
                  {Array.from({ length: ratings[i] }, (_, j) => <StarIcon key={j} />)}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed flex-1 pl-2">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
