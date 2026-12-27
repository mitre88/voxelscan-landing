"use client";

import Image from "next/image";
import {
  Box,
  CheckCircle2,
  Eye,
  Globe,
  Lock,
  Ruler,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";

export function BenefitsBentoSection() {
  const { t, lang } = useLanguage();
  const assetLang = lang === "es" ? "es" : "en";

  return (
    <section
      id="features"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 md-divider-t"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="max-w-3xl space-y-3">
          <h2 className="md-section-title text-md-on-surface">
            {t.benefits.title}
          </h2>
          <p className="text-base sm:text-lg text-md-on-surface-variant leading-relaxed">
            {t.benefits.subtitle}
          </p>
        </div>

        {/* Asymmetric M3 Bento Grid — 12 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Hero Feature: On-Device CAD Assist (7 cols) */}
          <article className="lg:col-span-7 rounded-2xl bg-md-surface-low md-border p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-md-primary-container text-md-on-primary-container px-3 py-1 text-xs font-semibold">
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                {t.benefits.cad.badge}
              </span>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-md-on-surface tracking-tight">
                {t.benefits.cad.title}
              </h3>

              <p className="text-sm sm:text-base text-md-on-surface-variant leading-relaxed max-w-[64ch]">
                {t.benefits.cad.body}
              </p>

              <ul className="space-y-2 pt-1">
                {t.benefits.cad.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-md-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-md-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Clean inline CAD measurement readout strip */}
            <div className="space-y-3">
              <div className="rounded-2xl bg-md-surface p-4 grid sm:grid-cols-3 gap-4 tabular">
                <div>
                  <p className="text-xs font-medium text-md-on-surface-variant">
                    {t.benefits.cad.demoObject}
                  </p>
                  <p className="font-mono text-sm font-semibold text-md-on-surface mt-1">
                    {t.benefits.cad.demoDims}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-md-on-surface-variant">
                    {t.benefits.cad.demoScoreLabel}
                  </p>
                  <p className="font-mono text-sm font-semibold text-md-tertiary mt-1">
                    {t.benefits.cad.demoScore}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-md-on-surface-variant">
                    {t.benefits.cad.demoSourceLabel}
                  </p>
                  <p className="text-sm font-semibold text-md-on-surface mt-1">
                    {t.benefits.cad.demoSource}
                  </p>
                </div>
              </div>

              <p className="text-xs text-md-on-surface-variant leading-relaxed">
                {t.benefits.cad.truthNote}
              </p>
            </div>
          </article>

          {/* Secondary Stack (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* STL in millimetres */}
            <article className="rounded-2xl md-surface-secondary-tint p-6 space-y-4 flex-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-md-surface-lowest text-md-on-secondary-container px-3 py-1 text-xs font-semibold">
                <Box className="w-3.5 h-3.5" aria-hidden="true" />
                {t.benefits.stl.badge}
              </span>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-md-on-surface">
                {t.benefits.stl.title}
              </h3>

              <p className="text-sm text-md-on-surface-variant leading-relaxed">
                {t.benefits.stl.body}
              </p>

              <div className="grid grid-cols-2 gap-3 tabular">
                <div className="rounded-xl bg-md-surface-lowest p-3 md-border-subtle opacity-85">
                  <p className="text-[11px] font-semibold text-md-on-surface-variant">
                    {t.benefits.stl.beforeLabel}
                  </p>
                  <p className="font-mono text-base font-semibold text-md-on-surface-variant line-through mt-0.5">
                    0.100 mm
                  </p>
                </div>
                <div className="rounded-xl bg-md-surface-lowest p-3 border border-md-primary">
                  <p className="text-[11px] font-semibold text-md-primary">
                    {t.benefits.stl.afterLabel}
                  </p>
                  <p className="font-mono text-base font-bold text-md-on-surface mt-0.5">
                    100.0 mm
                  </p>
                </div>
              </div>

              <p className="text-xs text-md-on-surface-variant">
                {t.benefits.stl.note}
              </p>
            </article>

            {/* Privacy First */}
            <article className="rounded-2xl md-surface-tertiary-tint p-6 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-md-surface-lowest text-md-on-tertiary-container px-3 py-1 text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                {t.benefits.privacy.badge}
              </span>

              <h3 className="font-display text-xl font-bold text-md-on-surface">
                {t.benefits.privacy.title}
              </h3>

              <p className="text-sm text-md-on-surface-variant leading-relaxed">
                {t.benefits.privacy.body}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {t.benefits.privacy.pills.map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1 rounded-full bg-md-surface-lowest px-2.5 py-1 text-xs font-semibold text-md-on-surface"
                  >
                    <Lock className="w-3 h-3 text-md-tertiary" aria-hidden="true" />
                    {pill}
                  </span>
                ))}
              </div>
            </article>
          </div>

          {/* Wide Viewer Showcase Tile (7 cols) */}
          <article className="lg:col-span-7 rounded-2xl bg-md-surface-low md-border overflow-hidden grid md:grid-cols-12">
            <div className="md:col-span-5 p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-md-surface text-md-on-surface px-3 py-1 text-xs font-semibold">
                  <Eye className="w-3.5 h-3.5 text-md-primary" aria-hidden="true" />
                  {t.benefits.viewer.badge}
                </span>

                <h3 className="font-display text-xl sm:text-2xl font-bold text-md-on-surface">
                  {t.benefits.viewer.title}
                </h3>

                <p className="text-sm text-md-on-surface-variant leading-relaxed">
                  {t.benefits.viewer.body}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {t.benefits.viewer.modes.map((mode) => (
                  <span
                    key={mode}
                    className="rounded-full bg-md-surface-high px-2.5 py-1 text-xs font-medium text-md-on-surface"
                  >
                    {mode}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-7 relative min-h-[230px] bg-black">
              <Image
                src={`/images/screens/duo-gallery-${assetLang}.webp`}
                alt={t.benefits.viewer.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 450px"
                className="object-cover"
              />
            </div>
          </article>

          {/* Apple Duo + 6 languages (5 cols) */}
          <article className="lg:col-span-5 rounded-2xl bg-md-surface-low md-border p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-md-surface text-md-on-surface px-3 py-1 text-xs font-semibold">
                <Globe className="w-3.5 h-3.5 text-md-secondary" aria-hidden="true" />
                {t.benefits.devices.badge}
              </span>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-md-on-surface">
                {t.benefits.devices.title}
              </h3>

              <p className="text-sm text-md-on-surface-variant leading-relaxed">
                {t.benefits.devices.body}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-md-on-surface-variant">
                {t.benefits.devices.langsLabel}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {APP_INFO.languages.map((language) => (
                  <span
                    key={language}
                    className="rounded-full bg-md-surface px-3 py-1 text-xs font-semibold text-md-on-surface"
                  >
                    {language}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
