"use client";

import { useState } from "react";
import {
  Box,
  Braces,
  CheckCircle2,
  Cpu,
  Layers,
  Printer,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { ExportFormatId } from "@/lib/i18n";

const FORMAT_ORDER: ExportFormatId[] = ["stl", "usdz", "obj", "ply", "cad"];

export function ExportWorkflowsSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<ExportFormatId>("stl");
  const active =
    t.exports.formats.find((fmt) => fmt.id === activeId) ?? t.exports.formats[0];

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setActiveId(FORMAT_ORDER[(idx + 1) % FORMAT_ORDER.length]);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveId(
        FORMAT_ORDER[(idx - 1 + FORMAT_ORDER.length) % FORMAT_ORDER.length]
      );
    }
  };

  const formatIcon = (id: ExportFormatId) => {
    switch (id) {
      case "stl":
        return <Printer className="w-4 h-4" aria-hidden="true" />;
      case "usdz":
        return <Sparkles className="w-4 h-4" aria-hidden="true" />;
      case "obj":
        return <Box className="w-4 h-4" aria-hidden="true" />;
      case "ply":
        return <Layers className="w-4 h-4" aria-hidden="true" />;
      case "cad":
        return <Braces className="w-4 h-4" aria-hidden="true" />;
    }
  };

  return (
    <section
      id="export"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 md-divider-t"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="max-w-3xl space-y-3">
          <h2 className="md-section-title text-md-on-surface">
            {t.exports.title}
          </h2>
          <p className="text-base sm:text-lg text-md-on-surface-variant leading-relaxed">
            {t.exports.subtitle}
          </p>
        </div>

        {/* M3 Format Tabs */}
        <div className="space-y-6">
          <div
            role="tablist"
            aria-label={t.exports.title}
            className="flex flex-wrap gap-2"
          >
            {t.exports.formats.map((fmt, idx) => {
              const selected = fmt.id === activeId;
              return (
                <button
                  key={fmt.id}
                  type="button"
                  role="tab"
                  id={`export-tab-${fmt.id}`}
                  aria-selected={selected}
                  aria-controls={`export-panel-${fmt.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(fmt.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-150 ${
                    selected
                      ? "bg-md-primary text-md-on-primary"
                      : "bg-md-surface-low text-md-on-surface md-border hover:bg-md-surface-high"
                  }`}
                >
                  {formatIcon(fmt.id)}
                  <span>{fmt.name}</span>
                  <span
                    className={`font-mono text-xs ${
                      selected
                        ? "text-md-on-primary opacity-85"
                        : "text-md-on-surface-variant"
                    }`}
                  >
                    {fmt.ext}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Format Panel */}
          <div
            key={active.id}
            role="tabpanel"
            id={`export-panel-${active.id}`}
            aria-labelledby={`export-tab-${active.id}`}
            className="md-panel-swap rounded-2xl bg-md-surface-low md-border p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start"
          >
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-semibold px-3 py-1 rounded-full bg-md-primary-container text-md-on-primary-container">
                    {active.ext}
                  </span>
                  <span className="text-xs font-semibold text-md-secondary">
                    {t.exports.unitsLabel}: {active.units}
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-md-on-surface">
                  {active.name}
                </h3>
                <p className="text-base text-md-on-surface-variant leading-relaxed">
                  {active.tagline}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-md-surface-lowest md-border-subtle p-4">
                  <p className="text-xs font-semibold text-md-on-surface-variant">
                    {t.exports.bestForLabel}
                  </p>
                  <p className="text-sm font-medium text-md-on-surface mt-1 leading-snug">
                    {active.bestFor}
                  </p>
                </div>
                <div className="rounded-xl bg-md-surface-lowest md-border-subtle p-4">
                  <p className="text-xs font-semibold text-md-on-surface-variant">
                    {t.exports.qualityLabel}
                  </p>
                  <p className="text-sm font-medium text-md-on-surface mt-1 leading-snug">
                    {active.qualityNote}
                  </p>
                </div>
              </div>

              <ul className="space-y-2.5">
                {active.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-start gap-2.5 text-sm text-md-on-surface"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-md-primary flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-md-on-surface-variant inline-flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.exports.softwareLabel}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {active.software.map((sw) => (
                    <span
                      key={sw}
                      className="rounded-full bg-md-surface-lowest md-border px-3 py-1 text-xs font-semibold text-md-on-surface"
                    >
                      {sw}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Technical preview block */}
            <div
              className="lg:col-span-6 rounded-2xl overflow-hidden bg-[var(--md-code-bg)] text-[var(--md-code-fg)]"
              style={{ border: "1px solid var(--md-code-border)" }}
            >
              <div className="px-4 py-3 border-b border-[var(--md-code-border)] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-white/80">
                  {active.previewLabel}
                </span>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-white/10 text-white/90">
                  {active.ext}
                </span>
              </div>
              <pre className="p-5 text-xs sm:text-[13px] leading-relaxed font-mono whitespace-pre-wrap break-words tabular">
                <code>{active.previewCode}</code>
              </pre>
            </div>
          </div>
        </div>

        {/* Real use-case strip */}
        <div className="space-y-5 pt-4">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-md-on-surface">
            {t.exports.useCasesTitle}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.exports.useCases.map((uc) => (
              <article
                key={uc.title}
                className="rounded-2xl bg-md-surface-low md-border p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-base text-md-on-surface">
                    {uc.title}
                  </h4>
                  <p className="text-sm text-md-on-surface-variant leading-relaxed">
                    {uc.body}
                  </p>
                </div>
                <span className="self-start font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full bg-md-secondary-container text-md-on-secondary-container">
                  {uc.formatTag}
                </span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
