"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { contactFormSchema, type ContactFormSchema } from "@/schemas/contact";
import { submitContactForm } from "@/actions/contact";

const labelClass =
  "text-xs font-semibold uppercase tracking-wide text-[var(--color-text)]";

const inputBase =
  "w-full bg-[var(--color-overlay)] border border-transparent text-[var(--color-text)] text-sm outline-none transition-all duration-200 placeholder:text-[var(--color-gray-3)] focus:bg-white focus:border-[#5B3FA6] focus:ring-4 focus:ring-[#5B3FA6]/10";

const pillPad = { padding: "0.95rem 1.25rem" };
const areaPad = { padding: "1.1rem 1.25rem" };

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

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
        className="flex h-full flex-col items-center justify-center gap-5 text-center"
        style={{ padding: "4rem 1rem" }}
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[rgba(91,63,166,0.2)] bg-[rgba(91,63,166,0.08)]">
          <svg viewBox="0 0 24 24" fill="none" className="h-8 w-8 text-[#5B3FA6]" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-[var(--color-text)]">
          Message Sent Successfully
        </h3>
        <p className="max-w-[360px] text-base leading-relaxed text-[var(--color-gray-2)]">
          Thank you for reaching out. We&apos;ve received your message and will
          get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitState("idle")}
          style={{ padding: "0.65rem 1.5rem" }}
          className="rounded-full border border-[var(--color-border)] text-xs font-semibold uppercase tracking-wider text-[var(--color-text)] transition-colors hover:border-[#5B3FA6] hover:text-[#5B3FA6]"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6"
      noValidate
      aria-label="Contact form"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Field id="contact-first-name" label="First Name" error={errors.firstName?.message}>
          <input
            id="contact-first-name"
            type="text"
            autoComplete="given-name"
            placeholder="First Name"
            {...register("firstName")}
            style={pillPad}
            className={`${inputBase} rounded-full ${errors.firstName ? "!border-red-400" : ""}`}
            aria-invalid={!!errors.firstName}
            aria-describedby={errors.firstName ? "contact-first-name-error" : undefined}
          />
        </Field>

        <Field id="contact-last-name" label="Last Name">
          <input
            id="contact-last-name"
            type="text"
            autoComplete="family-name"
            placeholder="Last Name"
            {...register("lastName")}
            style={pillPad}
            className={`${inputBase} rounded-full`}
          />
        </Field>
      </div>

      <Field id="contact-email" label="Email Address" error={errors.email?.message}>
        <input
          id="contact-email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          {...register("email")}
          style={pillPad}
          className={`${inputBase} rounded-full ${errors.email ? "!border-red-400" : ""}`}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
      </Field>

      <Field id="contact-phone" label="Phone Number">
        <input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          placeholder="Phone Number"
          {...register("phone")}
          style={pillPad}
          className={`${inputBase} rounded-full`}
        />
      </Field>

      <Field id="contact-message" label="Message" error={errors.message?.message}>
        <textarea
          id="contact-message"
          placeholder="Type here..."
          rows={5}
          {...register("message")}
          style={areaPad}
          className={`${inputBase} min-h-[150px] resize-y rounded-3xl ${errors.message ? "!border-red-400" : ""}`}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
      </Field>

      <AnimatePresence>
        {submitState === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{ padding: "1rem 1.25rem" }}
            className="rounded-2xl border border-red-500/30 bg-red-500/5"
            role="alert"
          >
            <p className="text-sm text-red-500">{errorMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={submitState === "loading"}
        style={{ backgroundColor: "#5B3FA6", color: "#FFFFFF", padding: "1rem 2rem" }}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-full text-[15px] font-semibold tracking-wide shadow-[0_8px_24px_rgba(91,63,166,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(91,63,166,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B3FA6] focus-visible:ring-offset-2 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitState === "loading" ? (
          <>
            <span
              className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
              aria-hidden="true"
            />
            <span>Sending...</span>
          </>
        ) : (
          <span>Send Message</span>
        )}
      </button>
    </form>
  );
}