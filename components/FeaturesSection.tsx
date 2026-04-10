"use client";

import { StaggerContainer, StaggerItem, AnimatedSection } from "./AnimatedSection";

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L20 7V17L12 22L4 17V7L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="12" cy="12" r="3" stroke="#00D4FF" strokeWidth="1.5"/>
        <path d="M12 9V7M12 17V15M9 12H7M17 12H15" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Real-Time LiDAR 3D Scanning",
    description: "Leverage your iPhone's LiDAR sensor to capture millimeter-accurate 3D data of any object or space in real time.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M3 6L7 4L12 6L17 4L21 6V18L17 20L12 18L7 20L3 18V6Z" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M12 6V18M7 4V20M17 4V20" stroke="#7B2FFF" strokeWidth="1" strokeOpacity="0.5"/>
      </svg>
    ),
    title: "Live Mesh Visualization",
    description: "Watch the 3D mesh materialize on your camera in real time — see every polygon form as you scan.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke="#00D4FF" strokeWidth="1.5"/>
        <rect x="13" y="3" width="8" height="8" rx="2" stroke="#7B2FFF" strokeWidth="1.5"/>
        <rect x="3" y="13" width="8" height="8" rx="2" stroke="#7B2FFF" strokeWidth="1.5"/>
        <rect x="13" y="13" width="8" height="8" rx="2" stroke="#00D4FF" strokeWidth="1.5"/>
      </svg>
    ),
    title: "Multiple Scan Modes",
    description: "Object mode for precise item capture. Room mode for full interior spaces. Each mode optimized for its use case.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M2 12C2 12 5 6 12 6C19 6 22 12 22 12C22 12 19 18 12 18C5 18 2 12 2 12Z" stroke="#00D4FF" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="3" stroke="#00D4FF" strokeWidth="1.5"/>
      </svg>
    ),
    title: "3D Model Viewer",
    description: "Interactive viewer with three visualization modes: Solid shaded, Wireframe overlay, and Point Cloud. Inspect every detail.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2V16M12 16L8 12M12 16L16 12" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3 18H21M3 18V20H21V18" stroke="#7B2FFF" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    title: "Export Anywhere",
    description: "Export to USDZ for Apple AR, OBJ for 3D software, STL for 3D printing, PLY for research and point cloud tools.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" stroke="#00D4FF" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" stroke="#7B2FFF" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    title: "AR Quick Look",
    description: "Preview any scan in augmented reality with one tap. Place 3D models in your real world before exporting.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-32 px-6 relative" id="features">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full opacity-5"
          style={{ background: "radial-gradient(ellipse, #00D4FF, transparent 70%)" }} />
      </div>

      <div className="mx-auto max-w-6xl relative">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-cyan-400 font-medium">Everything you need</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Professional tools.{" "}
            <span className="gradient-text">Zero compromise.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            VoxelScan packs the full feature set of dedicated 3D scanning hardware into your iPhone — powered by Apple Silicon and LiDAR.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <StaggerItem key={i}>
              <div className="glass glass-hover rounded-2xl p-6 h-full">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(0, 212, 255, 0.08)", border: "1px solid rgba(0, 212, 255, 0.12)" }}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
