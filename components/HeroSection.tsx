"use client";

import { motion } from "framer-motion";
import { MeshBackground } from "./MeshBackground";
import { useLanguage } from "@/lib/LanguageContext";

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[260px] sm:w-[300px]">
      {/* Multi-layer glow */}
      <div
        className="absolute inset-0 blur-[60px] opacity-50 scale-125"
        style={{ background: "radial-gradient(ellipse, #00D4FF 0%, #0040FF 40%, transparent 70%)" }}
      />
      <div
        className="absolute inset-0 blur-3xl opacity-25 scale-110"
        style={{ background: "radial-gradient(ellipse, #7B2FFF 0%, transparent 70%)" }}
      />

      {/* Phone frame */}
      <div
        className="relative rounded-[3rem] overflow-hidden"
        style={{
          background: "linear-gradient(145deg, #1e1e32, #0f0f1a)",
          boxShadow:
            "0 50px 100px rgba(0,0,0,0.7), 0 0 80px rgba(0, 212, 255, 0.12), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.5)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {/* Notch / Dynamic island */}
        <div className="flex items-center justify-between px-6 py-3 bg-black/40">
          <span className="text-xs text-white/50 font-medium">9:41</span>
          <div
            className="w-24 h-5 rounded-full bg-black flex items-center justify-center gap-2"
            style={{ boxShadow: "0 0 0 1px rgba(255,255,255,0.06)" }}
          >
            <div className="w-2 h-2 rounded-full bg-white/20" />
            <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-1.5 rounded-sm bg-white/50" />
            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
              <path d="M1 8C2.5 5 4.5 3.5 6 3.5C7.5 3.5 9.5 5 11 8" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M3 9.5C4 7.5 5 6.5 6 6.5C7 6.5 8 7.5 9 9.5" stroke="white" strokeOpacity="0.5" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        {/* App screen */}
        <div
          className="relative bg-black aspect-[9/19] overflow-hidden"
          style={{ background: "radial-gradient(circle at 50% 30%, #0a1828 0%, #050510 100%)" }}
        >
          {/* 3D mesh */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 260 560" preserveAspectRatio="xMidYMid slice">
            {/* Background grid */}
            {[60, 115, 170, 225, 280, 335, 390].map((y, i) => (
              <line key={`h${i}`} x1="20" y1={y} x2="240" y2={y} stroke="rgba(0,212,255,0.07)" strokeWidth="0.5" />
            ))}
            {[30, 66, 102, 138, 174, 210].map((x, i) => (
              <line key={`v${i}`} x1={x} y1="40" x2={x} y2="400" stroke="rgba(0,212,255,0.06)" strokeWidth="0.5" />
            ))}

            {/* Mesh triangles */}
            <path d="M30,60 L66,115 L102,60 L138,115 L174,60 L210,115" stroke="rgba(0,212,255,0.18)" strokeWidth="0.8" fill="none"/>
            <path d="M30,115 L66,60 L102,115 L138,60 L174,115 L210,60" stroke="rgba(0,212,255,0.12)" strokeWidth="0.8" fill="none"/>
            <path d="M30,115 L66,170 L102,115 L138,170 L174,115 L210,170" stroke="rgba(0,212,255,0.18)" strokeWidth="0.8" fill="none"/>
            <path d="M30,170 L66,115 L102,170 L138,115 L174,170 L210,115" stroke="rgba(0,212,255,0.12)" strokeWidth="0.8" fill="none"/>
            <path d="M30,170 L66,225 L102,170 L138,225 L174,170 L210,225" stroke="rgba(0,212,255,0.18)" strokeWidth="0.8" fill="none"/>
            <path d="M30,225 L66,170 L102,225 L138,170 L174,225 L210,170" stroke="rgba(0,212,255,0.12)" strokeWidth="0.8" fill="none"/>
            <path d="M30,225 L66,280 L102,225 L138,280 L174,225 L210,280" stroke="rgba(0,212,255,0.15)" strokeWidth="0.8" fill="none"/>
            <path d="M30,280 L66,225 L102,280 L138,225 L174,280 L210,225" stroke="rgba(0,212,255,0.1)" strokeWidth="0.8" fill="none"/>

            {/* Colored mesh highlight triangles */}
            <polygon points="66,115 102,60 102,115" fill="rgba(0,212,255,0.05)"/>
            <polygon points="102,170 138,115 138,170" fill="rgba(123,47,255,0.06)"/>
            <polygon points="138,225 174,170 174,225" fill="rgba(0,64,255,0.05)"/>

            {/* Scan points */}
            {Array.from({ length: 8 }, (_, row) =>
              Array.from({ length: 6 }, (_, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={30 + col * 36}
                  cy={60 + row * 55}
                  r={1.5 + (row + col) % 2}
                  fill={`rgba(0, 212, 255, ${0.25 + ((row * col) % 4) * 0.12})`}
                />
              ))
            )}

            {/* Active scan beam */}
            <rect x="0" y="192" width="260" height="10" fill="rgba(0,212,255,0.08)" style={{ filter: "blur(3px)" }} />
            <line x1="0" y1="197" x2="260" y2="197" stroke="rgba(0,212,255,0.9)" strokeWidth="1.5">
              <animate attributeName="y1" values="60;340;60" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="y2" values="60;340;60" dur="3s" repeatCount="indefinite"/>
            </line>
          </svg>

          {/* AR UI overlay */}
          <div className="absolute inset-0 flex flex-col justify-between p-4">
            {/* Corner brackets */}
            <div className="flex justify-between">
              <div className="w-8 h-8 border-l-[2px] border-t-[2px] border-cyan-400/70 rounded-tl-sm" />
              <div className="w-8 h-8 border-r-[2px] border-t-[2px] border-cyan-400/70 rounded-tr-sm" />
            </div>

            {/* Bottom HUD */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-cyan-400 text-[10px] font-mono tracking-widest">SCANNING</span>
                </div>
                <span className="text-white/40 text-[10px] font-mono">2,847 pts</span>
              </div>

              <div className="h-0.5 bg-white/8 rounded-full overflow-hidden mb-2">
                <div className="h-full w-3/4 rounded-full" style={{ background: "linear-gradient(90deg, #00D4FF, #7B2FFF)" }} />
              </div>

              <div className="flex justify-between">
                <div className="w-8 h-8 border-l-[2px] border-b-[2px] border-cyan-400/60 rounded-bl-sm" />
                <div className="flex items-center gap-2">
                  <div className="glass rounded-lg px-2 py-1 text-[9px] text-cyan-400 font-mono">OBJ MODE</div>
                  <div className="glass rounded-lg px-2 py-1 text-[9px] text-purple-400 font-mono">HD</div>
                </div>
                <div className="w-8 h-8 border-r-[2px] border-b-[2px] border-cyan-400/60 rounded-br-sm" />
              </div>
            </div>
          </div>
        </div>

        {/* Home indicator */}
        <div className="flex justify-center py-3 bg-black/40">
          <div className="w-20 h-1 rounded-full bg-white/25" />
        </div>
      </div>

      {/* Floating "Scan Complete" card */}
      <motion.div
        initial={{ opacity: 0, x: 40, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute -right-14 top-24 w-44"
        style={{
          background: "rgba(10,10,15,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(0,212,255,0.2)",
          borderRadius: "14px",
          padding: "12px 14px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(0,212,255,0.08)",
        }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "rgba(0,212,255,0.15)" }}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6L5 9L10 3" stroke="#00D4FF" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-xs font-semibold text-white">Scan Complete</span>
        </div>
        <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1.5">
          <span>12,340 triangles</span>
          <span className="text-cyan-400">HD</span>
        </div>
        <div className="flex gap-1">
          {["USDZ","OBJ","STL"].map((fmt) => (
            <span key={fmt} className="text-[9px] px-1.5 py-0.5 rounded-md font-medium"
              style={{ background: "rgba(123,47,255,0.15)", color: "#a78bfa" }}>
              {fmt}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Floating LiDAR points card */}
      <motion.div
        initial={{ opacity: 0, x: -40, y: 10 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 1.5, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute -left-12 bottom-28 w-36"
        style={{
          background: "rgba(10,10,15,0.85)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(123,47,255,0.2)",
          borderRadius: "14px",
          padding: "10px 12px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 20px rgba(123,47,255,0.08)",
        }}
      >
        <div className="text-[10px] text-gray-500 mb-1">LiDAR Depth</div>
        <div className="text-lg font-bold" style={{ background: "linear-gradient(135deg,#7B2FFF,#00D4FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          0.5mm
        </div>
        <div className="text-[10px] text-gray-500">accuracy</div>
      </motion.div>
    </div>
  );
}

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      <MeshBackground />

      {/* Large ambient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: "radial-gradient(circle, #00D4FF, transparent 70%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.05] pointer-events-none"
        style={{ background: "radial-gradient(circle, #7B2FFF, transparent 70%)", filter: "blur(60px)" }} />

      <div className="relative z-10 mx-auto max-w-6xl px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            {/* Social proof pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass mb-6 shimmer"
            >
              <div className="flex items-center gap-0.5">
                {[0,1,2,3,4].map((i) => (
                  <svg key={i} width="10" height="10" viewBox="0 0 24 24" fill="#FFB800">
                    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
                  </svg>
                ))}
              </div>
              <span className="text-sm text-white/80 font-medium">{t.hero.badge}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black leading-[1.0] tracking-tight mb-6"
              style={{ letterSpacing: "-0.03em" }}
            >
              {t.hero.headline1}
              <br />
              <span className="gradient-text">{t.hero.headline2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-400 leading-relaxed mb-8 max-w-lg"
            >
              {t.hero.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 mb-10"
            >
              <a href="#download" className="btn-primary px-8 py-4 rounded-2xl font-bold text-white text-base sm:text-lg">
                {t.hero.downloadFree}
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white/70 hover:text-white transition-all border border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
              >
                {t.hero.seeFeatures}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12H19M13 6L19 12L13 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex items-center gap-8 pt-2"
            >
              {[
                { value: "4.9★", label: t.hero.statAppStore },
                { value: "4+", label: t.hero.statExport },
                { value: "5", label: t.hero.statLanguages },
              ].map((stat, i) => (
                <div key={stat.label} className={`${i !== 0 ? "pl-8 border-l border-white/10" : ""}`}>
                  <div className="text-2xl font-black stat-number leading-none">{stat.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="flex justify-center animate-float"
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: "linear-gradient(to bottom, transparent, #0A0A0F)" }} />
    </section>
  );
}
