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
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.3,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useScrollProgress();

  const heroProgress = Math.min(scrollProgress * 4, 1);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen overflow-hidden flex items-center"
      aria-label="AuraSense Technologies Hero"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[var(--color-void)]" />

      <BlueprintGrid
        opacity={0.6}
        size="coarse"
        className="[mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black_20%,transparent_100%)]"
      />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 75% 50%, rgba(126, 34, 206,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Engineering Core */}
      <div
        className="absolute inset-y-0 right-0 w-full lg:w-[55%] pointer-events-none flex items-center justify-center"
        style={{
          opacity: 1 - heroProgress * 0.6,
        }}
      >
        <EngineeringCore scrollProgress={heroProgress} />
      </div>

      {/* Content */}
      <div className="container-site relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="max-w-[700px] lg:-translate-x-32 xl:-translate-x-48"
        >
          {/* Chapter */}
          <motion.div
            variants={fadeUp}
            className="flex items-center gap-4 mb-8"
          >
            <span className="font-mono text-[10px] tracking-[3px] text-[var(--color-gray-3)]">
              CHAPTER 01
            </span>

            <span className="w-14 h-px bg-[var(--color-border)]" />

            <span className="font-mono text-sm font-semibold tracking-[4px] uppercase text-[var(--color-amber)]">
              Automation & AI Consulting
            </span>   
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={fadeUp}
            className="headline-xl flex flex-col items-start text-[var(--color-white)] mb-10"
            style={{ marginLeft: "-0.15em" }}
          >
            <span>WE BUILD</span>
            <span>WHAT{" "}
              <span
                className="text-[var(--color-amber)]"
                style={{
                  textShadow: "0 0 80px rgba(126, 34, 206,.3)",
                }}
              >
                WORKS.
              </span>
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            className="text-lg max-w-[560px] text-[var(--color-gray-2)] leading-relaxed mb-10"
          >
<br></br>
            ❝We turn your operational problem statements into production-ready automation solutions—from discovery to
deployment.❞
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap gap-4"
          >
            {/* Keep your existing buttons here */}
          </motion.div>

        </motion.div>
      </div>

      {/* Scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: 2.5,
          duration: 1,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[9px] tracking-[3px] uppercase text-[var(--color-gray-3)]">
            Scroll
          </span>

          <div className="w-px h-10 bg-gradient-to-b from-[var(--color-amber)] to-transparent animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
}