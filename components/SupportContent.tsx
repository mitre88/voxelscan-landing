"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function SupportContent() {
  const { t } = useLanguage();
  const s = t.support;

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white">
      {/* Header */}
      <header className="border-b border-white/5 px-6 py-4">
        <div className="mx-auto max-w-3xl flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg flex-shrink-0">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #00D4FF, #7B2FFF)" }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              </svg>
            </div>
            VoxelScan
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/" className="hidden sm:inline text-sm text-gray-400 hover:text-white transition-colors whitespace-nowrap">
              {s.backToHome}
            </Link>
          </div>
        </div>
      </header>

      <main className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          {/* Hero */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-extrabold mb-4">{s.title}</h1>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">{s.description}</p>
          </div>

          {/* Contact card */}
          <div className="rounded-2xl p-8 mb-16 relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, rgba(0, 212, 255, 0.06), rgba(123, 47, 255, 0.06))",
              border: "1px solid rgba(0, 212, 255, 0.12)",
            }}>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "rgba(0, 212, 255, 0.1)", border: "1px solid rgba(0, 212, 255, 0.2)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="20" height="16" rx="3" stroke="#00D4FF" strokeWidth="1.5"/>
                    <path d="M2 7L12 13L22 7" stroke="#00D4FF" strokeWidth="1.5"/>
                  </svg>
                </div>
                <div className="font-semibold text-white text-sm mb-1">{s.emailTitle}</div>
                <a href="mailto:support@nextechia.com" className="text-cyan-400 text-sm hover:underline">
                  support@nextechia.com
                </a>
                <p className="text-gray-500 text-xs mt-1">{s.emailResponse}</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "rgba(123, 47, 255, 0.1)", border: "1px solid rgba(123, 47, 255, 0.2)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="#7B2FFF" strokeWidth="1.5"/>
                    <path d="M12 8V12M12 16H12.01" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="font-semibold text-white text-sm mb-1">{s.faqTitle}</div>
                <p className="text-gray-400 text-sm">{s.faqSubtitle}</p>
                <p className="text-gray-500 text-xs mt-1">{s.faqInstant}</p>
              </div>

              <div className="text-center">
                <div className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center"
                  style={{ background: "rgba(0, 64, 255, 0.1)", border: "1px solid rgba(0, 64, 255, 0.2)" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" stroke="#0040FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="font-semibold text-white text-sm mb-1">{s.githubTitle}</div>
                <a href="#" className="text-blue-400 text-sm hover:underline">
                  {s.githubLink}
                </a>
                <p className="text-gray-500 text-xs mt-1">{s.githubSubtitle}</p>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-2xl font-bold mb-8">{s.faqHeading}</h2>

            <div className="space-y-4">
              {s.faqs.map((faq, i) => (
                <details key={i} className="group rounded-2xl overflow-hidden"
                  style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                  <summary className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-white/[0.02] transition-colors list-none">
                    <span className="font-semibold text-white text-sm pr-4">{faq.q}</span>
                    <div className="w-5 h-5 flex-shrink-0 text-gray-500 group-open:rotate-180 transition-transform">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </summary>
                  <div className="px-6 pb-5 border-t border-white/5">
                    <p className="text-gray-400 text-sm leading-relaxed pt-4">{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Still need help */}
          <div className="mt-16 text-center">
            <p className="text-gray-500 mb-4">{s.stillNeedHelp}</p>
            <a href="mailto:support@nextechia.com"
              className="inline-block px-8 py-4 rounded-2xl font-semibold text-white"
              style={{
                background: "linear-gradient(135deg, #00D4FF, #0040FF)",
                boxShadow: "0 10px 30px rgba(0, 212, 255, 0.2)",
              }}>
              {s.contactBtn}
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
