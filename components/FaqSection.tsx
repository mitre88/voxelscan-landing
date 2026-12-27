"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function FaqSection() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 md-divider-t"
    >
      <div className="mx-auto max-w-4xl space-y-10">
        <div className="space-y-3">
          <h2 className="md-section-title text-md-on-surface">{t.faq.title}</h2>
          <p className="text-base sm:text-lg text-md-on-surface-variant">
            {t.faq.subtitle}
          </p>
        </div>

        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-md-surface-low md-border overflow-hidden"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-md-surface transition-colors duration-150"
                  >
                    <span className="font-display font-bold text-base sm:text-lg text-md-on-surface">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-md-on-surface-variant flex-shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-md-primary" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  data-open={isOpen}
                  className="md-accordion-panel"
                >
                  <div className="md-accordion-inner">
                    <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-md-on-surface-variant leading-relaxed max-w-[68ch]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
