"use client";

import { AnimatedSection } from "./AnimatedSection";

const stats = [
  {
    value: "14+",
    label: "Compatible Devices",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="2" width="14" height="20" rx="3" stroke="#00D4FF" strokeWidth="1.5"/>
        <circle cx="12" cy="18" r="1" fill="#00D4FF" fillOpacity="0.7"/>
      </svg>
    ),
    color: "#00D4FF",
  },
  {
    value: "4+",
    label: "Export Formats",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M12 2V16M12 16L8 12M12 16L16 12" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 18H21" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    color: "#7B2FFF",
  },
  {
    value: "5",
    label: "Languages",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#0040FF" strokeWidth="1.5"/>
        <path d="M12 2C12 2 8 7 8 12C8 17 12 22 12 22M12 2C12 2 16 7 16 12C16 17 12 22 12 22M2 12H22" stroke="#0040FF" strokeWidth="1" strokeOpacity="0.6"/>
      </svg>
    ),
    color: "#0040FF",
  },
  {
    value: "Free",
    label: "Download",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M9 12L11 14L15 10M12 2L14.5 7H20L15.5 10.5L17.5 16L12 12.5L6.5 16L8.5 10.5L4 7H9.5L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    color: "#00D4FF",
  },
];

export function StatsStrip() {
  return (
    <AnimatedSection>
      <div className="py-6 px-6">
        <div className="mx-auto max-w-6xl">
          <div
            className="rounded-2xl grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/5"
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="flex items-center gap-3 px-6 py-5 group hover:bg-white/[0.02] transition-colors duration-200"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: `${stat.color}14`,
                    border: `1px solid ${stat.color}22`,
                  }}
                >
                  {stat.icon}
                </div>
                <div>
                  <div
                    className="text-xl font-black leading-none"
                    style={{
                      background: `linear-gradient(135deg, #ffffff 0%, ${stat.color} 100%)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
