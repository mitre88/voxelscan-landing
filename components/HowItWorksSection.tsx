"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";

const steps = [
  {
    number: "01",
    title: "Point your iPhone",
    description:
      "Open VoxelScan, select Object or Room mode, and point your iPhone's camera at what you want to capture. The LiDAR sensor activates instantly.",
    color: "#00D4FF",
  },
  {
    number: "02",
    title: "Watch the mesh build",
    description:
      "Move slowly around the subject. Watch in real time as thousands of 3D points populate the mesh on your screen. Green means captured, scanning continues until complete.",
    color: "#7B2FFF",
  },
  {
    number: "03",
    title: "Export and share",
    description:
      "Tap export and choose your format: USDZ for AR, OBJ for 3D editing, STL for printing, PLY for advanced tools. Share directly to any app.",
    color: "#0040FF",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-32 px-6 relative" id="how-it-works">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-purple-400 font-medium">Simple process</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Scan in{" "}
            <span className="gradient-text">3 steps.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From idea to 3D model in minutes. No calibration, no setup, no expertise required.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid lg:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[calc(16.6%)] right-[calc(16.6%)] h-px"
            style={{ background: "linear-gradient(90deg, #00D4FF, #7B2FFF, #0040FF)" }} />

          {steps.map((step, i) => (
            <StaggerItem key={i}>
              <div className="relative text-center lg:text-left">
                {/* Step number bubble */}
                <div className="relative inline-flex lg:flex items-center justify-center w-16 h-16 rounded-2xl mb-6 mx-auto lg:mx-0"
                  style={{
                    background: `rgba(${step.color === "#00D4FF" ? "0, 212, 255" : step.color === "#7B2FFF" ? "123, 47, 255" : "0, 64, 255"}, 0.1)`,
                    border: `1px solid ${step.color}30`,
                    boxShadow: `0 0 30px ${step.color}20`,
                  }}>
                  <span className="text-2xl font-black" style={{ color: step.color }}>
                    {step.number}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
