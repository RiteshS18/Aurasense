"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/content/site-content";
import { ContactForm } from "./ContactForm";

const ease = [0.16, 1, 0.3, 1] as const;

// Change this if you want a real number shown instead of the email note
const PHONE_TEXT = "Direct Desk via Email";

const cardStyle = { padding: "2.5rem" };
const subCardStyle = { padding: "1.5rem" };

function InfoCard({
  icon,
  label,
  children,
  className = "",
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={subCardStyle}
      className={`flex flex-col justify-between gap-6 rounded-2xl bg-[var(--color-overlay)] transition-colors duration-300 hover:bg-[#ece6f8] ${className}`}
    >
      <div className="flex items-center gap-3 text-[var(--color-text)]">
        <span className="text-[#5B3FA6]">{icon}</span>
        <span className="text-base font-semibold">{label}</span>
      </div>
      <div className="text-sm font-medium text-[var(--color-gray-2)]">
        {children}
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-label="Contact AuraSense Technologies"
      className="relative bg-[var(--color-void)] w-full flex flex-col items-center justify-center"
      style={{ padding: "6rem 1.5rem" }}
    >
      {/* soft background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(91,63,166,0.10), transparent 60%)",
        }}
      />

      <div
        className="relative z-10 w-full flex flex-col items-center"
        style={{ maxWidth: "1152px", margin: "0 auto" }}
      >
        {/* Header */}
        <div
          className="flex flex-col items-center gap-4 text-center w-full"
          style={{ maxWidth: "42rem", margin: "0 auto 3.5rem auto" }}
        >
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            className="text-5xl font-bold tracking-tight text-[var(--color-text)] sm:text-6xl"
          >
            Contact <span className="text-[#5B3FA6]">Us</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-base leading-relaxed text-[var(--color-gray-2)] sm:text-lg"
          >
            Reach out to our engineering team for project inquiries, technical
            consulting, or custom automation support.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 w-full" style={{ width: "100%" }}>
          {/* Left card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease }}
            style={cardStyle}
            className="flex flex-col gap-10 rounded-[2rem] border border-[var(--color-border)] bg-white shadow-[0_4px_24px_rgba(36,26,61,0.05)]"
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-3xl font-semibold tracking-tight text-[var(--color-text)]">
                Get in Touch with Us
              </h3>
              <p className="text-base leading-relaxed text-[var(--color-gray-2)]">
                Have questions or need assistance? We&apos;re here to help you
                every step of the way.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InfoCard
                  label="Email"
                  icon={
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  }
                >
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all transition-colors hover:text-[#5B3FA6]"
                  >
                    {siteConfig.email}
                  </a>
                </InfoCard>

                <InfoCard
                  label="Phone"
                  icon={
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  }
                >
                  {PHONE_TEXT}
                </InfoCard>
              </div>

              <InfoCard
                label="Address"
                icon={
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              >
                Bangalore, Karnataka, India
              </InfoCard>
            </div>

            <p
              className="mt-auto border-t border-[var(--color-border)] text-xs text-[var(--color-gray-2)]"
              style={{ paddingTop: "1.5rem" }}
            >
              Registered entity · MCA Incorporated · DPIIT Startup India
            </p>
          </motion.div>

          {/* Right card */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8, ease }}
            style={cardStyle}
            className="rounded-[2rem] border border-[var(--color-border)] bg-white shadow-[0_4px_24px_rgba(36,26,61,0.05)]"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}