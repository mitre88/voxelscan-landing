"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { studio } from "@/lib/studio";
import { APP_INFO } from "@/lib/appInfo";

export function Navbar() {
  const { t, lang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navLinks = [
    { href: "/#projects", label: studio[lang].cases },
    { href: "/#features", label: t.nav.features },
    { href: "/#guide", label: t.nav.guide },
    { href: "/#tips", label: studio[lang].fixes },
    { href: "/#export", label: t.nav.export },
    { href: "/#compatibility", label: t.nav.compatibility },
    { href: "/support", label: t.nav.support },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-appbar transition-colors duration-200 ${
        scrolled ? "md-appbar-scrolled" : "bg-transparent"
      }`}
    >
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <div className="mx-auto max-w-[1304px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 flex-shrink-0 rounded-full pr-2 py-1"
        >
          <Image
            src="/images/app-icon.png"
            alt={APP_INFO.name}
            width={34}
            height={34}
            priority
            className="rounded-lg ring-1 ring-black/10 dark:ring-white/10"
          />
          <span className="font-display text-lg font-extrabold tracking-tight text-md-on-surface whitespace-nowrap">
            {APP_INFO.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden xl:flex items-center gap-0.5"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-2.5 py-2.5 text-sm font-medium text-md-on-surface-variant hover:text-md-on-surface hover:bg-md-surface-high rounded-full transition-colors duration-150 whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? t.nav.toggleThemeLight : t.nav.toggleThemeDark
            }
            className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-md-surface text-md-on-surface md-border hover:bg-md-surface-high transition-colors duration-150"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <a
            href={APP_INFO.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center md-btn-filled px-4 py-2 text-sm whitespace-nowrap"
          >
            {t.nav.download}
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-sheet"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="xl:hidden w-9 h-9 rounded-full inline-flex items-center justify-center bg-md-surface text-md-on-surface md-border hover:bg-md-surface-high transition-colors duration-150"
          >
            {menuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {menuOpen && (
        <div
          id="mobile-nav-sheet"
          className="xl:hidden max-h-[calc(100dvh-80px)] overflow-y-auto mx-3 mb-3 rounded-2xl bg-md-surface-low p-4 md-border"
          style={{ overscrollBehavior: "contain" }}
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-2.5 rounded-full text-sm font-medium text-md-on-surface hover:bg-md-surface-high transition-colors duration-150"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 pt-3 md-divider-t flex items-center justify-between gap-3">
            <LanguageSwitcher />
            <a
              href={APP_INFO.appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="md-btn-filled px-4 py-2 text-sm whitespace-nowrap"
            >
              {t.nav.download}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
