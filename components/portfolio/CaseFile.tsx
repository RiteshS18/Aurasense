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
      <svg viewBox="0 0 320 220" fill="none" className="w-full">
        {/* Field zones */}
        {[
          { x: 10, y: 80, label: "ZONE A\nCOCONUT" },
          { x: 90, y: 80, label: "ZONE B\nBANANA" },
          { x: 170, y: 80, label: "ZONE C\nGUAVA" },
          { x: 250, y: 80, label: "ZONE D\nLEAFY" },
        ].map((zone, i) => (
          <g key={i}>
            <rect x={zone.x} y={zone.y} width="60" height="60" stroke="#5B3FA6" strokeWidth="1" fill="white" rx="4" />
            <text x={zone.x + 30} y={zone.y + 22} fill="#5B3FA6" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="600">ZONE {String.fromCharCode(65 + i)}</text>
            <line x1={zone.x + 30} y1={zone.y} x2={zone.x + 30} y2={45} stroke="#F0C48A" strokeWidth="1.5" strokeDasharray="3 2" />
            {/* Relay indicator */}
            <circle cx={zone.x + 50} cy={zone.y + 12} r="5" stroke="#9A5A1A" strokeWidth="1" fill={i === 0 ? "rgba(154, 90, 26, 0.3)" : "white"} />
          </g>
        ))}
        {/* ESP32 Controller */}
        <rect x="125" y="10" width="70" height="35" rx="4" stroke="#5B3FA6" strokeWidth="1.5" fill="rgba(91, 63, 166, 0.08)" />
        <text x="160" y="25" fill="#5B3FA6" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="700">ESP32</text>
        <text x="160" y="37" fill="#5B3FA6" fontSize="6.5" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="500">CONTROLLER</text>
        {/* 3-Phase monitor */}
        <rect x="10" y="10" width="100" height="28" stroke="#D9CFEE" strokeWidth="1" fill="white" rx="4" />
        <text x="60" y="21" fill="#241A3D" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="600">3-PHASE MONITOR</text>
        <text x="60" y="32" fill="#5E5577" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle">ZMPT101B × 3</text>
        {/* Cloud / Telegram */}
        <rect x="210" y="10" width="100" height="28" stroke="#D9CFEE" strokeWidth="1" fill="white" rx="4" />
        <text x="260" y="21" fill="#241A3D" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="600">TELEGRAM BOT</text>
        <text x="260" y="32" fill="#5E5577" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle">REMOTE CONTROL</text>
        {/* PCB Traces */}
        <line x1="195" y1="24" x2="210" y2="24" stroke="#F0C48A" strokeWidth="1.5" />
        <line x1="110" y1="24" x2="125" y2="24" stroke="#F0C48A" strokeWidth="1.5" />
        {/* Section label */}
        <text x="160" y="210" fill="#5E5577" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.8">SYSTEM ARCHITECTURE — SMART IRRIGATION</text>
      </svg>
    ),
    "rf-bug-detector": (
      <svg viewBox="0 0 320 220" fill="none" className="w-full">
        {/* Frequency sweep visualization */}
        <text x="10" y="18" fill="#5B3FA6" fontSize="8" fontFamily="JetBrains Mono" fontWeight="600">RF SPECTRUM SWEEP — 0 TO 6 GHz</text>
        {/* Spectrum display */}
        <rect x="10" y="25" width="300" height="80" stroke="#D9CFEE" strokeWidth="1" fill="white" rx="4" />
        {/* Frequency peaks */}
        {[
          { x: 30, h: 20 }, { x: 50, h: 35 }, { x: 80, h: 15 }, { x: 100, h: 60 },
          { x: 120, h: 25 }, { x: 150, h: 15 }, { x: 170, h: 40 }, { x: 190, h: 20 },
          { x: 220, h: 72 }, { x: 250, h: 30 }, { x: 270, h: 18 }, { x: 290, h: 12 },
        ].map((peak, i) => (
          <rect
            key={i}
            x={peak.x}
            y={105 - peak.h}
            width="8"
            height={peak.h}
            rx="1"
            fill={peak.h > 60 ? "#9A5A1A" : "#5B3FA6"}
            opacity={peak.h > 60 ? 1 : 0.65}
          />
        ))}
        {/* Detection marker (Highlight #9A5A1A) */}
        <line x1="224" y1="25" x2="224" y2="105" stroke="#9A5A1A" strokeWidth="1.5" strokeDasharray="3 1" />
        <rect x="230" y="30" width="46" height="16" fill="rgba(154, 90, 26, 0.12)" stroke="#9A5A1A" strokeWidth="1" rx="3" />
        <text x="253" y="41" fill="#9A5A1A" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="700">TARGET</text>
        {/* Signal chain */}
        <text x="10" y="130" fill="#5E5577" fontSize="8" fontFamily="JetBrains Mono" fontWeight="600">SIGNAL CHAIN:</text>
        {["ADF4351\nSYNTH", "CUSTOM\nBPF", "LNA\nAMP", "ADC\nSAMPLE", "EDGE\nCLASSIFY"].map((block, i) => (
          <g key={i}>
            <rect x={10 + i * 62} y={138} width="54" height="38" stroke="#5B3FA6" strokeWidth="1" fill="white" rx="4" />
            {block.split("\n").map((line, li) => (
              <text key={li} x={37 + i * 62} y={153 + li * 12} fill="#5B3FA6" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="600">{line}</text>
            ))}
            {/* PCB trace connections */}
            {i < 4 && <line x1={64 + i * 62} y1={157} x2={72 + i * 62} y2={157} stroke="#F0C48A" strokeWidth="2" />}
          </g>
        ))}
        <text x="160" y="210" fill="#5E5577" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.8">RF DETECTION ARCHITECTURE — POC REV.01</text>
      </svg>
    ),
    "voltage-stability-monitor": (
      <svg viewBox="0 0 320 220" fill="none" className="w-full">
        {/* Voltage time series */}
        <text x="10" y="18" fill="#5B3FA6" fontSize="8" fontFamily="JetBrains Mono" fontWeight="600">VOLTAGE PREDICTION — LSTM MODEL</text>
        {/* Axes */}
        <line x1="30" y1="28" x2="30" y2="108" stroke="#D9CFEE" strokeWidth="1" />
        <line x1="30" y1="108" x2="310" y2="108" stroke="#D9CFEE" strokeWidth="1" />
        {/* Actual voltage */}
        <polyline
          points="30,68 60,58 90,72 120,85 150,90 180,75 210,65 240,70 270,85 300,88"
          stroke="#5B3FA6"
          strokeWidth="2"
          fill="none"
        />
        {/* LSTM prediction (Trace color #F0C48A) */}
        <polyline
          points="30,70 60,60 90,74 120,82 150,87 180,72 210,63 240,68 270,82 300,84"
          stroke="#F0C48A"
          strokeWidth="2"
          fill="none"
          strokeDasharray="4 2"
        />
        {/* Fault zone prediction */}
        <rect x="200" y="28" width="55" height="80" fill="rgba(154, 90, 26, 0.08)" stroke="#9A5A1A" strokeWidth="1" rx="3" strokeDasharray="2 2" />
        <text x="227" y="48" fill="#9A5A1A" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="700">FAULT</text>
        <text x="227" y="58" fill="#9A5A1A" fontSize="6.5" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="600">PREDICTED</text>
        {/* Legend */}
        <line x1="35" y1="125" x2="65" y2="125" stroke="#5B3FA6" strokeWidth="2" />
        <text x="72" y="129" fill="#5B3FA6" fontSize="7" fontFamily="JetBrains Mono" fontWeight="600">ACTUAL</text>
        <line x1="130" y1="125" x2="160" y2="125" stroke="#F0C48A" strokeWidth="2" strokeDasharray="4 2" />
        <text x="168" y="129" fill="#9A5A1A" fontSize="7" fontFamily="JetBrains Mono" fontWeight="600">LSTM PREDICTION</text>
        {/* System stack */}
        {["ESP32\nSAMPLING", "ZMPT101B\nSENSOR", "TFLITE\nINFERENCE", "RELAY\nPROTECT", "MQTT\nCLOUD"].map((block, i) => (
          <g key={i}>
            <rect x={10 + i * 62} y={142} width="54" height="38" stroke="#5B3FA6" strokeWidth="1" fill="white" rx="4" />
            {block.split("\n").map((line, li) => (
              <text key={li} x={37 + i * 62} y={156 + li * 12} fill="#5B3FA6" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" fontWeight="600">{line}</text>
            ))}
            {i < 4 && <line x1={64 + i * 62} y1={161} x2={72 + i * 62} y2={161} stroke="#F0C48A" strokeWidth="2" />}
          </g>
        ))}
        <text x="160" y="210" fill="#5E5577" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.8">PREDICTIVE MONITOR — ESP32 + LSTM</text>
      </svg>
    ),
  };

  return diagrams[id] ?? null;
}

const statusColors = {
  deployed: { bg: "bg-[#9A5A1A]/10", text: "text-[#9A5A1A]", border: "border-[#9A5A1A]/30", label: "DEPLOYED" },
  poc: { bg: "bg-[rgba(91,63,166,0.08)]", text: "text-[var(--color-amber)]", border: "border-[rgba(91,63,166,0.25)]", label: "PROOF OF CONCEPT" },
  concept: { bg: "bg-[#9A5A1A]/10", text: "text-[#9A5A1A]", border: "border-[#9A5A1A]/30", label: "CONCEPT" },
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
      className="relative border border-[var(--color-border)] bg-white rounded-2xl overflow-hidden shadow-sm hover:border-[var(--color-amber)] hover:shadow-xl transition-all duration-500"
      aria-label={`Case study: ${study.title}`}
    >
      {/* Blueprint corners */}
      <div className="absolute top-4 left-4 w-5 h-5 border-l border-t border-[var(--color-border)] pointer-events-none" aria-hidden="true" />
      <div className="absolute top-4 right-4 w-5 h-5 border-r border-t border-[var(--color-border)] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-4 left-4 w-5 h-5 border-l border-b border-[var(--color-border)] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-4 right-4 w-5 h-5 border-r border-b border-[var(--color-border)] pointer-events-none" aria-hidden="true" />

      {/* Case file header bar */}
      <div className="border-b border-[var(--color-border)] px-8 py-4 flex items-center justify-between bg-[var(--color-void)]">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[10px] text-[var(--color-highlight)] font-semibold tracking-[2px]">
            CASE FILE {String(index + 1).padStart(2, "0")} / 03
          </span>
          <span className="w-px h-4 bg-[var(--color-border)]" />
          <span className="font-mono text-[10px] text-[var(--color-gray-2)] font-medium tracking-[1.5px]">
            {study.industry.toUpperCase()} · {study.location.toUpperCase()}
          </span>
        </div>
        <span
          className={`font-mono text-[10px] font-semibold tracking-[2px] px-3.5 py-1 border rounded-full ${status.bg} ${status.text} ${status.border}`}
        >
          {status.label}
        </span>
      </div>

      {/* Body */}
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0`}>
        {/* Left: Content */}
        <div className={`flex flex-col justify-between p-8 lg:p-14 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
          <div>
            <h3 className="font-condensed font-black text-3xl lg:text-4xl text-[var(--color-text)] mb-5 leading-tight tracking-wide">
              {study.title}
            </h3>
            <p className="text-base text-[var(--color-gray-2)] leading-relaxed mb-10">
              {study.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
              {/* Problem */}
              <div>
                <div className="font-mono text-[10px] text-[var(--color-highlight)] font-semibold tracking-[2px] uppercase mb-3 flex items-center gap-2">
                  <span className="w-4 h-px bg-[var(--color-highlight)]" />
                  Problem
                </div>
                <p className="text-sm text-[var(--color-gray-2)] leading-relaxed">
                  {study.problem}
                </p>
              </div>

              {/* Architecture */}
              <div>
                <div className="font-mono text-[10px] text-[var(--color-amber)] font-semibold tracking-[2px] uppercase mb-3 flex items-center gap-2">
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
              <div className="font-mono text-[10px] text-[var(--color-amber)] font-semibold tracking-[2px] uppercase mb-3 flex items-center gap-2">
                <span className="w-4 h-px bg-[var(--color-amber)]" />
                Technology Stack
              </div>
              <div className="flex flex-wrap gap-2" role="list">
                {study.technologies.map((tech) => (
                  <span
                    key={tech}
                    role="listitem"
                    className="font-mono text-[10px] font-medium px-3 py-1.5 bg-[rgba(91,63,166,0.05)] border border-[rgba(91,63,166,0.15)] text-[var(--color-amber)] rounded-md tracking-[0.5px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-0 border border-[var(--color-border)] rounded-xl overflow-hidden shadow-sm">
            {study.metrics.map((metric, i) => (
              <div
                key={i}
                className={`p-5 lg:p-6 bg-white ${i > 0 ? "border-l border-[var(--color-border)]" : ""}`}
              >
                <div className="font-condensed font-black text-3xl lg:text-4xl text-[var(--color-amber)] leading-none mb-2">
                  <AnimatedCounter value={metric.value} />
                </div>
                <div className="font-mono text-[9px] text-[var(--color-gray-2)] font-medium tracking-[1.5px] uppercase leading-relaxed">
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
