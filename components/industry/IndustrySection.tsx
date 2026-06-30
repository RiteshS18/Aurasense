"use client";

import { motion } from "framer-motion";
import { industries } from "@/content/site-content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";

function IndustryDiagram({ id }: { id: string }) {
  const diagrams: Record<string, React.ReactNode> = {
    manufacturing: (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-24 opacity-60">
        {/* Factory floor outline */}
        <rect x="10" y="60" width="180" height="70" stroke="#7E22CE" strokeWidth="0.5" opacity="0.3" fill="none" />
        {/* Machines */}
        {[30, 80, 130].map((x, i) => (
          <g key={i}>
            <rect x={x} y="70" width="30" height="40" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.05)" />
            <rect x={x + 5} y="75" width="8" height="8" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.1)" />
            <line x1={x + 15} y1="60" x2={x + 15} y2="70" stroke="#7E22CE" strokeWidth="0.5" opacity="0.5" />
          </g>
        ))}
        {/* Conveyor */}
        <line x1="10" y1="115" x2="190" y2="115" stroke="#7E22CE" strokeWidth="1" strokeDasharray="4 2" opacity="0.3" />
        {/* Warning markers */}
        <polygon points="95,45 105,45 100,35" fill="none" stroke="#7E22CE" strokeWidth="1" opacity="0.7" />
        <text x="97" y="43" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono">!</text>
        {/* Labels */}
        <text x="10" y="25" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" opacity="0.5">PRODUCTION FLOOR — ZONE A</text>
        <text x="10" y="35" fill="#94A3B8" fontSize="6" fontFamily="JetBrains Mono" opacity="0.4">3× MACHINES · MANUAL QC · PAPER LOG</text>
      </svg>
    ),
    agriculture: (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-24 opacity-60">
        {/* Field zones */}
        {[
          { x: 10, y: 40, w: 80, h: 50, label: "ZONE A" },
          { x: 100, y: 40, w: 90, h: 50, label: "ZONE B" },
          { x: 10, y: 100, w: 80, h: 30, label: "ZONE C" },
          { x: 100, y: 100, w: 90, h: 30, label: "ZONE D" },
        ].map((z, i) => (
          <g key={i}>
            <rect x={z.x} y={z.y} width={z.w} height={z.h} stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.04)" strokeDasharray="3 1" />
            <text x={z.x + 4} y={z.y + 12} fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" opacity="0.6">{z.label}</text>
          </g>
        ))}
        {/* Pump indicator */}
        <circle cx="55" cy="20" r="12" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="48" y="24" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono">PUMP</text>
        {/* Water flow lines */}
        <line x1="55" y1="32" x2="55" y2="40" stroke="#7E22CE" strokeWidth="0.5" strokeDasharray="2 1" opacity="0.4" />
        <text x="10" y="18" fill="#94A3B8" fontSize="6" fontFamily="JetBrains Mono" opacity="0.4">MOTOR: 3-PHASE · MANUAL CONTROL</text>
      </svg>
    ),
    energy: (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-24 opacity-60">
        {/* Voltage waveform */}
        <polyline
          points="10,70 25,40 40,70 55,100 70,70 85,40 100,70 115,100 130,70 145,40 160,70 175,100 190,70"
          stroke="#7E22CE"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        {/* Danger zone */}
        <rect x="90" y="30" width="60" height="80" fill="rgba(239,68,68,0.04)" stroke="rgba(239,68,68,0.2)" strokeWidth="0.5" />
        <text x="93" y="25" fill="rgba(239,68,68,0.6)" fontSize="6" fontFamily="JetBrains Mono">FAULT ZONE</text>
        {/* Grid lines */}
        <line x1="10" y1="70" x2="190" y2="70" stroke="#7E22CE" strokeWidth="0.3" opacity="0.2" />
        <line x1="10" y1="40" x2="190" y2="40" stroke="#7E22CE" strokeWidth="0.3" opacity="0.15" strokeDasharray="3 2" />
        <line x1="10" y1="100" x2="190" y2="100" stroke="#7E22CE" strokeWidth="0.3" opacity="0.15" strokeDasharray="3 2" />
        {/* Labels */}
        <text x="10" y="18" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" opacity="0.5">GRID VOLTAGE — 3-PHASE MONITOR</text>
        <text x="10" y="128" fill="#94A3B8" fontSize="6" fontFamily="JetBrains Mono" opacity="0.4">230V NOMINAL · ±15% FLUCTUATION</text>
      </svg>
    ),
    textiles: (
      <svg viewBox="0 0 200 140" fill="none" className="w-full h-24 opacity-60">
        {/* Loom pattern representation */}
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <rect x={10 + i * 22} y="40" width="16" height="60" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.03)" />
            {/* Thread lines */}
            {Array.from({ length: 5 }, (_, j) => (
              <line
                key={j}
                x1={10 + i * 22}
                y1={48 + j * 12}
                x2={26 + i * 22}
                y2={48 + j * 12}
                stroke="#7E22CE"
                strokeWidth="0.5"
                opacity="0.3"
              />
            ))}
          </g>
        ))}
        {/* Status indicators */}
        <circle cx="18" cy="30" r="4" fill="rgba(126, 34, 206,0.6)" />
        <circle cx="40" cy="30" r="4" fill="rgba(239,68,68,0.6)" />
        <circle cx="62" cy="30" r="4" fill="rgba(126, 34, 206,0.6)" />
        <text x="10" y="18" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" opacity="0.5">LOOM ARRAY — TEXTILE UNIT</text>
        <text x="75" y="28" fill="#94A3B8" fontSize="6" fontFamily="JetBrains Mono" opacity="0.4">FAULT: LOOM-02</text>
        <text x="10" y="128" fill="#94A3B8" fontSize="6" fontFamily="JetBrains Mono" opacity="0.4">MANUAL QC · NO PRODUCTION TELEMETRY</text>
      </svg>
    ),
  };

  return diagrams[id] ?? null;
}

export function IndustrySection() {
  return (
    <section
      id="industries"
      className="section-base bg-[var(--color-abyss)]"
      aria-label="Industries we serve"
    >
      <BlueprintGrid opacity={0.4} size="coarse" />

      <div className="container-site relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="font-mono text-[10px] tracking-[3px] text-[var(--color-gray-3)]">
            CHAPTER 02
          </span>

          <span className="w-14 h-px bg-[var(--color-border)]" />

          <span className="font-mono text-sm font-semibold tracking-[4px] uppercase text-[var(--color-amber)]">
            How Industry Really Operates
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="headline-lg text-[var(--color-white)]"
        >
          
          REAL INDUSTRY.
          <br />
          <span className="text-[var(--color-gray-2)]">REAL CONSTRAINTS.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[var(--color-gray-2)] text-lg max-w-[540px] mb-16 leading-relaxed"
        >
          <br></br>
          ❝Manufacturing floors, farms, power grids, and textile units all operate
          under constraints that generic software ignores. We don't.❞
          
          
        </motion.p>
        <br />
        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: i * 0.1,
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col relative bg-gradient-to-b from-[var(--color-surface)] to-[var(--color-deep)] border border-[var(--color-border)] rounded-2xl p-6 overflow-hidden hover:border-[var(--color-amber-border)] hover:shadow-2xl hover:shadow-[var(--color-amber-dim)] hover:-translate-y-2 transition-all duration-500"
            >
              {/* Blueprint corner markers on hover */}
              <div className="absolute top-3 left-3 w-3 h-3 border-l border-t border-[var(--color-amber-border)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="absolute top-3 right-3 w-3 h-3 border-r border-t border-[var(--color-amber-border)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 left-3 w-3 h-3 border-l border-b border-[var(--color-amber-border)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-3 right-3 w-3 h-3 border-r border-b border-[var(--color-amber-border)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Industry code */}
              <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[3px] mb-4 opacity-60">
                [{industry.code}]
              </div>

              {/* SVG Diagram */}
              <div className="mb-6">
                <IndustryDiagram id={industry.id} />
              </div>

              {/* Industry name */}
              <h3 className="font-condensed font-bold text-2xl text-[var(--color-white)] mb-2 tracking-wide">
                {industry.label}
              </h3>

              {/* Description */}
              <p className="text-sm text-[var(--color-gray-2)] leading-relaxed mb-4 flex-grow">
                {industry.description}
              </p>

              {/* Bottleneck */}
              <div className="border-t border-[var(--color-border)] pt-4 mt-auto shrink-0">
                <div className="font-mono text-[9px] text-[rgba(239,68,68,0.6)] tracking-[1.5px] uppercase mb-1">
                  Typical Bottleneck
                </div>
                <p className="text-xs text-[var(--color-gray-3)] leading-relaxed">
                  {industry.bottleneck}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom annotation */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex items-center gap-6 mt-12 pt-8 border-t border-[var(--color-border)]"
        >
          <span className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px]">
            INDUSTRIES SERVED
          </span>
          <div className="h-px flex-1 bg-[var(--color-border)]" />
          <span className="font-mono text-[10px] text-[var(--color-amber)] tracking-[1.5px]">
            MANUFACTURING · AGRICULTURE · ENERGY · TEXTILES . HEALTHCARE
          </span>
        </motion.div>
      </div>
    </section>
  );
}
