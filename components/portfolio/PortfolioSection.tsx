"use client";

import { motion } from "framer-motion";
import { caseStudies } from "@/content/site-content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { CaseFile } from "./CaseFile";

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="section-base bg-[var(--color-void)] relative"
      aria-label="Portfolio and Case Studies"
    >
      {/* Subtle top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber-border)] to-transparent"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        {/* Header */}
        <SectionEyebrow code="CH.05" label="Deploying At Scale" />
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="headline-lg text-[var(--color-white)]"
          >
            ENGINEERING
            <br />
            CASE FILES
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
            className="text-[var(--color-gray-2)] text-base leading-relaxed max-w-[380px] lg:text-right"
          >
            Live solutions already deployed and delivering measurable results.
            Every case is a complete engineering story.
          </motion.p>
        </div>

        {/* Case files */}
        <div className="flex flex-col gap-16 lg:gap-24">
          {caseStudies.map((study, i) => (
            <CaseFile key={study.id} study={study} index={i} />
          ))}
        </div>

        {/* Open engagement CTA */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 border border-dashed border-[var(--color-amber-border)] p-12 flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          <div>
            <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] mb-3 opacity-70">
              CASE FILE 04 / OPEN
            </div>
            <h3 className="font-condensed font-black text-3xl text-[var(--color-white)] mb-2">
              Your Problem Statement Here
            </h3>
            <p className="text-[var(--color-gray-2)] text-base max-w-[480px]">
              We&apos;re actively taking on new client engagements. Bring us
              your operational challenge — we&apos;ll build the solution.
            </p>
          </div>
          <button
            onClick={() => {
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex-shrink-0 flex items-center gap-3 px-8 py-4 bg-[var(--color-amber)] text-[var(--color-void)] font-condensed font-bold text-[15px] tracking-[2px] uppercase rounded-sm hover:bg-[var(--color-amber-bright)] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
            aria-label="Start a conversation about your project"
          >
            Start a Conversation
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
