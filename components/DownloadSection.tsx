"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowDownToLine, Check, Copy, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";
import { AppStoreQrCode } from "./AppStoreQrCode";

export function DownloadSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(APP_INFO.appStoreUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <section
      id="download"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 md-divider-t"
    >
      <div className="mx-auto max-w-6xl">
        <div className="rounded-2xl md-surface-primary-tint p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-10 items-center">
          {/* Left: Brand, Headline, Primary CTA & Specs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3.5">
              <Image
                src="/images/app-icon.png"
                alt={APP_INFO.name}
                width={60}
                height={60}
                className="rounded-2xl ring-1 ring-black/10 flex-shrink-0"
              />
              <div>
                <p className="font-display font-extrabold text-xl text-md-on-surface">
                  {APP_INFO.name}
                </p>
                <p className="text-xs sm:text-sm font-medium text-md-on-surface-variant">
                  {APP_INFO.developer}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="md-section-title text-md-on-surface">
                {t.download.title}
              </h2>
              <p className="text-base sm:text-lg text-md-on-surface-variant leading-relaxed max-w-[54ch]">
                {t.download.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={APP_INFO.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="md-btn-filled inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base"
              >
                <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                <span>{t.download.ctaPrimary}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="md-btn-outlined inline-flex items-center gap-2 px-5 py-3 text-sm bg-md-surface-lowest"
              >
                {copied ? (
                  <Check
                    className="w-4 h-4 text-md-tertiary"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="w-4 h-4" aria-hidden="true" />
                )}
                <span aria-live="polite">
                  {copied ? t.download.copied : t.download.ctaCopy}
                </span>
              </button>
            </div>

            {/* Direct URL readout */}
            <p className="text-xs text-md-on-surface-variant break-all">
              <span className="font-semibold text-md-on-surface">
                {t.download.directLinkLabel}{" "}
              </span>
              <a
                href={APP_INFO.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono underline underline-offset-2 hover:text-md-primary"
              >
                {APP_INFO.appStoreUrl}
              </a>
            </p>

            {/* Metadata pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              {t.download.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-full bg-md-surface-lowest px-3 py-1 text-xs font-semibold text-md-on-surface md-border-subtle tabular"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Crisp Large Scannable QR Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="rounded-2xl bg-md-surface-lowest md-border p-6 sm:p-7 flex flex-col items-center text-center gap-4 w-full max-w-xs">
              <AppStoreQrCode size={210} ariaLabel={t.download.qrAriaLabel} />
              <div className="space-y-1">
                <p className="font-display font-bold text-base text-md-on-surface">
                  {t.download.qrHeading}
                </p>
                <p className="text-xs text-md-on-surface-variant leading-snug">
                  {t.download.qrCaption}
                </p>
              </div>
              <span className="font-mono text-[11px] font-semibold px-3 py-1 rounded-full bg-md-surface text-md-on-surface-variant tabular">
                apps.apple.com/app/id{APP_INFO.appStoreId}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
