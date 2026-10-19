"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay, duration: 0.8, ease },
});

/* ───────────────────────── DATA ───────────────────────── */

const bluesphere = {
  name: "Bluesphere",
  tagline: "AI-automated aquariums and aqua ponds",
  description:
    "One controller that monitors water conditions, runs dosing, lighting, circulation and feeding on schedule, and learns what normal looks like for your tank or pond, so it can warn you before a problem becomes a loss.",
  image: "/images/portfolio/bluesphere.jpg",
  imageAlt: "Bluesphere aquarium and pond automation controller",
  features: [
    {
      title: "Monitor",
      text: "Continuous readings of temperature, pH, water level and other water-quality parameters, logged with trends you can review.",
    },
    {
      title: "Automate",
      text: "Dosing pumps, lights, heaters, filters, aerators and feeders run from schedules and rules, switched through the controller board.",
    },
    {
      title: "Predict",
      text: "The AI layer learns each system's normal pattern and flags drift or unusual behaviour early, with alerts to your phone.",
    },
  ],
  variants: [
    {
      name: "Bluesphere Aquarium",
      audience: "For hobbyist and domestic reef and planted tanks.",
      points: [
        "Complete dosing and automation ecosystem led by one controller",
        "Scheduled lighting, temperature and top-off control",
        "Alerts and remote control from your phone",
        "Expandable with extra dosing and sensor channels",
      ],
    },
    {
      name: "Bluesphere Pond",
      audience: "For aqua ponds and commercial water systems.",
      points: [
        "Aeration, circulation and feeding schedules",
        "Water-quality monitoring with threshold and trend alerts",
        "Power-cut recovery behaviour and manual override",
        "Multi-unit view for operators with several ponds",
      ],
    },
  ],
};

const forecrop = {
  name: "ForeCrop",
  tagline: "Telegram-based irrigation automation",
  description:
    "ForeCrop is an irrigation controller you run from Telegram. Schedule watering, switch zones on or off, and manage the whole system from a chat on your phone, with no separate app to install.",
  image: "/images/portfolio/forecrop.jpg",
  imageAlt: "ForeCrop Telegram irrigation controller",
  features: [
    {
      title: "Scheduling",
      text: "Set watering times and durations for each crop zone, and change them any time with a message.",
    },
    {
      title: "Management",
      text: "Start or stop any zone manually, check what is running, and review the system from one chat.",
    },
    {
      title: "Anywhere access",
      text: "Control the farm from wherever you are, and get messages back from the device when something needs attention.",
    },
  ],
};

const howWeBuild = [
  {
    title: "Our own electronics",
    text: "We design the controller board and firmware ourselves, so we can fix, update and support what we sell.",
  },
  {
    title: "Proven parts, honest limits",
    text: "We source pumps, motors and sensors from established vendors and test the full system before it ships.",
  },
  {
    title: "Consulting to product",
    text: "We start from a real problem statement, build the prototype, and deliver a system installed and working.",
  },
];

/* ───────────────────────── PIECES ───────────────────────── */

function ProjectImage({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-overlay)] shadow-[0_8px_32px_rgba(36,26,61,0.08)]">
      {!failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-center">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[2px] text-[var(--color-gray-3)]">
            Image placeholder
          </span>
          <span className="font-mono text-[10px] text-[var(--color-gray-3)]">
            {src}
          </span>
        </div>
      )}
    </div>
  );
}

function FeatureGrid({
  items,
}: {
  items: { title: string; text: string }[];
}) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {items.map((f, i) => (
        <motion.div
          key={f.title}
          {...fadeUp(i * 0.08)}
          className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-white shadow-sm transition-all duration-300 hover:border-[#5B3FA6] hover:shadow-lg"
          style={{ padding: "1.75rem" }}
        >
          <span className="font-mono text-[10px] font-semibold tracking-[2px] text-[var(--color-highlight)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h4 className="text-lg font-semibold text-[var(--color-text)]">
            {f.title}
          </h4>
          <p className="text-sm leading-relaxed text-[var(--color-gray-2)]">
            {f.text}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function Check() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#5B3FA6]"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ProductIntro({
  product,
  reverse = false,
}: {
  product: { name: string; tagline: string; description: string; image: string; imageAlt: string };
  reverse?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <motion.div
        {...fadeUp()}
        className={reverse ? "lg:order-2" : "lg:order-1"}
      >
        <ProjectImage src={product.image} alt={product.imageAlt} />
      </motion.div>

      <div
        className={`flex flex-col gap-5 ${reverse ? "lg:order-1" : "lg:order-2"}`}
      >
        <motion.h3
          {...fadeUp(0.05)}
          className="text-4xl font-bold tracking-tight text-[var(--color-text)] sm:text-5xl"
        >
          {product.name}
        </motion.h3>
        <motion.p
          {...fadeUp(0.1)}
          className="text-xl font-semibold text-[#5B3FA6]"
        >
          {product.tagline}
        </motion.p>
        <motion.p
          {...fadeUp(0.15)}
          className="text-base leading-relaxed text-[var(--color-gray-2)] sm:text-lg"
        >
          {product.description}
        </motion.p>
      </div>
    </div>
  );
}

/* ───────────────────────── SECTION ───────────────────────── */

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      aria-label="Our products"
      className="relative bg-[var(--color-void)] w-full flex flex-col items-center justify-center"
      style={{ padding: "6rem 1.5rem" }}
    >
      <div
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber-border)] to-transparent"
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full flex flex-col gap-24 lg:gap-32"
        style={{ maxWidth: "1152px", width: "100%", margin: "0 auto" }}
      >
        {/* Header */}
        <div className="flex flex-col gap-6">
          <SectionEyebrow label="Our Products" />
          <motion.h2
            {...fadeUp()}
            className="headline-lg text-[var(--color-text)]"
          >
            PRODUCTS WE
            <br />
            <span className="text-[#5B3FA6]">ARE BUILDING.</span>
          </motion.h2>
          <motion.p
            {...fadeUp(0.1)}
            className="max-w-2xl text-base leading-relaxed text-[var(--color-gray-2)] sm:text-lg"
          >
            Two product lines, both built on our own electronics and designed
            around real operating conditions.
          </motion.p>
        </div>

        {/* ───────── BLUESPHERE ───────── */}
        <div className="flex flex-col gap-12">
          <ProductIntro product={bluesphere} />

          <FeatureGrid items={bluesphere.features} />

          {/* Variants */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {bluesphere.variants.map((v, i) => (
              <motion.div
                key={v.name}
                {...fadeUp(i * 0.1)}
                className="flex flex-col gap-5 rounded-3xl border border-[var(--color-border)] bg-white shadow-[0_4px_24px_rgba(36,26,61,0.05)]"
                style={{ padding: "2rem" }}
              >
                <div className="flex flex-col gap-2">
                  <h4 className="text-2xl font-semibold tracking-tight text-[var(--color-text)]">
                    {v.name}
                  </h4>
                  <p className="text-sm text-[var(--color-gray-2)]">
                    {v.audience}
                  </p>
                </div>
                <ul className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-5">
                  {v.points.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm leading-relaxed text-[var(--color-gray-2)]"
                    >
                      <Check />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>


        </div>

        {/* Divider */}
        <div className="h-px w-full bg-[var(--color-border)]" aria-hidden="true" />

        {/* ───────── FORECROP ───────── */}
        <div className="flex flex-col gap-12">
          <ProductIntro product={forecrop} reverse />
          <FeatureGrid items={forecrop.features} />
        </div>

        {/* ───────── HOW WE BUILD ───────── */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <motion.h3
              {...fadeUp()}
              className="text-3xl font-bold tracking-tight text-[var(--color-text)] sm:text-4xl"
            >
              How we build
            </motion.h3>
            <motion.p
              {...fadeUp(0.1)}
              className="text-base text-[var(--color-gray-2)]"
            >
              The same discipline sits behind every AuraSense product.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {howWeBuild.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(i * 0.1)}
                className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-white shadow-sm"
                style={{ padding: "1.75rem" }}
              >
                <div className="h-1 w-10 rounded-full bg-[#5B3FA6]" />
                <h4 className="text-lg font-semibold text-[var(--color-text)]">
                  {item.title}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--color-gray-2)]">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          {...fadeUp()}
          className="flex flex-col items-center justify-between gap-8 rounded-3xl border border-[var(--color-border)] bg-white shadow-sm lg:flex-row"
          style={{ padding: "2.5rem" }}
        >
          <div className="flex flex-col gap-2 text-center lg:text-left">
            <h3 className="text-2xl font-bold text-[var(--color-text)]">
              Have a problem to solve?
            </h3>
            <p className="max-w-[480px] text-base text-[var(--color-gray-2)]">
              We&apos;re taking on new engagements. Bring us your operational
              challenge and we&apos;ll build the solution.
            </p>
          </div>
          <button
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group flex flex-shrink-0 items-center gap-3 rounded-full text-[15px] font-semibold tracking-wide shadow-[0_8px_24px_rgba(91,63,166,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(91,63,166,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA6] focus-visible:ring-offset-2"
            style={{
              backgroundColor: "#5B3FA6",
              color: "#FFFFFF",
              padding: "1rem 2rem",
            }}
            aria-label="Start a conversation about your project"
          >
            <span>Start a Conversation</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}