"use client";

import { CheckCircle2, Info, Smartphone, Tablet } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function CompatibilitySection() {
  const { t } = useLanguage();

  const groupIcon = (idx: number) => {
    if (idx === 0) return <Smartphone className="w-5 h-5 text-md-primary" aria-hidden="true" />;
    return <Tablet className="w-5 h-5 text-md-secondary" aria-hidden="true" />;
  };

  return (
    <section
      id="compatibility"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-md-surface-low md-divider-t"
    >
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="max-w-3xl space-y-3">
          <h2 className="md-section-title text-md-on-surface">
            {t.compatibility.title}
          </h2>
          <p className="text-base sm:text-lg text-md-on-surface-variant leading-relaxed">
            {t.compatibility.subtitle}
          </p>
        </div>

        {/* Requirements banner */}
        <div className="rounded-2xl md-surface-secondary-tint p-5 sm:p-6 flex items-start gap-4">
          <span className="w-10 h-10 rounded-full bg-md-surface-lowest text-md-on-secondary-container flex items-center justify-center flex-shrink-0">
            <Info className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg text-md-on-surface">
              {t.compatibility.reqTitle}
            </h3>
            <p className="text-sm sm:text-base text-md-on-surface-variant leading-relaxed max-w-[70ch]">
              {t.compatibility.reqBody}
            </p>
          </div>
        </div>

        {/* Device groups */}
        <div className="grid md:grid-cols-3 gap-5">
          {t.compatibility.groups.map((group, idx) => (
            <article
              key={group.category}
              className="rounded-2xl bg-md-surface-lowest md-border p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-md-surface flex items-center justify-center">
                  {groupIcon(idx)}
                </span>
                <h3 className="font-display font-bold text-lg text-md-on-surface">
                  {group.category}
                </h3>
              </div>

              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-md-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-md-tertiary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="text-sm text-md-on-surface-variant max-w-[74ch] leading-relaxed">
          {t.compatibility.nonLidarNote}
        </p>
      </div>
    </section>
  );
}
