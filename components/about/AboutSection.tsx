"use client";

import { motion } from "framer-motion";
import { credentials, siteConfig } from "@/content/site-content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";

function CredentialBlock({
  title,
  description,
  highlight,
  index,
}: {
  title: string;
  description: string;
  highlight: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex gap-6 p-6 border border-[var(--color-border)] hover:border-[var(--color-amber-border)] transition-colors duration-500 bg-[var(--color-deep)]"
    >
      {/* Left accent */}
      <div className="w-0.5 flex-shrink-0 bg-[var(--color-amber)] opacity-40 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex-1">
        <div className="font-condensed font-black text-3xl text-[var(--color-amber)] mb-2 leading-none">
          {highlight}
        </div>
        <h3 className="font-semibold text-[var(--color-white)] text-base mb-2">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-gray-2)] leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-base bg-[var(--color-abyss)] relative"
      aria-label="About AuraSense Technologies"
    >
      <BlueprintGrid opacity={0.4} size="coarse" />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left */}
          <div>
            <SectionEyebrow code="CH.06" label="Who We Are" />

            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="headline-lg text-[var(--color-white)] mb-8"
            >
              BUILT BY
              <br />
              ENGINEERS,
              <br />
              <span className="text-[var(--color-gray-2)]">FOR OPERATORS.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="text-[var(--color-gray-2)] text-lg leading-relaxed mb-6"
            >
              AuraSense Technologies is a Tamil Nadu–based automation and AI
              consultancy built by engineers who compete at the national level
              and have already delivered production IoT systems in the field.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-[var(--color-gray-2)] text-base leading-relaxed mb-10"
            >
              We don&apos;t hand you a report and walk away. Our model is
              consulting-to-product: we understand your problem, then we build
              the thing that solves it — and install it ourselves.
            </motion.p>

            {/* Registration badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="flex flex-wrap gap-3"
            >
              {["MCA Incorporated", "DPIIT Startup India", "IEEE Affiliate", "Erode, Tamil Nadu"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="font-mono text-[10px] tracking-[1.5px] px-3 py-2 border border-[var(--color-border)] text-[var(--color-gray-3)] rounded-sm uppercase bg-[var(--color-deep)]"
                  >
                    {badge}
                  </span>
                )
              )}
            </motion.div>

            {/* Engineering philosophy box */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.45, duration: 0.8 }}
              className="mt-10 p-6 border border-[var(--color-amber-border)] bg-[var(--color-amber-dim)] relative overflow-hidden"
            >
              <div className="absolute top-3 right-3 font-mono text-[9px] text-[var(--color-amber)] opacity-40">
                PHILOSOPHY
              </div>
              <p className="font-condensed font-bold text-xl text-[var(--color-amber)] leading-snug">
                &ldquo;We don&apos;t sell software packages. We engineer bespoke
                automation systems around your constraints.&rdquo;
              </p>
              <div className="mt-3 font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1px]">
                — AuraSense Engineering Manifesto
              </div>
            </motion.div>
          </div>

          {/* Right: Credentials */}
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-6"
            >
              Credentials & Track Record
            </motion.div>

            <div className="flex flex-col gap-4">
              {credentials.map((cred, i) => (
                <CredentialBlock
                  key={cred.title}
                  title={cred.title}
                  description={cred.description}
                  highlight={cred.highlight}
                  index={i}
                />
              ))}
            </div>

            {/* Technical identity grid */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-8 grid grid-cols-3 gap-px bg-[var(--color-border)]"
            >
              {[
                { value: "TN", label: "Based In" },
                { value: "IEEE", label: "Affiliated" },
                { value: "E2E", label: "Delivery Model" },
              ].map((item) => (
                <div key={item.label} className="bg-[var(--color-deep)] p-5 text-center">
                  <div className="font-condensed font-black text-3xl text-[var(--color-amber)] mb-1">
                    {item.value}
                  </div>
                  <div className="font-mono text-[9px] text-[var(--color-gray-3)] tracking-[1.5px] uppercase">
                    {item.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
