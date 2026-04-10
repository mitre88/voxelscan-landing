"use client";

import { AnimatedSection, StaggerContainer, StaggerItem } from "./AnimatedSection";

const testimonials = [
  {
    name: "Marcus Holden",
    role: "3D Artist & Freelancer",
    avatar: "MH",
    color: "#00D4FF",
    rating: 5,
    text: "I used to spend 3+ hours photogrammetry scanning a single object. VoxelScan does it in 10 minutes with comparable quality. For quick client mockups, this is an absolute game changer. The OBJ exports import cleanly into Blender with zero cleanup.",
  },
  {
    name: "Sofia Reyes",
    role: "Interior Designer, Studio Lumière",
    avatar: "SR",
    color: "#7B2FFF",
    rating: 5,
    text: "Room mode is exactly what I needed. I scan client spaces on-site and have accurate measurements before I leave. My team pulls the USDZ files into our AR workflow to visualize furniture placement. We closed three contracts this month using VoxelScan presentations.",
  },
  {
    name: "Dave Kowalski",
    role: "3D Printing Hobbyist",
    avatar: "DK",
    color: "#0040FF",
    rating: 5,
    text: "Finally an app that actually exports print-ready STLs. I scanned my kid's Lego creations and they printed perfectly on the first try — no mesh errors, no weird artifacts. The STL quality from my iPhone 15 Pro is genuinely impressive. Worth every penny (it is free).",
  },
];

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#FFB800">
      <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
    </svg>
  );
}

export function TestimonialsSection() {
  return (
    <section className="py-32 px-6 relative">
      <div className="section-divider mb-32" />

      <div className="mx-auto max-w-6xl">
        <AnimatedSection className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
            <span className="text-sm text-yellow-400 font-medium">4.9 on App Store</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
            Real people.{" "}
            <span className="gradient-text">Real scans.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From professional studios to home workshops — VoxelScan is changing how people capture the physical world.
          </p>
        </AnimatedSection>

        <StaggerContainer className="grid lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <div className="glass glass-hover rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
                {/* Accent corner */}
                <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
                  style={{ background: `linear-gradient(to bottom, ${t.color}, transparent)` }} />

                <div className="flex items-center gap-3 mb-4 pl-2">
                  {/* Avatar */}
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${t.color}40, ${t.color}20)`,
                      border: `1px solid ${t.color}30`,
                      color: t.color,
                    }}>
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.role}</div>
                  </div>
                </div>

                {/* Stars */}
                <div className="flex items-center gap-0.5 mb-4 pl-2">
                  {Array.from({ length: t.rating }, (_, j) => <StarIcon key={j} />)}
                </div>

                <p className="text-gray-300 text-sm leading-relaxed flex-1 pl-2">
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
