"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { EngineeringCoreScene } from "./EngineeringCoreScene";
import { useCursorPosition } from "@/hooks/useCursorPosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface EngineeringCoreProps {
  scrollProgress: number;
}

// SVG fallback for mobile/reduced-motion
function EngineeringCoreFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full max-w-[400px] opacity-30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer dimension brackets */}
        <line x1="40" y1="40" x2="70" y2="40" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="40" y1="40" x2="40" y2="70" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="360" y1="40" x2="330" y2="40" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="360" y1="40" x2="360" y2="70" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="40" y1="360" x2="70" y2="360" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="40" y1="360" x2="40" y2="330" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="360" y1="360" x2="330" y2="360" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />
        <line x1="360" y1="360" x2="360" y2="330" stroke="#D9CFEE" strokeWidth="1" opacity="0.8" />

        {/* Outer ring */}
        <circle cx="200" cy="200" r="140" stroke="#5B3FA6" strokeWidth="0.5" opacity="0.3" />
        {/* Mid ring */}
        <circle cx="200" cy="200" r="100" stroke="#5B3FA6" strokeWidth="0.5" opacity="0.4" />
        {/* Inner ring */}
        <circle cx="200" cy="200" r="65" stroke="#5B3FA6" strokeWidth="0.5" opacity="0.5" />

        {/* Structural octahedron wireframe */}
        <polygon
          points="200,110 270,165 270,235 200,290 130,235 130,165"
          stroke="#5B3FA6"
          strokeWidth="0.75"
          fill="none"
          opacity="0.35"
        />
        <line x1="200" y1="110" x2="200" y2="290" stroke="#5B3FA6" strokeWidth="0.5" opacity="0.25" />
        <line x1="130" y1="165" x2="270" y2="235" stroke="#5B3FA6" strokeWidth="0.5" opacity="0.25" />
        <line x1="130" y1="235" x2="270" y2="165" stroke="#5B3FA6" strokeWidth="0.5" opacity="0.25" />

        {/* Node markers on mid ring */}
        {[0, 60, 120, 180, 240, 300].map((angle) => {
          const rad = (angle * Math.PI) / 180;
          const x = 200 + Math.cos(rad) * 100;
          const y = 200 + Math.sin(rad) * 100;
          return (
            <g key={angle}>
              <polygon
                points={`${x},${y - 6} ${x + 5},${y + 3} ${x - 5},${y + 3}`}
                fill="#9A5A1A"
                opacity="0.8"
              />
              <line x1="200" y1="200" x2={x} y2={y} stroke="#D9CFEE" strokeWidth="0.5" opacity="0.4" />
            </g>
          );
        })}

        {/* Core icosahedron suggestion */}
        <polygon
          points="200,175 215,187 210,205 190,205 185,187"
          stroke="#5B3FA6"
          strokeWidth="1"
          fill="rgba(91, 63, 166, 0.08)"
          opacity="0.8"
        />
        <circle cx="200" cy="200" r="4" fill="#9A5A1A" opacity="0.9" />

        {/* Circuit pathway lines */}
        <path
          d="M 130 200 Q 160 170 200 165 Q 240 160 270 200"
          stroke="#F0C48A"
          strokeWidth="0.75"
          fill="none"
          opacity="0.6"
        />
        <path
          d="M 200 130 Q 230 160 235 200 Q 240 240 200 270"
          stroke="#F0C48A"
          strokeWidth="0.75"
          fill="none"
          opacity="0.6"
        />

        {/* Dimension labels */}
        <text x="44" y="38" fill="#5E5577" fontSize="8" fontFamily="JetBrains Mono, monospace" opacity="0.7">X:0000</text>
        <text x="300" y="38" fill="#5E5577" fontSize="8" fontFamily="JetBrains Mono, monospace" opacity="0.7">REV:01</text>
      </svg>
    </div>
  );
}

export function EngineeringCore({ scrollProgress }: EngineeringCoreProps) {
  const cursor = useCursorPosition();
  const reducedMotion = useReducedMotion();
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  if (reducedMotion || isMobile) {
    return <EngineeringCoreFallback />;
  }

  return (
    <div
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]} // Capped for GPU performance
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
      >
        <Suspense fallback={null}>
          <EngineeringCoreScene
            scrollProgress={scrollProgress}
            mouseX={cursor.current.normalizedX}
            mouseY={cursor.current.normalizedY}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
