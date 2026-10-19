"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";

const ease = [0.16, 1, 0.3, 1] as const;

/** Time each stage stays on screen (ms) */
const STEP_DURATION = 6000;
const TICK = 50;

const steps = [
  {
    number: "01",
    label: "Share Problem",
    title: "Share your problem",
    summary:
      "A short call or written brief covering what you need, your constraints and your timeline.",
    done: [
      "Short call or written brief with our engineers",
      "We capture your requirements, constraints and timeline",
      "We confirm we have understood the problem correctly",
    ],
    deliverable: "A clear, shared understanding of the problem",
  },
  {
    number: "02",
    label: "Scope & Quote",
    title: "Scope and quote",
    summary:
      "You get a written scope with milestones and a price for each phase before any work begins.",
    done: [
      "Written scope of work for your project",
      "Milestones defined for each phase",
      "A price for each phase, agreed before work starts",
    ],
    deliverable: "Written scope, milestones and phase-wise pricing",
  },
  {
    number: "03",
    label: "Design",
    title: "Design",
    summary:
      "We review the schematic and layout with you before anything is sent for fabrication.",
    done: [
      "Schematic and board layout prepared",
      "Design reviewed together with you",
      "Changes agreed before anything goes to fabrication",
    ],
    deliverable: "Approved schematic and layout",
  },
  {
    number: "04",
    label: "Prototype & Test",
    title: "Prototype and test",
    summary:
      "Boards are built and tested against checks we agree on, then revised until they pass.",
    done: [
      "Prototype boards built",
      "Tested against the checks we agreed on",
      "Revised and retested until every check passes",
    ],
    deliverable: "Tested prototype boards",
  },
  {
    number: "05",
    label: "Handover",
    title: "Handover",
    summary:
      "You receive production-ready files and documentation, and we can build small batches if you need them.",
    done: [
      "Production-ready files prepared",
      "Documentation written and handed over",
      "Small batches built if you need them",
    ],
    deliverable: "Production files and documentation",
  },
  {
    number: "06",
    label: "Install & Demo",
    title: "Install and demo",
    summary:
      "We install the system at your site, commission it and show it working with your team.",
    done: [
      "Installation and wiring at your site",
      "Commissioning and testing in the real environment",
      "Live demonstration of the working system to your team",
    ],
    deliverable: "A working, installed system",
  },
];

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="h-3.5 w-3.5"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function ProcessSection() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });

  // Auto-advance through the steps, then loop back to the first
  useEffect(() => {
    if (paused || !inView) return;

    const id = setInterval(() => {
      setProgress((p) => {
        const next = p + (TICK / STEP_DURATION) * 100;
        if (next >= 100) {
          setActive((a) => (a + 1) % steps.length);
          return 0;
        }
        return next;
      });
    }, TICK);

    return () => clearInterval(id);
  }, [paused, inView]);

  const goTo = (i: number) => {
    setActive(i);
    setProgress(0);
  };

  const current = steps[active];
  const edge = 50 / steps.length; // % inset so the line runs centre-to-centre

  return (
    <section
      ref={sectionRef}
      id="process"
      aria-label="How we work"
      className="section-base relative bg-[var(--color-abyss)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <BlueprintGrid opacity={0.5} size="coarse" />

      <div className="container-site relative z-10 flex flex-col gap-14">
        {/* Header */}
        <div className="flex flex-col gap-6">
          <SectionEyebrow label="How We Work" />
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
            className="headline-lg text-[var(--color-text)]"
          >
            FROM PROBLEM
            <br />
            <span className="text-[#5B3FA6]">TO PRODUCT.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8, ease }}
            className="max-w-xl text-base leading-relaxed text-[var(--color-gray-2)] sm:text-lg"
          >
            Six clear stages, with scope, price and checks agreed before each
            one begins.
          </motion.p>
        </div>

        {/* ───────── FLOW ───────── */}
        <div className="relative">
          {/* Track */}
          <div
            className="absolute top-6 h-0.5 bg-[var(--color-border)]"
            style={{ left: `${edge}%`, right: `${edge}%` }}
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#5B3FA6] transition-all duration-700 ease-out"
              style={{ width: `${(active / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Nodes */}
          <ol className="relative flex" aria-label="Process stages">
            {steps.map((step, i) => {
              const isActive = i === active;
              const isDone = i < active;

              return (
                <li key={step.number} className="flex flex-1 justify-center">
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Stage ${step.number}: ${step.label}`}
                    className="group flex flex-col items-center gap-3"
                  >
                    <span className="relative flex h-12 w-12 items-center justify-center">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 animate-ping rounded-full bg-[#5B3FA6]/25"
                        />
                      )}
                      <span
                        className={`relative flex h-12 w-12 items-center justify-center rounded-full border-2 font-condensed text-lg font-black shadow-sm transition-all duration-500 ${
                          isActive
                            ? "scale-110 border-[#5B3FA6] bg-[#5B3FA6] text-white shadow-[0_8px_20px_rgba(91,63,166,0.35)]"
                            : isDone
                            ? "border-[#5B3FA6] bg-[#5B3FA6] text-white"
                            : "border-[var(--color-border)] bg-white text-[var(--color-gray-2)] group-hover:border-[#5B3FA6] group-hover:text-[#5B3FA6]"
                        }`}
                      >
                        {isDone ? <Check /> : step.number}
                      </span>
                    </span>

                    <span
                      className={`hidden max-w-[110px] text-center font-mono text-[11px] font-semibold uppercase leading-snug tracking-[1.5px] transition-colors duration-300 sm:block ${
                        isActive
                          ? "text-[#5B3FA6]"
                          : "text-[var(--color-gray-2)] group-hover:text-[#5B3FA6]"
                      }`}
                    >
                      {step.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Connector from active node down to the box */}
          <div className="relative mt-4 h-6" aria-hidden="true">
            <motion.div
              className="absolute top-0 h-6 w-0.5 bg-[#5B3FA6]/40"
              animate={{ left: `${((active + 0.5) / steps.length) * 100}%` }}
              transition={{ duration: 0.6, ease }}
            />
          </div>

          {/* ───────── DETAIL BOX ───────── */}
          <div className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white shadow-[0_8px_32px_rgba(36,26,61,0.08)]">
            {/* Stage timer bar */}
            <div className="absolute left-0 right-0 top-0 h-1 bg-[var(--color-overlay)]">
              <div
                className="h-full bg-[#5B3FA6]"
                style={{ width: `${progress}%` }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.number}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4, ease }}
                className="grid grid-cols-1 gap-8 p-8 pt-10 sm:p-10 sm:pt-12 lg:grid-cols-12 lg:gap-12"
              >
                {/* Title */}
                <div className="flex flex-col gap-4 lg:col-span-5">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[3px] text-[var(--color-highlight)]">
                    Stage {current.number} of{" "}
                    {String(steps.length).padStart(2, "0")}
                  </span>
                  <h3 className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl">
                    {current.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[var(--color-gray-2)]">
                    {current.summary}
                  </p>
                </div>

                {/* What is done */}
                <div className="flex flex-col gap-4 lg:col-span-4">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[2px] text-[var(--color-gray-2)]">
                    What happens
                  </h4>
                  <ul className="flex flex-col gap-3">
                    {current.done.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-[#5B3FA6] text-white">
                          <Check />
                        </span>
                        <span className="text-sm leading-relaxed text-[var(--color-text)]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Deliverable */}
                <div className="flex flex-col gap-4 lg:col-span-3">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[2px] text-[var(--color-gray-2)]">
                    You get
                  </h4>
                  <div className="rounded-2xl border border-[var(--color-border)] border-l-4 border-l-[#5B3FA6] bg-[var(--color-overlay)] p-5">
                    <p className="text-base font-semibold leading-snug text-[var(--color-text)]">
                      {current.deliverable}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}