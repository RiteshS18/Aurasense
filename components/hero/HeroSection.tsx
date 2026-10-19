"use client";

import { motion, type Variants } from "framer-motion";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";
import { EngineeringCore } from "./EngineeringCore";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

const highlights = [
  "Our own electronics and firmware",
  "Installed, tested and supported",
  "Based in Bengaluru, India",
];

const flow = ["Sensors", "Controller", "Actuators", "AI"];

export function HeroSection() {
  const scrollProgress = useScrollProgress();
  const heroProgress = Math.min(scrollProgress * 4, 1);

  return (
    <section
      id="home"
      aria-label="AuraSense Technologies"
      className="relative flex min-h-screen items-center overflow-hidden bg-[var(--color-void)] pb-16 pt-28"
    >
      <BlueprintGrid
        opacity={0.5}
        size="coarse"
        className="[mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)]"
      />

      {/* Soft glow behind the visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 75% 50%, rgba(91,63,166,0.10) 0%, transparent 65%)",
        }}
      />

      <div className="container-site relative z-10 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* ───────── LEFT: CONTENT ───────── */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start gap-8"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--color-border)] bg-white/80 px-4 py-2 shadow-sm backdrop-blur"
            >
              <span className="h-2 w-2 rounded-full bg-[#5B3FA6]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[2.5px] text-[var(--color-highlight)]">
                Electronics, Automation &amp; AI
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="headline-lg text-[var(--color-text)]"
            >
              WE BUILD
              <br />
              WHAT{" "}
              <span className="text-[#5B3FA6]">WORKS.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-lg leading-relaxed text-[var(--color-gray-2)]"
            >
              We turn your operational problems into production-ready
              automation solutions, from first discussion to installation and
              long-term support.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-[15px] font-semibold tracking-wide shadow-[0_8px_24px_rgba(91,63,166,0.30)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7452CA] hover:shadow-[0_12px_32px_rgba(91,63,166,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA6] focus-visible:ring-offset-2"
                style={{ backgroundColor: "#5B3FA6", color: "#FFFFFF" }}
              >
                <span>Consult Our Engineers</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#services"
                className="inline-flex items-center rounded-full border-2 border-[var(--color-border)] bg-white px-8 py-4 text-[15px] font-semibold tracking-wide text-[var(--color-text)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#5B3FA6] hover:text-[#5B3FA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA6] focus-visible:ring-offset-2"
              >
                Explore Capabilities
              </a>
            </motion.div>

            <motion.ul
              variants={fadeUp}
              className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-8 sm:flex-row sm:flex-wrap sm:gap-x-8"
            >
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm font-medium text-[var(--color-gray-2)]"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(91,63,166,0.1)] text-[#5B3FA6]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="h-3 w-3"
                      stroke="currentColor"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* ───────── RIGHT: VISUAL ───────── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block"
          >
            <div className="relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-white/60 shadow-[0_16px_48px_rgba(36,26,61,0.08)] backdrop-blur">
              <EngineeringCore scrollProgress={heroProgress} />

              {/* Caption strip */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-[var(--color-border)] bg-white/80 px-6 py-4 backdrop-blur">
                {flow.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--color-gray-2)]">
                      {step}
                    </span>
                    {i < flow.length - 1 && (
                      <span className="text-[#5B3FA6]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 md:block"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[9px] uppercase tracking-[3px] text-[var(--color-gray-3)]">
            Scroll
          </span>
          <div className="h-8 w-px animate-pulse bg-gradient-to-b from-[#5B3FA6] to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}