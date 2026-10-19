"use client";

import Image from "next/image";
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
      style={{ backgroundColor: "#FFFFFF" }}
      className="group relative border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-amber)] shadow-[0_4px_20px_rgba(36,26,61,0.04)] hover:shadow-[0_16px_36px_rgba(91,63,166,0.12)] transition-all duration-500 flex flex-col justify-between"
      aria-label={`Service: ${service.title}`}
    >
      {/* Primary accent bar — animates in on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[var(--color-amber)] transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-10" />

      {/* Image Box - clean, aligned flush with card boundaries, no 1, 2, 3 chip */}
      {service.image && (
        <div className="relative w-full aspect-[16/10] bg-[var(--color-overlay)] border-b border-[var(--color-border)] overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
            priority={index === 0}
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(36,26,61,0.1)] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
      )}

      {/* Content Section below the image box - generous spacing & clean layout */}
      <div className="p-8 lg:p-9 flex flex-col flex-1">
        {/* Title */}
        <h3 className="font-condensed font-bold text-2xl lg:text-[26px] text-[var(--color-text)] mb-4 tracking-wide group-hover:text-[var(--color-amber)] transition-colors duration-300 leading-snug">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-[15px] lg:text-base text-[var(--color-gray-2)] leading-relaxed font-sans">
          {service.description}
        </p>
      </div>
    </motion.article>
  );
}
