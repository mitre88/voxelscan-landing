"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function PrivacyContent() {
  const { t } = useLanguage();
  const p = t.privacy;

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
              {p.backToHome}
            </Link>
          </div>
        </div>
      </header>

      <main className="px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-extrabold mb-2">{p.title}</h1>
          <p className="text-gray-500 text-sm mb-12">{p.lastUpdated}</p>

          <div className="prose prose-invert prose-sm max-w-none space-y-10">
            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s1.title}</h2>
              <p className="text-gray-400 leading-relaxed">{p.s1.body}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s2.title}</h2>
              <p className="text-gray-400 leading-relaxed mb-4">{p.s2.intro}</p>
              <h3 className="text-base font-semibold text-white mb-2">{p.s2.h1}</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                {p.s2.list1.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <h3 className="text-base font-semibold text-white mb-2 mt-4">{p.s2.h2}</h3>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                {p.s2.list2.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="text-gray-400 leading-relaxed mt-4">{p.s2.outro}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s3.title}</h2>
              <p className="text-gray-400 leading-relaxed">{p.s3.body}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s4.title}</h2>
              <p className="text-gray-400 leading-relaxed">{p.s4.body}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s5.title}</h2>
              <p className="text-gray-400 leading-relaxed mb-3">{p.s5.intro}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                {p.s5.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <p className="text-gray-400 leading-relaxed mt-3">{p.s5.outro}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s6.title}</h2>
              <p className="text-gray-400 leading-relaxed">{p.s6.body}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s7.title}</h2>
              <p className="text-gray-400 leading-relaxed mb-3">{p.s7.intro}</p>
              <ul className="list-disc list-inside space-y-2 text-gray-400">
                {p.s7.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s8.title}</h2>
              <p className="text-gray-400 leading-relaxed">{p.s8.body}</p>
            </section>

            <section>
              <h2 className="text-xl font-bold text-white mb-3">{p.s9.title}</h2>
              <p className="text-gray-400 leading-relaxed">{p.s9.body}</p>
              <div className="mt-3 p-4 rounded-xl"
                style={{ background: "rgba(0, 212, 255, 0.05)", border: "1px solid rgba(0, 212, 255, 0.1)" }}>
                <p className="text-white font-medium">{p.s9.company}</p>
                <p className="text-gray-400 text-sm">
                  {p.s9.emailLabel}{" "}
                  <a href="mailto:privacy@nextechia.com" className="text-cyan-400 hover:underline">
                    privacy@nextechia.com
                  </a>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
