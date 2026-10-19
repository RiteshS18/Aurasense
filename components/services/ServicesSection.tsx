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
            "radial-gradient(ellipse 70% 40% at 50% 0%, rgba(91, 63, 166, 0.05) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-[var(--color-highlight)] flex-shrink-0" />
          <span className="font-mono text-xs md:text-sm font-semibold tracking-[4px] uppercase text-[var(--color-highlight)]">
            Engineering Intelligence
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="headline-lg text-[var(--color-text)]"
        >
          OUR
          <br />
          <span className="text-[#5B3FA6]">SERVICES</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-[var(--color-gray-2)] text-lg max-w-[620px] mb-14 leading-relaxed"
        >
          ❝We don&apos;t sell software packages. We engineer bespoke automation
          systems around your constraints — from first principles.❞
        </motion.p>
        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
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
          className="flex flex-col sm:flex-row items-start sm:items-center justify-end gap-6 mt-12 pt-10 border-t border-[var(--color-border)]"
        >
          <button
            onClick={() => {
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="group inline-flex items-center gap-3 font-sans font-semibold text-[14px] text-[#5B3FA6] hover:text-[#7452CA] tracking-wide uppercase hover:gap-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA6] rounded-lg px-3 py-2"
            aria-label="Discuss your requirements"
          >
            <span>Discuss Your Requirements</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
