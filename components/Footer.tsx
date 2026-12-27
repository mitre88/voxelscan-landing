"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/lib/LanguageContext";
import { APP_INFO } from "@/lib/appInfo";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="md-divider-t bg-md-surface-low px-4 sm:px-6 lg:px-8 py-12">
      <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <Image
              src="/images/app-icon.png"
              alt={APP_INFO.name}
              width={32}
              height={32}
              className="rounded-lg ring-1 ring-black/10"
            />
            <span className="font-display text-lg font-extrabold text-md-on-surface">
              {APP_INFO.name}
            </span>
          </Link>
          <p className="text-sm text-md-on-surface-variant leading-relaxed max-w-[34ch]">
            {t.footer.tagline}
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-display font-bold text-sm text-md-on-surface">
            {t.footer.productHeading}
          </h3>
          <ul className="space-y-2 text-sm text-md-on-surface-variant">
            <li>
              <Link href="/#features" className="hover:text-md-primary">
                {t.nav.features}
              </Link>
            </li>
            <li>
              <Link href="/#guide" className="hover:text-md-primary">
                {t.nav.guide}
              </Link>
            </li>
            <li>
              <Link href="/#export" className="hover:text-md-primary">
                {t.nav.export}
              </Link>
            </li>
            <li>
              <Link href="/#compatibility" className="hover:text-md-primary">
                {t.nav.compatibility}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-display font-bold text-sm text-md-on-surface">
            {t.footer.resourcesHeading}
          </h3>
          <ul className="space-y-2 text-sm text-md-on-surface-variant">
            <li>
              <a
                href={APP_INFO.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-md-primary"
              >
                {t.footer.appStoreLink}
              </a>
            </li>
            <li>
              <Link href="/#download" className="hover:text-md-primary">
                QR &amp; v{APP_INFO.version}
              </Link>
            </li>
            <li>
              <a
                href={`mailto:${APP_INFO.supportEmail}?subject=AI%20Scan%203D`}
                className="hover:text-md-primary break-all"
              >
                {APP_INFO.supportEmail}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-display font-bold text-sm text-md-on-surface">
            {t.footer.legalHeading}
          </h3>
          <ul className="space-y-2 text-sm text-md-on-surface-variant">
            <li>
              <Link href="/support" className="hover:text-md-primary">
                {t.footer.supportLink}
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-md-primary">
                {t.footer.privacyLink}
              </Link>
            </li>
            <li>
              <a
                href={APP_INFO.externalSupportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-md-primary"
              >
                {t.footer.externalSupport}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-10 pt-6 md-divider-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-md-on-surface-variant">
        <p>{t.footer.madeBy}</p>
        <p>
          © 2026 {APP_INFO.name}. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
