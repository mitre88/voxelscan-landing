"use client";

import { motion } from "framer-motion";
import { MeshBackground } from "./MeshBackground";

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[300px]">
      {/* Glow effect behind phone */}
      <div
        className="absolute inset-0 blur-3xl opacity-40 scale-110"
        style={{
          background: "radial-gradient(circle, #00D4FF 0%, #0040FF 50%, transparent 80%)",
        }}
      />
      {/* Phone frame */}
      <div className="relative rounded-[3rem] overflow-hidden border border-white/10"
        style={{
          background: "linear-gradient(145deg, #1a1a2e, #0f0f1a)",
          boxShadow: "0 40px 80px rgba(0,0,0,0.6), 0 0 60px rgba(0, 212, 255, 0.15), inset 0 1px 0 rgba(255,255,255,0.1)",
        }}>
        {/* Status bar */}
        <div className="flex items-center justify-between px-6 py-3 bg-black/30">
          <span className="text-xs text-white/60">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-3 h-1.5 rounded-sm bg-white/60" />
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 8C2.5 5 4.5 3.5 6 3.5C7.5 3.5 9.5 5 11 8" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M3 9.5C4 7.5 5 6.5 6 6.5C7 6.5 8 7.5 9 9.5" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* App screen content */}
        <div className="relative bg-black aspect-[9/19] overflow-hidden">
          {/* Camera view */}
          <div className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 50% 40%, #0d1a2e 0%, #050510 100%)",
            }}>
            {/* 3D mesh visualization */}
            <svg className="w-full h-full" viewBox="0 0 260 560" preserveAspectRatio="xMidYMid slice">
              {/* Scan grid points */}
              {Array.from({ length: 8 }, (_, row) =>
                Array.from({ length: 6 }, (_, col) => (
                  <circle
                    key={`${row}-${col}`}
                    cx={30 + col * 36}
                    cy={60 + row * 55}
                    r="2"
                    fill={`rgba(0, 212, 255, ${0.3 + Math.random() * 0.5})`}
                  />
                ))
              )}
              {/* Triangulated mesh lines */}
              <path d="M30,60 L66,115 L102,60 L138,115 L174,60 L210,115" stroke="rgba(0,212,255,0.2)" strokeWidth="0.8" fill="none"/>
              <path d="M30,115 L66,60 L102,115 L138,60 L174,115 L210,60" stroke="rgba(0,212,255,0.15)" strokeWidth="0.8" fill="none"/>
              <path d="M30,115 L66,170 L102,115 L138,170 L174,115 L210,170" stroke="rgba(0,212,255,0.2)" strokeWidth="0.8" fill="none"/>
              <path d="M30,170 L66,115 L102,170 L138,115 L174,170 L210,115" stroke="rgba(0,212,255,0.15)" strokeWidth="0.8" fill="none"/>
              <path d="M30,170 L66,225 L102,170 L138,225 L174,170 L210,225" stroke="rgba(0,212,255,0.2)" strokeWidth="0.8" fill="none"/>
              <path d="M30,225 L66,170 L102,225 L138,170 L174,225 L210,170" stroke="rgba(0,212,255,0.15)" strokeWidth="0.8" fill="none"/>
              <path d="M30,225 L66,280 L102,225 L138,280 L174,225 L210,280" stroke="rgba(0,212,255,0.2)" strokeWidth="0.8" fill="none"/>
              <path d="M30,280 L66,225 L102,280 L138,225 L174,280 L210,225" stroke="rgba(0,212,255,0.15)" strokeWidth="0.8" fill="none"/>

              {/* Horizontal scan lines */}
              {[60, 115, 170, 225, 280, 335].map((y, i) => (
                <line key={i} x1="30" y1={y} x2="210" y2={y} stroke="rgba(0,212,255,0.1)" strokeWidth="0.5" />
              ))}
              {/* Vertical lines */}
              {[30, 66, 102, 138, 174, 210].map((x, i) => (
                <line key={i} x1={x} y1="60" x2={x} y2="335" stroke="rgba(0,212,255,0.08)" strokeWidth="0.5" />
              ))}

              {/* Active scan beam */}
              <rect x="0" y="195" width="260" height="6"
                fill="rgba(0, 212, 255, 0.15)"
                style={{ filter: "blur(2px)" }}
              />
              <line x1="0" y1="198" x2="260" y2="198" stroke="rgba(0, 212, 255, 0.8)" strokeWidth="1.5" />
            </svg>

            {/* Scan overlay UI */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              {/* Scanning indicator */}
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-cyan-400 text-xs font-mono">SCANNING...</span>
                <span className="ml-auto text-white/40 text-xs font-mono">2,847 pts</span>
              </div>
              {/* Progress bar */}
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-3/4 rounded-full"
                  style={{ background: "linear-gradient(90deg, #00D4FF, #7B2FFF)" }} />
              </div>
            </div>

            {/* Corner targeting brackets */}
            <div className="absolute top-8 left-5 w-8 h-8 border-l-2 border-t-2 border-cyan-400/60" />
            <div className="absolute top-8 right-5 w-8 h-8 border-r-2 border-t-2 border-cyan-400/60" />
            <div className="absolute bottom-20 left-5 w-8 h-8 border-l-2 border-b-2 border-cyan-400/60" />
            <div className="absolute bottom-20 right-5 w-8 h-8 border-r-2 border-b-2 border-cyan-400/60" />
          </div>
        </div>

        {/* Home indicator */}
        <div className="flex justify-center py-3 bg-black/30">
          <div className="w-20 h-1 rounded-full bg-white/30" />
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      <MeshBackground />

      <div className="relative z-10 mx-auto max-w-6xl px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-sm text-cyan-400 font-medium">Powered by LiDAR + ARKit + Metal</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
            >
              Your iPhone
              <br />
              <span className="gradient-text">is a 3D Scanner.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 leading-relaxed mb-8 max-w-lg"
            >
              Professional-grade 3D scanning in your pocket. Capture any object or room with LiDAR precision and export to USDZ, OBJ, STL, PLY — no hardware required.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a
                href="#download"
                className="btn-primary px-8 py-4 rounded-2xl font-bold text-white text-lg"
              >
                Download Free
              </a>
              <a
                href="#features"
                className="px-8 py-4 rounded-2xl font-semibold text-white/70 hover:text-white transition-colors border border-white/10 hover:border-white/20"
              >
                See Features
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-8"
            >
              {[
                { value: "4.9", label: "App Store" },
                { value: "4+", label: "Export formats" },
                { value: "5", label: "Languages" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold gradient-text-cyan-blue">{stat.value}</div>
                  <div className="text-xs text-gray-500">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center animate-float"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #0A0A0F)" }} />
    </section>
  );
}
