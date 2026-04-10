"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";

const devices = [
  { name: "iPhone 12 Pro", year: "2020", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 12 Pro Max", year: "2020", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 13 Pro", year: "2021", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 13 Pro Max", year: "2021", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 14 Pro", year: "2022", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 14 Pro Max", year: "2022", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 15 Pro", year: "2023", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 15 Pro Max", year: "2023", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 16 Pro", year: "2024", supported: true, note: "LiDAR Scanner" },
  { name: "iPhone 16 Pro Max", year: "2024", supported: true, note: "LiDAR Scanner" },
  { name: "iPad Pro 2020 (11\")", year: "2020", supported: true, note: "LiDAR Scanner" },
  { name: "iPad Pro 2020 (12.9\")", year: "2020", supported: true, note: "LiDAR Scanner" },
  { name: "iPad Pro 2021+", year: "2021+", supported: true, note: "LiDAR Scanner" },
  { name: "iPad Pro M4", year: "2024", supported: true, note: "Ultra Thin + LiDAR" },
];

export function CompatibilitySection() {
  return (
    <section className="py-32 px-6 relative" id="compatibility">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-purple-400 font-medium">Device requirements</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            LiDAR-equipped{" "}
            <span className="gradient-text">devices only.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            VoxelScan requires a LiDAR sensor for professional 3D scanning. Available exclusively on iPhone Pro and iPad Pro models.
          </p>
        </AnimatedSection>

        {/* Requirements banner */}
        <AnimatedSection className="mb-10">
          <div className="glass rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center"
              style={{ background: "rgba(0, 212, 255, 0.1)", border: "1px solid rgba(0, 212, 255, 0.2)" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="10" stroke="#00D4FF" strokeWidth="1.5"/>
                <path d="M12 8V12M12 16H12.01" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white mb-1">Minimum Requirements</h3>
              <p className="text-gray-400 text-sm">
                iPhone 12 Pro or later / iPad Pro 2020 or later — iOS 16.0+ required — LiDAR sensor mandatory for scanning
              </p>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
              style={{ background: "rgba(0, 212, 255, 0.08)", border: "1px solid rgba(0, 212, 255, 0.15)" }}>
              <span className="text-cyan-400 font-bold text-sm">Free Download</span>
            </div>
          </div>
        </AnimatedSection>

        {/* Device grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {devices.map((device, i) => (
            <StaggerItem key={i}>
              <div className="glass rounded-xl p-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(0, 212, 255, 0.1)" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <rect x="5" y="2" width="14" height="20" rx="3" stroke="#00D4FF" strokeWidth="1.5"/>
                    <circle cx="12" cy="18" r="1" fill="#00D4FF" fillOpacity="0.6"/>
                  </svg>
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-white truncate">{device.name}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{device.year}</span>
                    <span className="text-xs text-cyan-400">{device.note}</span>
                  </div>
                </div>
                <div className="ml-auto">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(0, 212, 255, 0.15)" }}>
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
