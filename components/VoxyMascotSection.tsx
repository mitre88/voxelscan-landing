"use client";

import { AnimatedSection } from "./AnimatedSection";

function VoxyAnimation() {
  return (
    <div className="relative w-48 h-48 mx-auto">
      {/* Glow */}
      <div className="absolute inset-0 blur-2xl opacity-30"
        style={{ background: "radial-gradient(circle, #00D4FF, #7B2FFF, transparent 70%)" }} />

      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        style={{ animation: "float 4s ease-in-out infinite" }}
      >
        {/* Voxy — kawaii isometric voxel cube with scanning eye */}

        {/* Shadow */}
        <ellipse cx="100" cy="175" rx="40" ry="8" fill="rgba(0,0,0,0.3)" />

        {/* Body - isometric cube */}
        {/* Top face */}
        <polygon
          points="100,40 150,70 100,100 50,70"
          fill="url(#voxyTop)"
        />
        {/* Left face */}
        <polygon
          points="50,70 100,100 100,150 50,120"
          fill="url(#voxyLeft)"
        />
        {/* Right face */}
        <polygon
          points="100,100 150,70 150,120 100,150"
          fill="url(#voxyRight)"
        />

        {/* Gradients */}
        <defs>
          <linearGradient id="voxyTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#0080FF" />
          </linearGradient>
          <linearGradient id="voxyLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#004080" />
            <stop offset="100%" stopColor="#0050B0" />
          </linearGradient>
          <linearGradient id="voxyRight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0050C0" />
            <stop offset="100%" stopColor="#003080" />
          </linearGradient>

          {/* Scanning beam gradient */}
          <linearGradient id="scanBeam" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" stopOpacity="0" />
            <stop offset="50%" stopColor="#00D4FF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Face - on front right face */}
        {/* Eye — scanning beam eye */}
        <ellipse cx="118" cy="105" rx="14" ry="12" fill="rgba(0,0,0,0.4)" />
        <ellipse cx="118" cy="105" rx="10" ry="8" fill="#001020" />
        {/* Scanning beam from eye */}
        <ellipse cx="118" cy="105" rx="8" ry="2"
          fill="url(#scanBeam)"
          style={{ animation: "pulse 1.5s ease-in-out infinite" }}
        />
        <circle cx="118" cy="105" r="4" fill="#00D4FF"
          style={{ animation: "pulse 1.5s ease-in-out infinite" }} />
        <circle cx="120" cy="103" r="1.5" fill="white" fillOpacity="0.8" />

        {/* Second eye (smaller, to the right on same face) */}
        <ellipse cx="133" cy="100" rx="8" ry="7" fill="rgba(0,0,0,0.4)" />
        <ellipse cx="133" cy="100" rx="5" ry="5" fill="#001020" />
        <circle cx="133" cy="100" r="2.5" fill="#7B2FFF"
          style={{ animation: "pulse 1.8s ease-in-out infinite" }} />
        <circle cx="134" cy="99" r="1" fill="white" fillOpacity="0.8" />

        {/* Smile */}
        <path d="M112,118 Q122,126 132,118"
          stroke="rgba(0, 212, 255, 0.6)" strokeWidth="1.5" fill="none"
          strokeLinecap="round" />

        {/* Rosy cheeks */}
        <circle cx="108" cy="115" r="5" fill="rgba(255, 100, 150, 0.2)" />
        <circle cx="138" cy="110" r="5" fill="rgba(255, 100, 150, 0.2)" />

        {/* Scan lines emanating from cube (scanning effect) */}
        <line x1="150" y1="70" x2="185" y2="55" stroke="rgba(0,212,255,0.3)" strokeWidth="1" strokeDasharray="3,3"
          style={{ animation: "pulse 2s ease-in-out infinite" }} />
        <line x1="150" y1="85" x2="188" y2="80" stroke="rgba(0,212,255,0.2)" strokeWidth="1" strokeDasharray="3,3"
          style={{ animation: "pulse 2s ease-in-out infinite", animationDelay: "0.3s" }} />
        <line x1="150" y1="100" x2="185" y2="105" stroke="rgba(0,212,255,0.15)" strokeWidth="1" strokeDasharray="3,3"
          style={{ animation: "pulse 2s ease-in-out infinite", animationDelay: "0.6s" }} />

        {/* Antenna on top */}
        <line x1="100" y1="40" x2="100" y2="18" stroke="rgba(0,212,255,0.6)" strokeWidth="1.5" />
        <circle cx="100" cy="14" r="4" fill="#00D4FF"
          style={{ animation: "pulse 1s ease-in-out infinite" }} />
      </svg>
    </div>
  );
}

export function VoxyMascotSection() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px]"
          style={{ background: "radial-gradient(ellipse, rgba(0,212,255,0.06), transparent 70%)" }} />
      </div>

      <div className="mx-auto max-w-4xl relative">
        <div className="glass rounded-3xl p-12 relative overflow-hidden">
          {/* Background decor */}
          <div className="absolute top-0 right-0 w-64 h-64 opacity-10"
            style={{ background: "radial-gradient(circle, #00D4FF, transparent 70%)" }} />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <VoxyAnimation />
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-4">
                <span className="text-sm text-cyan-400 font-medium">Meet your companion</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
                Say hello to{" "}
                <span className="gradient-text">Voxy.</span>
              </h2>

              <p className="text-gray-400 leading-relaxed mb-4">
                Voxy is your kawaii voxel cube companion — an isometric little buddy who lives inside VoxelScan. He has a scanning beam eye that shoots cyan laser pulses, always ready to help you capture the world in 3D.
              </p>

              <p className="text-gray-400 leading-relaxed mb-6">
                Voxy cheers you on during long scans, celebrates when you export a perfect model, and gives you tips when you need them. He is part guide, part cheerleader, part scanning wizard.
              </p>

              <div className="flex flex-wrap gap-3">
                {["Idle breathing", "Happy bounce", "Scan beam", "Thinking mode", "Excited spin"].map((mood) => (
                  <span key={mood} className="px-3 py-1 rounded-full text-xs font-medium bg-cyan-400/10 text-cyan-400 border border-cyan-400/20">
                    {mood}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
