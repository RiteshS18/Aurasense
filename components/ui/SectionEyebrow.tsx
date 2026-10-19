"use client";

import { motion } from "framer-motion";

interface SectionEyebrowProps {
  code?: string;
  label: string;
  className?: string;
}

export function SectionEyebrow({
  code,
  label,
  className = "",
}: SectionEyebrowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`flex items-center gap-3 mb-6 ${className}`}
    >
      {code && (
        <span className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-widest select-none">
          [{code}]
        </span>
      )}
      <span className="w-8 h-px bg-[var(--color-highlight)] flex-shrink-0" />
      <span className="eyebrow text-[var(--color-highlight)] font-semibold tracking-[4px]">{label}</span>
    </motion.div>
  );
}
