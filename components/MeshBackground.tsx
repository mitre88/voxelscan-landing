"use client";

export function MeshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient orbs */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-20 animate-pulse-slow"
        style={{
          background:
            "radial-gradient(circle, #00D4FF 0%, #0040FF 50%, transparent 70%)",
        }}
      />
      <div
        className="absolute -bottom-20 -left-40 w-[500px] h-[500px] rounded-full opacity-15 animate-pulse-slow"
        style={{
          background:
            "radial-gradient(circle, #7B2FFF 0%, #0040FF 50%, transparent 70%)",
          animationDelay: "2s",
        }}
      />

      {/* Wireframe mesh SVG */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        xmlns="http://www.w3.org/2000/svg"
        style={{ animation: "meshDrift 20s ease-in-out infinite" }}
      >
        <defs>
          <pattern
            id="mesh-grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="rgba(0, 212, 255, 0.08)"
              strokeWidth="0.5"
            />
          </pattern>
          <radialGradient id="mesh-fade" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="mesh-mask">
            <rect width="100%" height="100%" fill="url(#mesh-fade)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#mesh-grid)"
          mask="url(#mesh-mask)"
        />

        {/* 3D wireframe cube/mesh shapes */}
        <g opacity="0.6" style={{ animation: "float 8s ease-in-out infinite" }}>
          <polygon
            points="200,80 280,120 280,200 200,160"
            fill="none"
            stroke="rgba(0, 212, 255, 0.25)"
            strokeWidth="1"
          />
          <polygon
            points="200,80 200,160 120,120"
            fill="none"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="1"
          />
          <polygon
            points="200,80 280,120 200,120 120,80"
            fill="none"
            stroke="rgba(0, 212, 255, 0.15)"
            strokeWidth="1"
          />
          <line
            x1="200"
            y1="80"
            x2="200"
            y2="160"
            stroke="rgba(0, 212, 255, 0.2)"
            strokeWidth="1"
            strokeDasharray="4,4"
          />
        </g>

        <g
          opacity="0.4"
          style={{ animation: "float 10s ease-in-out infinite reverse" }}
        >
          <polygon
            points="700,150 780,190 780,270 700,230"
            fill="none"
            stroke="rgba(123, 47, 255, 0.3)"
            strokeWidth="1"
          />
          <polygon
            points="700,150 700,230 620,190"
            fill="none"
            stroke="rgba(123, 47, 255, 0.2)"
            strokeWidth="1"
          />
          <polygon
            points="700,150 780,190 700,190 620,150"
            fill="none"
            stroke="rgba(123, 47, 255, 0.15)"
            strokeWidth="1"
          />
        </g>

        {/* Floating dots */}
        {[
          { cx: 150, cy: 300, r: 2, delay: "0s" },
          { cx: 400, cy: 100, r: 1.5, delay: "1s" },
          { cx: 600, cy: 250, r: 2, delay: "2s" },
          { cx: 750, cy: 150, r: 1, delay: "0.5s" },
          { cx: 300, cy: 400, r: 1.5, delay: "1.5s" },
          { cx: 850, cy: 350, r: 2, delay: "3s" },
          { cx: 100, cy: 450, r: 1, delay: "2.5s" },
          { cx: 500, cy: 350, r: 1.5, delay: "0.8s" },
        ].map((dot, i) => (
          <circle
            key={i}
            cx={dot.cx}
            cy={dot.cy}
            r={dot.r}
            fill="rgba(0, 212, 255, 0.6)"
            style={{
              animation: `pulse 3s ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}

        {/* Connecting lines */}
        <line
          x1="150"
          y1="300"
          x2="300"
          y2="400"
          stroke="rgba(0, 212, 255, 0.06)"
          strokeWidth="0.5"
        />
        <line
          x1="400"
          y1="100"
          x2="600"
          y2="250"
          stroke="rgba(0, 212, 255, 0.06)"
          strokeWidth="0.5"
        />
        <line
          x1="600"
          y1="250"
          x2="750"
          y2="150"
          stroke="rgba(123, 47, 255, 0.08)"
          strokeWidth="0.5"
        />
        <line
          x1="500"
          y1="350"
          x2="850"
          y2="350"
          stroke="rgba(123, 47, 255, 0.06)"
          strokeWidth="0.5"
        />
      </svg>
    </div>
  );
}
