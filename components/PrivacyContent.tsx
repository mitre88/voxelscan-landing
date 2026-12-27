"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";

export function PrivacyContent() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen flex flex-col bg-md-bg text-md-on-surface">
      <Navbar />
      <main
        id="main-content"
        className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-4xl space-y-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-md-primary hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            {t.privacy.backHome}
          </Link>

          <header className="space-y-3">
            <h1 className="md-hero-title text-md-on-surface">
              {t.privacy.title}
            </h1>
            <p className="text-sm font-medium text-md-on-surface-variant">
              {t.privacy.updated}
            </p>
          </header>

          <div className="rounded-2xl md-surface-tertiary-tint p-6 flex items-start gap-3.5">
            <ShieldCheck
              className="w-5 h-5 text-md-tertiary flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm sm:text-base font-medium text-md-on-surface leading-relaxed">
              {t.privacy.summary}
            </p>
          </div>

          <div className="space-y-8">
            {t.privacy.sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-md-on-surface">
                  {section.title}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm sm:text-base text-md-on-surface-variant leading-relaxed max-w-[70ch]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="rounded-2xl bg-md-surface-low md-border p-6 space-y-4">
            <p className="text-sm text-md-on-surface">
              <span className="font-semibold">{t.privacy.contactLabel}</span>{" "}
              <a
                href={`mailto:${APP_INFO.supportEmail}?subject=AI%20Scan%203D%20privacy`}
                className="text-md-primary underline underline-offset-2 break-all"
              >
                {APP_INFO.supportEmail}
              </a>
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={APP_INFO.externalPrivacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="md-btn-outlined inline-flex items-center gap-1.5 px-4 py-2 text-sm"
              >
                <span>{t.privacy.externalLink}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/support"
                className="md-btn-tonal inline-flex items-center gap-1.5 px-4 py-2 text-sm"
              >
                {t.privacy.supportLink}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
