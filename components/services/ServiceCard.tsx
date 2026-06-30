"use client";

import { motion } from "framer-motion";
import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay: index * 0.08,
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative bg-[var(--color-deep)] border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-amber-border)] transition-all duration-500"
      aria-label={`Service: ${service.title}`}
    >
      {/* Amber accent bar — animates in on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-amber)] transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />

      {/* Corner brackets */}
      <div className="absolute top-4 right-4 w-4 h-4 border-r border-t border-[var(--color-amber-border)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

      {/* Service number */}
      <div className="absolute top-6 right-6 font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="p-8 lg:p-10">
        {/* Icon — geometric SVG */}
        <div className="w-12 h-12 flex-shrink-0 flex items-center justify-center bg-[var(--color-amber-dim)] border border-[var(--color-amber-border)] rounded-sm mb-6 group-hover:bg-[var(--color-amber-glow)] transition-colors duration-300 overflow-hidden">
          <ServiceIcon id={service.id} />
        </div>

        {/* Title */}
        <h3 className="font-condensed font-bold text-2xl text-[var(--color-white)] mb-4 tracking-wide group-hover:text-[var(--color-amber)] transition-colors duration-300">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-[var(--color-gray-2)] leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Depth label */}
        <div className="font-mono text-[9px] text-[var(--color-gray-3)] tracking-[1.5px] uppercase mb-4 pb-4 border-b border-[var(--color-border)]">
          {service.depth}
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2" role="list" aria-label="Technologies">
          {service.tags.map((tag) => (
            <span
              key={tag}
              role="listitem"
              className="font-mono text-[10px] font-medium px-2.5 py-1 bg-[var(--color-amber-dim)] text-[var(--color-amber)] border border-[var(--color-amber-border)] rounded-sm tracking-[0.5px]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function ServiceIcon({ id }: { id: string }) {
  const icons: Record<string, React.ReactNode> = {
    "industrial-automation": (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
        <rect x="3" y="8" width="4" height="8" stroke="#7E22CE" strokeWidth="1.5" />
        <rect x="10" y="5" width="4" height="14" stroke="#7E22CE" strokeWidth="1.5" />
        <rect x="17" y="10" width="4" height="6" stroke="#7E22CE" strokeWidth="1.5" />
        <line x1="3" y1="19" x2="21" y2="19" stroke="#7E22CE" strokeWidth="1.5" />
      </svg>
    ),
    "ai-ml-integration": (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="#7E22CE" strokeWidth="1.5" />
        <circle cx="4" cy="6" r="1.5" stroke="#7E22CE" strokeWidth="1.5" />
        <circle cx="20" cy="6" r="1.5" stroke="#7E22CE" strokeWidth="1.5" />
        <circle cx="4" cy="18" r="1.5" stroke="#7E22CE" strokeWidth="1.5" />
        <circle cx="20" cy="18" r="1.5" stroke="#7E22CE" strokeWidth="1.5" />
        <line x1="5.5" y1="6.5" x2="9.5" y2="10" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
        <line x1="18.5" y1="6.5" x2="14.5" y2="10" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
        <line x1="5.5" y1="17.5" x2="9.5" y2="14" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
        <line x1="18.5" y1="17.5" x2="14.5" y2="14" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
      </svg>
    ),
    "iot-monitoring": (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#7E22CE" />
        <path d="M8 12 C8 9.8 9.8 8 12 8 C14.2 8 16 9.8 16 12" stroke="#7E22CE" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5 12 C5 7.6 8.1 4 12 4 C15.9 4 19 7.6 19 12" stroke="#7E22CE" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="14" x2="12" y2="20" stroke="#7E22CE" strokeWidth="1.5" />
        <line x1="9" y1="20" x2="15" y2="20" stroke="#7E22CE" strokeWidth="1.5" />
      </svg>
    ),
    "agritech-systems": (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
        <path d="M12 3 C12 3 5 8 5 14 C5 17.9 8.1 21 12 21 C15.9 21 19 17.9 19 14 C19 8 12 3 12 3Z" stroke="#7E22CE" strokeWidth="1.5" />
        <line x1="12" y1="21" x2="12" y2="12" stroke="#7E22CE" strokeWidth="1.5" />
        <line x1="12" y1="16" x2="8" y2="13" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
        <line x1="12" y1="14" x2="16" y2="11" stroke="#7E22CE" strokeWidth="1" opacity="0.6" />
      </svg>
    ),
    "energy-power": (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
        <polyline points="13,2 13,9 21,9 11,22 11,15 3,15" stroke="#7E22CE" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    "process-digitisation": (
      <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" stroke="#7E22CE" strokeWidth="1.5" />
        <rect x="14" y="3" width="7" height="7" stroke="#7E22CE" strokeWidth="1.5" />
        <rect x="3" y="14" width="7" height="7" stroke="#7E22CE" strokeWidth="1.5" />
        <rect x="14" y="14" width="7" height="7" stroke="#7E22CE" strokeWidth="1.5" />
        <line x1="10" y1="6.5" x2="14" y2="6.5" stroke="#7E22CE" strokeWidth="1" />
        <line x1="10" y1="17.5" x2="14" y2="17.5" stroke="#7E22CE" strokeWidth="1" />
        <line x1="6.5" y1="10" x2="6.5" y2="14" stroke="#7E22CE" strokeWidth="1" />
        <line x1="17.5" y1="10" x2="17.5" y2="14" stroke="#7E22CE" strokeWidth="1" />
      </svg>
    ),
  };

  return icons[id] ?? null;
}
