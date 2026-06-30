"use client";

import { motion } from "framer-motion";
import type { CaseStudy } from "@/types";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

interface CaseFileProps {
  study: CaseStudy;
  index: number;
}

function SystemArchDiagram({ id }: { id: string }) {
  const diagrams: Record<string, React.ReactNode> = {
    "smart-irrigation": (
      <svg viewBox="0 0 320 220" fill="none" className="w-full opacity-70">
        {/* Field zones */}
        {[
          { x: 10, y: 80, label: "ZONE A\nCOCONUT", color: "#7E22CE" },
          { x: 90, y: 80, label: "ZONE B\nBANANA", color: "#7E22CE" },
          { x: 170, y: 80, label: "ZONE C\nGUAVA", color: "#7E22CE" },
          { x: 250, y: 80, label: "ZONE D\nLEAFY", color: "#7E22CE" },
        ].map((zone, i) => (
          <g key={i}>
            <rect x={zone.x} y={zone.y} width="60" height="60" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
            <text x={zone.x + 30} y={zone.y + 22} fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">ZONE {String.fromCharCode(65 + i)}</text>
            <line x1={zone.x + 30} y1={zone.y} x2={zone.x + 30} y2={40} stroke="#7E22CE" strokeWidth="0.5" opacity="0.4" strokeDasharray="3 1" />
            {/* Relay indicator */}
            <circle cx={zone.x + 50} cy={zone.y + 10} r="5" stroke="#7E22CE" strokeWidth="0.75" fill={i === 0 ? "rgba(126, 34, 206,0.4)" : "rgba(126, 34, 206,0.05)"} />
          </g>
        ))}
        {/* ESP32 Controller */}
        <rect x="125" y="10" width="70" height="35" rx="2" stroke="#7E22CE" strokeWidth="1" fill="rgba(126, 34, 206,0.1)" />
        <text x="160" y="26" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle">ESP32</text>
        <text x="160" y="38" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.6">CONTROLLER</text>
        {/* 3-Phase monitor */}
        <rect x="10" y="10" width="100" height="25" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.05)" />
        <text x="60" y="20" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">3-PHASE MONITOR</text>
        <text x="60" y="30" fill="#7E22CE" fontSize="5.5" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">ZMPT101B × 3</text>
        {/* Cloud / Telegram */}
        <rect x="215" y="10" width="95" height="25" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.05)" />
        <text x="262" y="20" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">TELEGRAM BOT</text>
        <text x="262" y="30" fill="#7E22CE" fontSize="5.5" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">REMOTE CONTROL</text>
        <line x1="195" y1="22" x2="215" y2="22" stroke="#7E22CE" strokeWidth="0.5" opacity="0.5" />
        <line x1="110" y1="22" x2="125" y2="22" stroke="#7E22CE" strokeWidth="0.5" opacity="0.5" />
        {/* Section label */}
        <text x="160" y="210" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.4">SYSTEM ARCHITECTURE — SMART IRRIGATION</text>
      </svg>
    ),
    "rf-bug-detector": (
      <svg viewBox="0 0 320 220" fill="none" className="w-full opacity-70">
        {/* Frequency sweep visualization */}
        <text x="10" y="18" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" opacity="0.5">RF SPECTRUM SWEEP — 0 TO 6 GHz</text>
        {/* Spectrum display */}
        <rect x="10" y="25" width="300" height="80" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.02)" />
        {/* Frequency peaks */}
        {[
          { x: 30, h: 20 }, { x: 50, h: 35 }, { x: 80, h: 15 }, { x: 100, h: 60 },
          { x: 120, h: 25 }, { x: 150, h: 15 }, { x: 170, h: 40 }, { x: 190, h: 20 },
          { x: 220, h: 75 }, { x: 250, h: 30 }, { x: 270, h: 18 }, { x: 290, h: 12 },
        ].map((peak, i) => (
          <rect
            key={i}
            x={peak.x}
            y={100 - peak.h}
            width="8"
            height={peak.h}
            fill={peak.h > 60 ? "rgba(239,68,68,0.5)" : "rgba(126, 34, 206,0.3)"}
            stroke={peak.h > 60 ? "rgba(239,68,68,0.8)" : "#7E22CE"}
            strokeWidth="0.5"
          />
        ))}
        {/* Detection marker */}
        <line x1="224" y1="25" x2="224" y2="108" stroke="rgba(239,68,68,0.5)" strokeWidth="1" strokeDasharray="3 1" />
        <text x="228" y="38" fill="rgba(239,68,68,0.8)" fontSize="6" fontFamily="JetBrains Mono">TARGET</text>
        {/* Signal chain */}
        <text x="10" y="130" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" opacity="0.5">SIGNAL CHAIN:</text>
        {["ADF4351\nSYNTH", "CUSTOM\nBPF", "LNA\nAMP", "ADC\nSAMPLE", "EDGE\nCLASSIFY"].map((block, i) => (
          <g key={i}>
            <rect x={10 + i * 62} y={138} width="54" height="38" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.05)" />
            {block.split("\n").map((line, li) => (
              <text key={li} x={37 + i * 62} y={152 + li * 12} fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">{line}</text>
            ))}
            {i < 4 && <line x1={64 + i * 62} y1={157} x2={72 + i * 62} y2={157} stroke="#7E22CE" strokeWidth="0.75" opacity="0.5" />}
          </g>
        ))}
        <text x="160" y="210" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.4">RF DETECTION ARCHITECTURE — POC REV.01</text>
      </svg>
    ),
    "voltage-stability-monitor": (
      <svg viewBox="0 0 320 220" fill="none" className="w-full opacity-70">
        {/* Voltage time series */}
        <text x="10" y="18" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" opacity="0.5">VOLTAGE PREDICTION — LSTM MODEL</text>
        {/* Axes */}
        <line x1="30" y1="28" x2="30" y2="108" stroke="#7E22CE" strokeWidth="0.5" opacity="0.4" />
        <line x1="30" y1="108" x2="310" y2="108" stroke="#7E22CE" strokeWidth="0.5" opacity="0.4" />
        {/* Actual voltage */}
        <polyline
          points="30,68 60,58 90,72 120,85 150,90 180,75 210,65 240,70 270,85 300,88"
          stroke="#7E22CE"
          strokeWidth="1"
          fill="none"
          opacity="0.6"
        />
        {/* LSTM prediction */}
        <polyline
          points="30,70 60,60 90,74 120,82 150,87 180,72 210,63 240,68 270,82 300,84"
          stroke="rgba(99,102,241,0.8)"
          strokeWidth="1"
          fill="none"
          strokeDasharray="4 2"
        />
        {/* Fault zone prediction */}
        <rect x="200" y="28" width="50" height="80" fill="rgba(239,68,68,0.04)" stroke="rgba(239,68,68,0.2)" strokeWidth="0.5" />
        <text x="225" y="48" fill="rgba(239,68,68,0.6)" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle">FAULT</text>
        <text x="225" y="58" fill="rgba(239,68,68,0.6)" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle">PREDICTED</text>
        {/* Legend */}
        <line x1="35" y1="125" x2="65" y2="125" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
        <text x="70" y="129" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" opacity="0.6">ACTUAL</text>
        <line x1="130" y1="125" x2="160" y2="125" stroke="rgba(99,102,241,0.8)" strokeWidth="1" strokeDasharray="4 2" />
        <text x="165" y="129" fill="rgba(99,102,241,0.8)" fontSize="6" fontFamily="JetBrains Mono" opacity="0.8">LSTM PREDICTION</text>
        {/* System stack */}
        {["ESP32\nSAMPLING", "ZMPT101B\nSENSOR", "TFLITE\nINFERENCE", "RELAY\nPROTECT", "MQTT\nCLOUD"].map((block, i) => (
          <g key={i}>
            <rect x={10 + i * 62} y={140} width="54" height="38" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.04)" />
            {block.split("\n").map((line, li) => (
              <text key={li} x={37 + i * 62} y={154 + li * 12} fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">{line}</text>
            ))}
            {i < 4 && <line x1={64 + i * 62} y1={159} x2={72 + i * 62} y2={159} stroke="#7E22CE" strokeWidth="0.75" opacity="0.4" />}
          </g>
        ))}
        <text x="160" y="210" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.4">PREDICTIVE MONITOR — ESP32 + LSTM</text>
      </svg>
    ),
  };

  return diagrams[id] ?? null;
}

const statusColors = {
  deployed: { bg: "bg-green-500/10", text: "text-green-400", border: "border-green-500/20", label: "DEPLOYED" },
  poc: { bg: "bg-blue-500/10", text: "text-blue-400", border: "border-blue-500/20", label: "PROOF OF CONCEPT" },
  concept: { bg: "bg-purple-500/10", text: "text-purple-400", border: "border-purple-500/20", label: "CONCEPT" },
};

export function CaseFile({ study, index }: CaseFileProps) {
  const status = statusColors[study.status];
  const isEven = index % 2 === 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative border border-[var(--color-border)] bg-[var(--color-deep)] overflow-hidden hover:border-[var(--color-amber-border)] transition-colors duration-500"
      aria-label={`Case study: ${study.title}`}
    >
      {/* Blueprint corners */}
      <div className="absolute top-4 left-4 w-5 h-5 border-l border-t border-[var(--color-amber-border)] pointer-events-none" aria-hidden="true" />
      <div className="absolute top-4 right-4 w-5 h-5 border-r border-t border-[var(--color-amber-border)] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-4 left-4 w-5 h-5 border-l border-b border-[var(--color-amber-border)] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-4 right-4 w-5 h-5 border-r border-b border-[var(--color-amber-border)] pointer-events-none" aria-hidden="true" />

      {/* Case file header bar */}
      <div className="border-b border-[var(--color-border)] px-8 py-4 flex items-center justify-between bg-[var(--color-void)] bg-opacity-50">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px]">
            CASE FILE {String(index + 1).padStart(2, "0")} / 03
          </span>
          <span className="w-px h-4 bg-[var(--color-border)]" />
          <span className="font-mono text-[10px] text-[var(--color-gray-2)] tracking-[1.5px]">
            {study.industry.toUpperCase()} · {study.location.toUpperCase()}
          </span>
        </div>
        <span
          className={`font-mono text-[9px] tracking-[2px] px-3 py-1 border rounded-full ${status.bg} ${status.text} ${status.border}`}
        >
          {status.label}
        </span>
      </div>

      {/* Body */}
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0`}>
        {/* Left: Content */}
        <div className={`flex flex-col justify-between p-8 lg:p-14 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          <div>
            <h3 className="font-condensed font-black text-3xl lg:text-4xl text-[var(--color-white)] mb-5 leading-tight tracking-wide">
              {study.title}
            </h3>
            <p className="text-base text-[var(--color-gray-2)] leading-relaxed mb-10">
              {study.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              {/* Problem */}
              <div>
                <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] uppercase mb-3 flex items-center gap-2">
                  <span className="w-4 h-px bg-[var(--color-amber)]" />
                  Problem
                </div>
                <p className="text-sm text-[var(--color-gray-2)] leading-relaxed">
                  {study.problem}
                </p>
              </div>

              {/* Architecture */}
              <div>
                <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] uppercase mb-3 flex items-center gap-2">
                  <span className="w-4 h-px bg-[var(--color-amber)]" />
                  Architecture
                </div>
                <p className="text-sm text-[var(--color-gray-2)] leading-relaxed">
                  {study.architecture}
                </p>
              </div>
            </div>

            {/* Tech stack */}
            <div className="mb-12">
              <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] uppercase mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-[var(--color-amber)]" />
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-2" role="list">
                {study.technologies.map((tech) => (
                  <span
                    key={tech}
                    role="listitem"
                    className="font-mono text-[10px] px-3 py-1.5 bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-gray-2)] rounded-sm tracking-[0.5px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-0 border border-[var(--color-border)] rounded-sm overflow-hidden">
            {study.metrics.map((metric, i) => (
              <div
                key={i}
                className={`p-5 lg:p-6 bg-[var(--color-surface)] ${i > 0 ? "border-l border-[var(--color-border)]" : ""}`}
              >
                <div className="font-condensed font-black text-3xl lg:text-4xl text-[var(--color-amber)] leading-none mb-2">
                  <AnimatedCounter value={metric.value} />
                </div>
                <div className="font-mono text-[9px] text-[var(--color-gray-3)] tracking-[1.5px] uppercase leading-relaxed">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: System diagram */}
        <div
          className={`relative p-8 lg:p-14 bg-[var(--color-void)] flex flex-col justify-center border-t border-[var(--color-border)] lg:border-t-0 ${
            isEven
              ? "lg:order-2 lg:border-l border-[var(--color-border)]"
              : "lg:order-1 lg:border-r border-[var(--color-border)]"
          }`}
        >
          <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] mb-6 opacity-60">
            SYSTEM ARCHITECTURE DIAGRAM
          </div>
          <SystemArchDiagram id={study.id} />
          <div className="mt-6 pt-6 border-t border-[var(--color-border)]">
            <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1.5px] opacity-50">
              DWG NO: AS-{String(index + 1).padStart(4, "0")} | SCALE: NTS | AURASENSE TECHNOLOGIES
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
