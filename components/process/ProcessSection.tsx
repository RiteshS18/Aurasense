"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { processSteps } from "@/content/site-content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";

function StepDiagram({ stepNumber }: { stepNumber: string }) {
  const diagrams: Record<string, React.ReactNode> = {
    "01": (
      <svg viewBox="0 0 280 200" fill="none" className="w-full max-w-[280px]">
        {/* Site/building */}
        <rect x="80" y="60" width="120" height="90" stroke="#7E22CE" strokeWidth="1" fill="rgba(126, 34, 206,0.04)" />
        <rect x="100" y="80" width="30" height="40" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <rect x="150" y="80" width="30" height="40" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        {/* Team/people indicators */}
        <circle cx="115" cy="125" r="4" stroke="#7E22CE" strokeWidth="1" />
        <circle cx="165" cy="125" r="4" stroke="#7E22CE" strokeWidth="1" />
        {/* Measurement lines */}
        <line x1="60" y1="60" x2="60" y2="150" stroke="#7E22CE" strokeWidth="0.5" opacity="0.4" />
        <line x1="55" y1="60" x2="65" y2="60" stroke="#7E22CE" strokeWidth="0.5" opacity="0.4" />
        <line x1="55" y1="150" x2="65" y2="150" stroke="#7E22CE" strokeWidth="0.5" opacity="0.4" />
        <text x="30" y="110" fill="#7E22CE" fontSize="8" fontFamily="JetBrains Mono" opacity="0.6" transform="rotate(-90 45 110)">FACILITY</text>
        {/* Problem statement box */}
        <rect x="95" y="168" width="90" height="20" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.05)" rx="2" />
        <text x="140" y="182" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.8">PROBLEM STATEMENT</text>
        {/* Label */}
        <text x="140" y="25" fill="#7E22CE" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">SITE ASSESSMENT DIAGRAM</text>
        <text x="140" y="38" fill="#94A3B8" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.4">DISCOVERY PHASE — STEP 01</text>
      </svg>
    ),
    "02": (
      <svg viewBox="0 0 280 200" fill="none" className="w-full max-w-[280px]">
        {/* System architecture boxes */}
        <rect x="10" y="20" width="60" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="40" y="40" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">SENSORS</text>
        <rect x="110" y="20" width="60" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="140" y="40" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">CONTROL</text>
        <rect x="210" y="20" width="60" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="240" y="40" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">CLOUD</text>
        {/* Connectors */}
        <line x1="70" y1="35" x2="110" y2="35" stroke="#7E22CE" strokeWidth="0.75" markerEnd="url(#arrow)" opacity="0.6" />
        <line x1="170" y1="35" x2="210" y2="35" stroke="#7E22CE" strokeWidth="0.75" opacity="0.6" />
        {/* Technology selection matrix */}
        <rect x="10" y="80" width="260" height="90" stroke="#7E22CE" strokeWidth="0.5" fill="none" opacity="0.3" />
        {["ESP32", "MQTT", "ZMPT101B", "TFLite", "React", "Node.js"].map((tech, i) => (
          <g key={tech}>
            <rect x={10 + (i % 3) * 88} y={85 + Math.floor(i / 3) * 40} width="82" height="32" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.04)" />
            <text x={51 + (i % 3) * 88} y={104 + Math.floor(i / 3) * 40} fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">{tech}</text>
          </g>
        ))}
        <text x="140" y="15" fill="#7E22CE" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">SYSTEM ARCHITECTURE — REV.01</text>
      </svg>
    ),
    "03": (
      <svg viewBox="0 0 280 200" fill="none" className="w-full max-w-[280px]">
        {/* Prototype board outline */}
        <rect x="20" y="30" width="240" height="140" rx="4" stroke="#7E22CE" strokeWidth="1" fill="rgba(126, 34, 206,0.04)" />
        {/* Components */}
        <rect x="30" y="50" width="40" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.08)" />
        <text x="50" y="70" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">MCU</text>
        <rect x="90" y="50" width="30" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="105" y="70" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">SEN</text>
        <rect x="140" y="50" width="40" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="160" y="70" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">RELAY</text>
        <rect x="200" y="50" width="50" height="30" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.06)" />
        <text x="225" y="70" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">POWER</text>
        {/* Circuit traces */}
        <line x1="70" y1="65" x2="90" y2="65" stroke="#7E22CE" strokeWidth="0.75" opacity="0.5" />
        <line x1="120" y1="65" x2="140" y2="65" stroke="#7E22CE" strokeWidth="0.75" opacity="0.5" />
        <line x1="180" y1="65" x2="200" y2="65" stroke="#7E22CE" strokeWidth="0.75" opacity="0.5" />
        {/* Status: WORKING */}
        <rect x="90" y="145" width="100" height="16" stroke="#7E22CE" strokeWidth="0.75" rx="2" />
        <text x="140" y="157" fill="#7E22CE" fontSize="8" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.9">STATUS: WORKING</text>
        <text x="140" y="20" fill="#7E22CE" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">PROTOTYPE — DEV BOARD</text>
      </svg>
    ),
    "04": (
      <svg viewBox="0 0 280 200" fill="none" className="w-full max-w-[280px]">
        {/* PCB layout */}
        <rect x="20" y="20" width="240" height="160" rx="6" stroke="#7E22CE" strokeWidth="1.5" fill="rgba(126, 34, 206,0.03)" />
        {/* Mounting holes */}
        {[[30,30],[270,30],[30,170],[270,170]].map(([cx,cy],i) => (
          <circle key={i} cx={cx} cy={cy} r="5" stroke="#7E22CE" strokeWidth="0.75" fill="none" opacity="0.5" />
        ))}
        {/* Component zones */}
        <rect x="35" y="45" width="80" height="60" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.06)" />
        <text x="75" y="79" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.6">CONTROL MCU</text>
        <rect x="130" y="45" width="60" height="60" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.04)" />
        <text x="160" y="79" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.6">COMM</text>
        <rect x="205" y="45" width="45" height="60" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.04)" />
        <text x="227" y="79" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.6">PWR</text>
        {/* Traces */}
        <polyline points="115,75 130,75" stroke="#7E22CE" strokeWidth="1" opacity="0.4" />
        <polyline points="190,75 205,75" stroke="#7E22CE" strokeWidth="1" opacity="0.4" />
        {/* Bottom row */}
        <rect x="35" y="120" width="215" height="40" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.03)" />
        <text x="142" y="144" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">I/O TERMINAL BLOCK — 16 CHANNELS</text>
        <text x="140" y="12" fill="#7E22CE" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">PRODUCTION PCB — FINAL REV</text>
      </svg>
    ),
    "05": (
      <svg viewBox="0 0 280 200" fill="none" className="w-full max-w-[280px]">
        {/* Installation site */}
        <rect x="20" y="40" width="240" height="130" stroke="#7E22CE" strokeWidth="0.5" fill="rgba(126, 34, 206,0.03)" opacity="0.4" />
        {/* Control panel */}
        <rect x="40" y="60" width="70" height="90" rx="2" stroke="#7E22CE" strokeWidth="1" fill="rgba(126, 34, 206,0.06)" />
        <text x="75" y="80" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">CONTROL</text>
        <text x="75" y="91" fill="#7E22CE" fontSize="7" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.7">PANEL</text>
        {/* Status lights */}
        <circle cx="75" cy="105" r="6" fill="rgba(34,197,94,0.7)" />
        <circle cx="75" cy="120" r="6" fill="rgba(126, 34, 206,0.7)" />
        <circle cx="75" cy="135" r="6" fill="rgba(126, 34, 206,0.2)" stroke="#7E22CE" strokeWidth="0.5" />
        {/* Wiring */}
        <line x1="110" y1="105" x2="170" y2="105" stroke="#7E22CE" strokeWidth="1" opacity="0.4" strokeDasharray="4 2" />
        <line x1="110" y1="120" x2="170" y2="120" stroke="#7E22CE" strokeWidth="1" opacity="0.4" strokeDasharray="4 2" />
        {/* Field equipment */}
        <rect x="170" y="85" width="70" height="60" stroke="#7E22CE" strokeWidth="0.75" fill="rgba(126, 34, 206,0.04)" />
        <text x="205" y="119" fill="#7E22CE" fontSize="6" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.6">FIELD UNIT</text>
        {/* Checkmark — system live */}
        <path d="M 120 20 L 130 30 L 150 10" stroke="#7E22CE" strokeWidth="2" strokeLinecap="round" fill="none" />
        <circle cx="135" cy="20" r="14" stroke="#7E22CE" strokeWidth="0.75" fill="none" />
        <text x="140" y="8" fill="#7E22CE" fontSize="9" fontFamily="JetBrains Mono" textAnchor="middle" opacity="0.5">SYSTEM: LIVE</text>
      </svg>
    ),
  };

  return diagrams[stepNumber] ?? null;
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Auto-advance stages
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % processSteps.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(
              (entry.target as HTMLElement).dataset.stepIndex ?? "0",
              10
            );
            setActiveStep(index);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );

    const steps = sectionRef.current?.querySelectorAll("[data-step-index]");
    steps?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section-base bg-[var(--color-abyss)] relative"
      aria-label="Our Engineering Process"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <BlueprintGrid opacity={0.5} size="coarse" withCorners withCoords />

      <div className="container-site relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="font-mono text-[10px] tracking-[3px] text-[var(--color-gray-3)]">
            CHAPTER 04
          </span>

          <span className="w-14 h-px bg-[var(--color-border)]" />

          <span className="font-mono text-sm font-semibold tracking-[4px] uppercase text-[var(--color-amber)]">
            Building Reliable Systems
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="headline-lg text-[var(--color-white)]"
        >
          HOW WE
          <br />
          DELIVER
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[var(--color-gray-2)] text-lg max-w-[540px] mb-16 leading-relaxed"
        >
          <br></br>
          A structured five-stage pipeline — from understanding your problem to a
          live, installed solution at your facility.
          <br></br>
          <br></br>
        </motion.p>

        {/* Process pipeline — desktop horizontal progress */}
        <div className="hidden lg:flex items-center mb-16 relative">
          <div className="absolute left-0 right-0 h-px bg-[var(--color-border)] top-6" />
          <div
            className="absolute left-0 h-px bg-[var(--color-amber)] top-6 transition-all duration-700"
            style={{ width: `${(activeStep / (processSteps.length - 1)) * 100}%` }}
          />
          {processSteps.map((step, i) => (
            <button
              key={step.number}
              onClick={() => setActiveStep(i)}
              className="relative z-10 flex flex-col items-center flex-1 group"
              aria-label={`Go to step ${step.number}: ${step.label}`}
            >
              <div
                className={`w-12 h-12 rounded-full border-2 flex items-center justify-center font-condensed font-black text-lg transition-all duration-500 mb-4 ${
                  i <= activeStep
                    ? "border-[var(--color-amber)] bg-[var(--color-amber)] text-[var(--color-void)]"
                    : "border-[var(--color-border)] bg-[var(--color-deep)] text-[var(--color-gray-3)] group-hover:border-[var(--color-amber-border)]"
                }`}
              >
                {step.number}
              </div>
              <span
                className={`font-mono text-[10px] tracking-[1.5px] uppercase transition-colors duration-300 ${
                  i === activeStep
                    ? "text-[var(--color-amber)]"
                    : "text-[var(--color-gray-3)]"
                }`}
              >
                {step.label}
              </span>
            </button>
          ))}
        </div>

        {/* Step detail — desktop */}
        <div className="hidden lg:grid grid-cols-2 gap-16 mb-16 min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[3px] mb-4 opacity-60">
                STEP {processSteps[activeStep].number} OF 05
              </div>
              <h3 className="font-condensed font-black text-4xl text-[var(--color-white)] mb-4 tracking-wide">
                {processSteps[activeStep].label}
              </h3>
              <p className="text-base text-[var(--color-gray-2)] leading-relaxed mb-6">
                {processSteps[activeStep].detail}
              </p>
              <div className="mt-6 py-5 pl-6 pr-4 bg-[var(--color-deep)] border-l-[3px] border-[var(--color-amber)] rounded-r-lg shadow-sm">
                <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-2">
                  Deliverable
                </div>
                <div className="text-base text-[var(--color-white)] font-medium">
                  {processSteps[activeStep].deliverable}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={`diagram-${activeStep}`}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-center"
            >
              <div className="w-full max-w-[320px] relative">
                <StepDiagram stepNumber={processSteps[activeStep].number} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile — stacked steps */}
        <div className="lg:hidden flex flex-col gap-0">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.number}
              data-step-index={i}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30%" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex gap-6 pb-12"
            >
              {/* Timeline */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-10 h-10 rounded-full border-2 border-[var(--color-amber)] bg-[var(--color-amber)] text-[var(--color-void)] flex items-center justify-center font-condensed font-black text-base">
                  {step.number}
                </div>
                {i < processSteps.length - 1 && (
                  <div className="w-px flex-1 bg-[var(--color-border)] mt-3" />
                )}
              </div>
              <div className="flex-1 pt-1">
                <h3 className="font-condensed font-black text-2xl text-[var(--color-white)] mb-2 tracking-wide">
                  {step.label}
                </h3>
                <p className="text-sm text-[var(--color-gray-2)] leading-relaxed mb-4">
                  {step.detail}
                </p>
                <div className="text-xs text-[var(--color-amber)] font-mono tracking-[1px]">
                  → {step.deliverable}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
