"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site-content";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";
import { ContactForm } from "./ContactForm";

function ContactInfoItem({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center border border-[var(--color-amber-border)] bg-[var(--color-amber-dim)] rounded-sm">
        {icon}
      </div>
      <div>
        <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-1">
          {label}
        </div>
        {href ? (
          <a
            href={href}
            className="text-base text-[var(--color-white)] font-medium hover:text-[var(--color-amber)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded-sm"
          >
            {value}
          </a>
        ) : (
          <div className="text-base text-[var(--color-white)] font-medium">
            {value}
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="section-base bg-[var(--color-abyss)] relative"
      aria-label="Contact AuraSense Technologies"
    >
      <BlueprintGrid opacity={0.5} size="coarse" withCorners />

      {/* Amber glow top */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber-border)] to-transparent"
        aria-hidden="true"
      />

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Info */}
          <div>
            <SectionEyebrow code="CH.07" label="Partner With AuraSense" />

            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="headline-lg text-[var(--color-white)] mb-6"
            >
              BRING US
              <br />
              YOUR
              <br />
              <span className="text-[var(--color-amber)]">PROBLEM.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="text-[var(--color-gray-2)] text-lg leading-relaxed mb-10"
            >
              Tell us what&apos;s breaking, what&apos;s slow, or what you wish
              was automated. We&apos;ll come back with a concrete plan — not a
              sales pitch.
            </motion.p>

            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="flex flex-col gap-6 mb-10"
            >
              <ContactInfoItem
                icon={
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                    <path
                      d="M10 2C7.24 2 5 4.24 5 7c0 3.53 5 11 5 11s5-7.47 5-11c0-2.76-2.24-5-5-5z"
                      stroke="#F59E0B"
                      strokeWidth="1.5"
                    />
                    <circle cx="10" cy="7" r="2" stroke="#F59E0B" strokeWidth="1.5" />
                  </svg>
                }
                label="Location"
                value={siteConfig.location}
              />
              <ContactInfoItem
                icon={
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                    <rect x="2" y="4" width="16" height="12" rx="2" stroke="#F59E0B" strokeWidth="1.5" />
                    <path d="M2 7L10 12L18 7" stroke="#F59E0B" strokeWidth="1.5" />
                  </svg>
                }
                label="Email"
                value={siteConfig.email}
                href={`mailto:${siteConfig.email}`}
              />
              <ContactInfoItem
                icon={
                  <svg viewBox="0 0 20 20" fill="none" className="w-5 h-5">
                    <rect x="3" y="2" width="14" height="16" rx="2" stroke="#F59E0B" strokeWidth="1.5" />
                    <line x1="7" y1="7" x2="13" y2="7" stroke="#F59E0B" strokeWidth="1" />
                    <line x1="7" y1="10" x2="13" y2="10" stroke="#F59E0B" strokeWidth="1" />
                    <line x1="7" y1="13" x2="10" y2="13" stroke="#F59E0B" strokeWidth="1" />
                  </svg>
                }
                label="Registration"
                value={siteConfig.registration}
              />
            </motion.div>

            {/* Process reminder */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="border border-[var(--color-border)] bg-[var(--color-deep)] p-6"
            >
              <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] uppercase mb-4 opacity-70">
                What happens next
              </div>
              <div className="flex flex-col gap-3">
                {[
                  "We review your problem statement",
                  "Site visit or technical call scheduled",
                  "Concrete engineering plan delivered",
                  "No obligation, no sales pressure",
                ].map((step, i) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="font-mono text-[10px] text-[var(--color-amber)] mt-0.5 flex-shrink-0">
                      0{i + 1}
                    </span>
                    <span className="text-sm text-[var(--color-gray-2)]">{step}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-6">
              Engineering Enquiry Form
            </div>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
