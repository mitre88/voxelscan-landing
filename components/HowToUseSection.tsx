"use client";

import { useState } from "react";
import { Check, Lightbulb, SlidersHorizontal } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export function HowToUseSection() {
  const { t } = useLanguage();
  const [selectedStep, setSelectedStep] = useState(0);
  const active = t.guide.steps[selectedStep] ?? t.guide.steps[0];

  return (
    <section
      id="guide"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-md-surface-low md-divider-t"
    >
      <div className="mx-auto max-w-7xl space-y-14">
        {/* Heading */}
        <div className="max-w-3xl space-y-3">
          <h2 className="md-section-title text-md-on-surface">
            {t.guide.title}
          </h2>
          <p className="text-base sm:text-lg text-md-on-surface-variant leading-relaxed">
            {t.guide.subtitle}
          </p>
        </div>

        {/* Interactive 4-step M3 Stepper */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Step buttons */}
          <div className="lg:col-span-5 space-y-2.5">
            {t.guide.steps.map((step, idx) => {
              const isSelected = idx === selectedStep;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setSelectedStep(idx)}
                  aria-pressed={isSelected}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 flex items-start gap-4 transition-colors duration-150 ${
                    isSelected
                      ? "md-active-step"
                      : "bg-md-surface-lowest text-md-on-surface md-border hover:bg-md-surface"
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-bold w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 tabular ${
                      isSelected
                        ? "bg-md-primary text-md-on-primary"
                        : "bg-md-surface text-md-on-surface-variant"
                    }`}
                  >
                    {step.step}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display font-bold text-base sm:text-lg leading-snug">
                      {step.title}
                    </span>
                    <span
                      className={`block text-xs sm:text-sm mt-1 leading-relaxed ${
                        isSelected
                          ? "text-md-on-primary-container opacity-90"
                          : "text-md-on-surface-variant"
                      }`}
                    >
                      {step.summary}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active step detail panel */}
          <div
            key={active.step}
            className="md-panel-swap lg:col-span-7 rounded-2xl bg-md-surface-lowest md-border p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-md-surface text-md-on-surface-variant tabular">
                {active.step} / 04
              </span>
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-md-secondary-container text-md-on-secondary-container">
                {active.recommendedSettingLabel}: {active.recommendedSettingValue}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-md-on-surface">
                {active.title}
              </h3>
              <p className="text-base text-md-on-surface-variant leading-relaxed">
                {active.summary}
              </p>
            </div>

            <ul className="space-y-3">
              {active.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm sm:text-base text-md-on-surface"
                >
                  <span className="w-6 h-6 rounded-full bg-md-primary-container text-md-on-primary-container flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <span className="leading-relaxed">{bullet}</span>
                </li>
              ))}
            </ul>

            {/* Step controls */}
            <div className="pt-4 border-t border-md-outline-variant flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  setSelectedStep(
                    (selectedStep - 1 + t.guide.steps.length) %
                      t.guide.steps.length
                  )
                }
                className="md-btn-outlined px-4 py-2 text-xs sm:text-sm"
              >
                ← {t.guide.steps[(selectedStep - 1 + t.guide.steps.length) % t.guide.steps.length].step}
              </button>
              <button
                type="button"
                onClick={() =>
                  setSelectedStep((selectedStep + 1) % t.guide.steps.length)
                }
                className="md-btn-tonal px-4 py-2 text-xs sm:text-sm"
              >
                {t.guide.steps[(selectedStep + 1) % t.guide.steps.length].step} →
              </button>
            </div>
          </div>
        </div>

        {/* Settings reference — cards on mobile, full table on md+ */}
        <div className="rounded-2xl bg-md-surface-lowest md-border overflow-hidden">
          <div className="p-6 sm:p-7 md-divider-b flex items-start gap-3">
            <SlidersHorizontal
              className="w-5 h-5 text-md-primary flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-md-on-surface">
                {t.guide.settingsTitle}
              </h3>
              <p className="text-sm text-md-on-surface-variant mt-1">
                {t.guide.settingsSubtitle}
              </p>
            </div>
          </div>

          {/* Mobile stacked list (no truncated columns) */}
          <div className="md:hidden divide-y divide-md-outline-variant">
            {t.guide.settingsRows.map((row) => (
              <div key={row.name} className="p-5 space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display font-bold text-base text-md-on-surface">
                    {row.name}
                  </span>
                  <span className="font-mono text-[11px] text-md-on-surface-variant">
                    {row.values}
                  </span>
                </div>
                <p className="text-sm text-md-on-surface-variant leading-relaxed">
                  {row.effect}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop/tablet table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="md-divider-b bg-md-surface text-xs font-semibold text-md-on-surface-variant">
                  <th scope="col" className="py-3 px-6">{t.guide.settingsColumns.setting}</th>
                  <th scope="col" className="py-3 px-6">{t.guide.settingsColumns.options}</th>
                  <th scope="col" className="py-3 px-6">{t.guide.settingsColumns.effect}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-md-outline-variant text-sm">
                {t.guide.settingsRows.map((row) => (
                  <tr key={row.name}>
                    <td className="py-4 px-6 font-display font-bold text-md-on-surface whitespace-nowrap">
                      {row.name}
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-md-on-surface-variant whitespace-nowrap">
                      {row.values}
                    </td>
                    <td className="py-4 px-6 text-md-on-surface-variant leading-relaxed">
                      {row.effect}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Field-tested Pro Tips */}
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <Lightbulb
              className="w-5 h-5 text-md-primary flex-shrink-0 mt-1"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-display text-2xl font-bold text-md-on-surface">
                {t.guide.tipsTitle}
              </h3>
              <p className="text-sm sm:text-base text-md-on-surface-variant mt-1">
                {t.guide.tipsSubtitle}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.guide.tips.map((tip) => (
              <article
                key={tip.title}
                className="rounded-2xl bg-md-surface-lowest md-border p-5 space-y-2"
              >
                <h4 className="font-display font-bold text-base text-md-on-surface">
                  {tip.title}
                </h4>
                <p className="text-sm text-md-on-surface-variant leading-relaxed">
                  {tip.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
