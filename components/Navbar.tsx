"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useEffect, useState } from "react";

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-300"
      style={
        scrolled
          ? {
              paddingTop: "12px",
              paddingBottom: "12px",
              backgroundColor: "rgba(10,10,15,0.80)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
            }
          : { paddingTop: "16px", paddingBottom: "16px" }
      }
    >
      <div className="mx-auto max-w-6xl flex items-center justify-between gap-3">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 flex-shrink-0 group">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ background: "linear-gradient(135deg, #00D4FF, #7B2FFF)" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 7V17L12 22L4 17V7L12 2Z"
                stroke="white"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M12 2V22M4 7L20 17M20 7L4 17"
                stroke="white"
                strokeWidth="1"
                strokeOpacity="0.5"
              />
            </svg>
          </div>
          <span className="font-bold text-lg tracking-tight">VoxelScan</span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
          {[
            { href: "#features", label: t.nav.features },
            { href: "#how-it-works", label: t.nav.howItWorks },
            { href: "#export", label: t.nav.export },
            { href: "#compatibility", label: t.nav.compatibility },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative hover:text-white transition-colors duration-200 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:to-purple-500 hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right: lang + CTA + mobile toggle */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <LanguageSwitcher />

          <a
            href="#download"
            className="btn-primary px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold text-white whitespace-nowrap"
          >
            {t.nav.download}
          </a>

          {/* Mobile hamburger */}
          <button
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg glass"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-5 bg-white/70 transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-white/70 transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-white/70 transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden mt-2 mx-auto max-w-6xl rounded-2xl glass py-4 px-6 flex flex-col gap-4 text-sm text-gray-300"
          style={{ backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)" }}
        >
          {[
            { href: "#features", label: t.nav.features },
            { href: "#how-it-works", label: t.nav.howItWorks },
            { href: "#export", label: t.nav.export },
            { href: "#compatibility", label: t.nav.compatibility },
          ].map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors py-1 border-b border-white/5 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
