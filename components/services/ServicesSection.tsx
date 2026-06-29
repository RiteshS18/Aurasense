"use client";

import { motion } from "framer-motion";
import { services } from "@/content/site-content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="section-base bg-[var(--color-void)] relative"
      aria-label="Our Services"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(245,158,11,0.04) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div>
            <SectionEyebrow code="CH.03" label="Engineering Intelligence" />
            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="headline-lg text-[var(--color-white)]"
            >
              OUR
              <br />
              SERVICES
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-[var(--color-gray-2)] text-base leading-relaxed max-w-[400px] lg:text-right"
          >
            We don&apos;t sell software packages. We engineer bespoke automation
            systems around your constraints — from first principles.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-border)]">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mt-12 pt-10 border-t border-[var(--color-border)]"
        >
          <div className="flex items-center gap-6">
            <div>
              <div className="font-condensed font-black text-4xl text-[var(--color-amber)]">6</div>
              <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1.5px] uppercase mt-0.5">
                Core capabilities
              </div>
            </div>
            <div className="w-px h-8 bg-[var(--color-border)]" />
            <div>
              <div className="font-condensed font-black text-4xl text-[var(--color-white)]">100%</div>
              <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1.5px] uppercase mt-0.5">
                Custom built
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group flex items-center gap-3 font-mono text-[11px] text-[var(--color-amber)] tracking-[2px] uppercase hover:gap-5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded-sm"
            aria-label="Discuss your requirements"
          >
            Discuss Your Requirements
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
