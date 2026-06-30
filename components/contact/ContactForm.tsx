"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { contactFormSchema, type ContactFormSchema } from "@/schemas/contact";
import { submitContactForm } from "@/actions/contact";

const industries = [
  "Agriculture & Farming",
  "Manufacturing",
  "Textiles",
  "Energy & Utilities",
  "Food Processing",
  "Security & Surveillance",
  "Other",
];

export function ContactForm() {
  const [submitState, setSubmitState] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setSubmitState("loading");
    try {
      const result = await submitContactForm(data);
      if (result.success) {
        setSubmitState("success");
        reset();
      } else {
        setSubmitState("error");
        setErrorMessage(result.error ?? "Something went wrong");
      }
    } catch {
      setSubmitState("error");
      setErrorMessage("Network error. Please try again.");
    }
  };

  if (submitState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center py-16 px-8 border border-[var(--color-amber-border)] bg-[var(--color-amber-dim)] text-center"
      >
        {/* Checkmark */}
        <svg viewBox="0 0 64 64" fill="none" className="w-16 h-16 mb-6">
          <circle cx="32" cy="32" r="30" stroke="#7E22CE" strokeWidth="1.5" />
          <path
            d="M 20 32 L 28 40 L 44 24"
            stroke="#7E22CE"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h3 className="font-condensed font-black text-3xl text-[var(--color-white)] mb-3">
          Problem Statement Received
        </h3>
        <p className="text-[var(--color-gray-2)] text-base mb-6 max-w-[360px]">
          We&apos;ll review your challenge and come back with a concrete engineering
          plan — not a sales pitch.
        </p>
        <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px]">
          EXPECT RESPONSE WITHIN 24 HOURS
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4"
      noValidate
      aria-label="Contact form"
    >
      {/* Row 1: Name + Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-2"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            placeholder="Ramesh Kumar"
            {...register("name")}
            className={`w-full bg-[var(--color-surface)] border text-[var(--color-white)] px-4 py-3.5 font-sans text-sm outline-none transition-all duration-300 rounded-sm placeholder:text-[var(--color-gray-3)] focus:border-[var(--color-amber)] focus:bg-[var(--color-overlay)] ${
              errors.name
                ? "border-red-500/50"
                : "border-[var(--color-border)]"
            }`}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p
              id="name-error"
              role="alert"
              className="mt-1.5 font-mono text-[10px] text-red-400"
            >
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label
            htmlFor="contact-company"
            className="block font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-2"
          >
            Company / Organisation *
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            placeholder="Your Company"
            {...register("company")}
            className={`w-full bg-[var(--color-surface)] border text-[var(--color-white)] px-4 py-3.5 font-sans text-sm outline-none transition-all duration-300 rounded-sm placeholder:text-[var(--color-gray-3)] focus:border-[var(--color-amber)] focus:bg-[var(--color-overlay)] ${
              errors.company
                ? "border-red-500/50"
                : "border-[var(--color-border)]"
            }`}
            aria-invalid={!!errors.company}
            aria-describedby={errors.company ? "company-error" : undefined}
          />
          {errors.company && (
            <p id="company-error" role="alert" className="mt-1.5 font-mono text-[10px] text-red-400">
              {errors.company.message}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="contact-email"
          className="block font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-2"
        >
          Email Address *
        </label>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          {...register("email")}
          className={`w-full bg-[var(--color-surface)] border text-[var(--color-white)] px-4 py-3.5 font-sans text-sm outline-none transition-all duration-300 rounded-sm placeholder:text-[var(--color-gray-3)] focus:border-[var(--color-amber)] focus:bg-[var(--color-overlay)] ${
            errors.email ? "border-red-500/50" : "border-[var(--color-border)]"
          }`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="mt-1.5 font-mono text-[10px] text-red-400">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Industry */}
      <div>
        <label
          htmlFor="contact-industry"
          className="block font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-2"
        >
          Industry / Sector *
        </label>
        <select
          id="contact-industry"
          {...register("industry")}
          className={`w-full bg-[var(--color-surface)] border text-[var(--color-white)] px-4 py-3.5 font-sans text-sm outline-none transition-all duration-300 rounded-sm focus:border-[var(--color-amber)] focus:bg-[var(--color-overlay)] appearance-none cursor-pointer ${
            errors.industry
              ? "border-red-500/50"
              : "border-[var(--color-border)]"
          }`}
          aria-invalid={!!errors.industry}
          aria-describedby={errors.industry ? "industry-error" : undefined}
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 16 16' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M4 6L8 10L12 6' stroke='%23475569' strokeWidth='1.5' strokeLinecap='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", backgroundSize: "16px" }}
        >
          <option value="" disabled>
            Select your sector
          </option>
          {industries.map((ind) => (
            <option key={ind} value={ind} className="bg-[#111827]">
              {ind}
            </option>
          ))}
        </select>
        {errors.industry && (
          <p id="industry-error" role="alert" className="mt-1.5 font-mono text-[10px] text-red-400">
            {errors.industry.message}
          </p>
        )}
      </div>

      {/* Problem description */}
      <div>
        <label
          htmlFor="contact-message"
          className="block font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-2"
        >
          Describe Your Problem *
        </label>
        <textarea
          id="contact-message"
          placeholder="What's breaking, what's slow, or what you wish was automated. Be as specific as you can — we'll come back with a concrete plan."
          rows={5}
          {...register("message")}
          className={`w-full bg-[var(--color-surface)] border text-[var(--color-white)] px-4 py-3.5 font-sans text-sm outline-none transition-all duration-300 rounded-sm placeholder:text-[var(--color-gray-3)] focus:border-[var(--color-amber)] focus:bg-[var(--color-overlay)] resize-y min-h-[120px] ${
            errors.message
              ? "border-red-500/50"
              : "border-[var(--color-border)]"
          }`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <p id="message-error" role="alert" className="mt-1.5 font-mono text-[10px] text-red-400">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Error state */}
      <AnimatePresence>
        {submitState === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="p-4 border border-red-500/30 bg-red-500/5 rounded-sm"
            role="alert"
          >
            <p className="font-mono text-[11px] text-red-400">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitState === "loading"}
        className="group relative flex items-center justify-center gap-3 w-full py-4 px-8 bg-[var(--color-amber)] text-[var(--color-void)] font-condensed font-bold text-[15px] tracking-[2px] uppercase rounded-sm hover:bg-[var(--color-amber-bright)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-void)]"
        aria-label="Send problem statement"
      >
        {submitState === "loading" ? (
          <>
            <span
              className="w-4 h-4 border-2 border-[var(--color-void)] border-t-transparent rounded-full animate-spin"
              aria-hidden="true"
            />
            Sending...
          </>
        ) : (
          <>
            Send Problem Statement
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </>
        )}
      </button>

      <p className="font-mono text-[9px] text-[var(--color-gray-3)] tracking-[1px] text-center mt-2">
        We don&apos;t spam. We&apos;ll respond within 24 hours with a concrete plan.
      </p>
    </form>
  );
}
