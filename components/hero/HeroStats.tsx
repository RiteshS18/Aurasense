"use client";

import { motion } from "framer-motion";
import { stats } from "@/content/site-content";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-0 mt-16 pt-10 border-t border-[var(--color-border)]"
    >
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`px-0 pr-8 ${i > 0 ? "pl-8 border-l border-[var(--color-border)]" : ""}`}
        >
          <div className="font-condensed font-black text-5xl lg:text-6xl text-[var(--color-amber)] leading-none">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </div>
          <div className="font-mono text-[10px] text-[var(--color-gray-2)] font-medium mt-2 tracking-[1.5px] uppercase leading-relaxed">
            {stat.label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
