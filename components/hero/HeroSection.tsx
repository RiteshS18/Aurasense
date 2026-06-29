"use client";

import { useRef } from "react";
import { motion, type Variants } from "framer-motion";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";
import { EngineeringCore } from "./EngineeringCore";
import { HeroStats } from "./HeroStats";
import { useScrollProgress } from "@/hooks/useScrollProgress";

const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: "easeOut" } },
};

export function HeroSection() {
  const scrollProgress = useScrollProgress();
  const sectionRef = useRef<HTMLElement>(null);

  // Hero-local scroll (0 = top of hero, 1 = hero fully scrolled past)
  const heroProgress = Math.min(scrollProgress * 4, 1);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="AuraSense Technologies — Hero"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-[var(--color-void)]" />

      {/* Engineering grid */}
      <BlueprintGrid
        opacity={0.6}
        size="coarse"
        className="[mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)]"
      />

      {/* Amber radial gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 75% 50%, rgba(245,158,11,0.07) 0%, transparent 65%), radial-gradient(ellipse 40% 50% at 15% 75%, rgba(99,102,241,0.04) 0%, transparent 55%)",
        }}
        aria-hidden="true"
      />

      {/* Three.js Engineering Core */}
      <div
        className="absolute right-0 top-0 bottom-0 w-full lg:w-[55%] pointer-events-none"
        style={{ opacity: 1 - heroProgress * 0.6 }}
      >
        <EngineeringCore scrollProgress={heroProgress} />
      </div>

      {/* Content */}
      <div className="container-site relative z-10 pt-20 lg:pt-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="max-w-[700px]"
        >
          {/* Chapter identifier */}
          <motion.div variants={fadeUp} className="flex items-center gap-4 mb-8">
            <span className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[3px]">
              CHAPTER 01
            </span>
            <span className="w-16 h-px bg-[var(--color-border)]" />
            <span className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] uppercase">
              Automation & AI Consulting
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={fadeUp}
            className="headline-xl text-[var(--color-white)] mb-8"
          >
            WE BUILD
            <br />
            WHAT{" "}
            <span
              className="text-[var(--color-amber)] relative"
              style={{ textShadow: "0 0 80px rgba(245,158,11,0.3)" }}
            >
              WORKS.
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={fadeUp}
            className="text-lg text-[var(--color-gray-2)] max-w-[480px] leading-relaxed mb-10"
          >
            AuraSense Technologies turns your operational problem statements into
            production-ready automation solutions — end to end, from discovery to
            deployment.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <button
              onClick={() => {
                document
                  .querySelector("#process")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-3 px-7 py-4 bg-[var(--color-amber)] text-[var(--color-void)] font-condensed font-bold text-[15px] tracking-[2px] uppercase rounded-sm hover:bg-[var(--color-amber-bright)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-void)]"
              aria-label="See how we work"
            >
              See How We Work
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
            <button
              onClick={() => {
                document
                  .querySelector("#portfolio")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-3 px-7 py-4 border border-[rgba(255,255,255,0.15)] text-[var(--color-white)] font-condensed font-semibold text-[15px] tracking-[2px] uppercase rounded-sm hover:border-[var(--color-amber-border)] hover:text-[var(--color-amber)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
              aria-label="View our case studies"
            >
              View Case Studies
            </button>
          </motion.div>

          {/* Stats */}
          <HeroStats />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-mono text-[9px] text-[var(--color-gray-3)] tracking-[3px] uppercase">
          Scroll
        </span>
        <div className="w-px h-10 bg-gradient-to-b from-[var(--color-amber)] to-transparent animate-pulse" />
      </motion.div>

      {/* Blueprint coordinate labels */}
      <div className="absolute top-24 right-8 font-mono text-[9px] text-[var(--color-gray-3)] opacity-40 pointer-events-none hidden lg:block" aria-hidden="true">
        <div>X:0000 Y:0000 Z:0000</div>
        <div className="mt-1">SCALE: 1:1 | UNIT: mm</div>
        <div className="mt-1">REV: 01 | DATE: 2025</div>
      </div>
    </section>
  );
}
