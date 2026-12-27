"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail, Wrench } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";

export function SupportContent() {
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
            {t.support.backHome}
          </Link>

          <header className="space-y-3">
            <h1 className="md-hero-title text-md-on-surface">
              {t.support.title}
            </h1>
            <p className="text-base sm:text-lg text-md-on-surface-variant max-w-[62ch]">
              {t.support.subtitle}
            </p>
          </header>

          {/* Direct contact card */}
          <section className="rounded-2xl md-surface-primary-tint p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-md-primary" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-md-on-surface">
                {t.support.contactTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-md-on-surface-variant leading-relaxed">
              {t.support.contactBody}
            </p>
            <ul className="list-disc list-inside space-y-1.5 text-sm text-md-on-surface">
              {t.support.contactInclude.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                href={`mailto:${APP_INFO.supportEmail}?subject=AI%20Scan%203D%20support`}
                className="md-btn-filled inline-flex items-center gap-2 px-5 py-2.5 text-sm"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{t.support.emailButton}</span>
              </a>
            </div>
          </section>

          {/* Troubleshooting */}
          <section className="space-y-5">
            <div className="flex items-center gap-2.5">
              <Wrench className="w-5 h-5 text-md-secondary" aria-hidden="true" />
              <h2 className="font-display text-2xl font-bold text-md-on-surface">
                {t.support.troubleshootingTitle}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {t.support.troubleshooting.map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-md-surface-low md-border p-5 space-y-2"
                >
                  <h3 className="font-display font-bold text-base text-md-on-surface">
                    {item.title}
                  </h3>
                  <p className="text-sm text-md-on-surface-variant leading-relaxed">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Helpful links */}
          <section className="rounded-2xl bg-md-surface-low md-border p-6 space-y-3">
            <h2 className="font-display font-bold text-lg text-md-on-surface">
              {t.support.quickLinksTitle}
            </h2>
            <div className="flex flex-wrap gap-3">
              <a
                href={APP_INFO.externalSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="md-btn-outlined inline-flex items-center gap-1.5 px-4 py-2 text-sm"
              >
                <span>{t.support.openExternal}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <Link
                href="/privacy"
                className="md-btn-tonal inline-flex items-center gap-1.5 px-4 py-2 text-sm"
              >
                {t.support.privacyLink}
              </Link>
              <a
                href={APP_INFO.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="md-btn-outlined inline-flex items-center gap-1.5 px-4 py-2 text-sm"
              >
                {t.support.appStoreLink}
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
