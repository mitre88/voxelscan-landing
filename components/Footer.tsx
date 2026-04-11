"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-16 px-6 relative" style={{ borderTop: "1px solid transparent", backgroundImage: "linear-gradient(#0A0A0F, #0A0A0F), linear-gradient(90deg, transparent, rgba(0,212,255,0.2), rgba(123,47,255,0.2), transparent)", backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box" }}>
      <div className="mx-auto max-w-6xl">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #00D4FF, #7B2FFF)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <path d="M12 2V22M4 7L20 17M20 7L4 17" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>
                </svg>
              </div>
              <span className="font-bold text-lg">VoxelScan</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">
              {t.footer.brandDesc}
            </p>
            <div className="flex items-center gap-4 mt-5">
              <a href="#" className="w-9 h-9 rounded-xl flex items-center justify-center glass hover:border-cyan-400/30 transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M22 4C22 4 21.3 6.1 20 7.4C21.6 17.4 10.6 24.7 2 19C4.2 19.1 6.4 18.4 8 17C3 15.5 0.5 9.6 3 5C5.2 7.1 8.1 8.4 11 8.5C10.1 4.8 13.6 1.3 17.5 2.7C19.3 3.3 21 4 22 4Z" stroke="#8B8B8B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-xl flex items-center justify-center glass hover:border-cyan-400/30 transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="2" width="20" height="20" rx="6" stroke="#8B8B8B" strokeWidth="1.5"/>
                  <circle cx="12" cy="12" r="4" stroke="#8B8B8B" strokeWidth="1.5"/>
                  <circle cx="17.5" cy="6.5" r="1" fill="#8B8B8B"/>
                </svg>
              </a>
              <a href="mailto:support@nextechia.com" className="w-9 h-9 rounded-xl flex items-center justify-center glass hover:border-cyan-400/30 transition-all">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="2" y="4" width="20" height="16" rx="3" stroke="#8B8B8B" strokeWidth="1.5"/>
                  <path d="M2 7L12 13L22 7" stroke="#8B8B8B" strokeWidth="1.5" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>

          {/* App links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">{t.footer.appTitle}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#features" className="hover:text-white transition-colors">{t.footer.links.features}</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">{t.footer.links.howItWorks}</a></li>
              <li><a href="#export" className="hover:text-white transition-colors">{t.footer.links.exportFormats}</a></li>
              <li><a href="#compatibility" className="hover:text-white transition-colors">{t.footer.links.compatibility}</a></li>
              <li><a href="#download" className="hover:text-white transition-colors">{t.footer.links.download}</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">{t.footer.legalTitle}</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link href="/privacy" className="hover:text-white transition-colors">{t.footer.links.privacy}</Link></li>
              <li><Link href="/support" className="hover:text-white transition-colors">{t.footer.links.support}</Link></li>
              <li>
                <a href="mailto:support@nextechia.com" className="hover:text-white transition-colors">
                  support@nextechia.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.madeWith}</p>
        </div>
      </div>
    </footer>
  );
}
