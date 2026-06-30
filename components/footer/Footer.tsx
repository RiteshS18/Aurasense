"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { navItems, siteConfig } from "@/content/site-content";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative border-t border-[var(--color-border)] bg-[var(--color-void)]"
      role="contentinfo"
    >
      {/* Top amber line */}
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--color-amber)] to-transparent opacity-20"
        aria-hidden="true"
      />

      <div className="container-site py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="AuraSense Logo"
                width={48}
                height={48}
                className="w-12 h-12 object-cover rounded-full overflow-hidden"
              />
              <div className="flex flex-col justify-center">
                <div className="font-sans font-bold text-2xl tracking-[1px] text-[var(--color-white)] leading-none">
                  AuraSense
                </div>
                <div className="font-mono text-[10px] tracking-[3px] text-[var(--color-amber-bright)] uppercase mt-1 leading-none">
                  Technologies
                </div>
              </div>
            </div>
            <p className="text-sm text-[var(--color-gray-3)] leading-relaxed max-w-[240px] mb-4">
              Engineering bespoke automation systems — from discovery to deployment.
            </p>
            <div className="font-mono text-[10px] text-[var(--color-amber)] tracking-[2px] opacity-70 italic">
              &ldquo;{siteConfig.tagline}&rdquo;
            </div>
          </div>

          {/* Nav */}
          <div>
            <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-5">
              Navigation
            </div>
            <ul className="flex flex-col gap-3" role="list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(item.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="font-mono text-[11px] tracking-[1px] text-[var(--color-gray-3)] hover:text-[var(--color-amber)] transition-colors duration-200 uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[2px] uppercase mb-5">
              Contact
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-mono text-[11px] text-[var(--color-gray-2)] hover:text-[var(--color-amber)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded-sm"
              >
                {siteConfig.email}
              </a>
              <div className="font-mono text-[11px] text-[var(--color-gray-3)]">
                {siteConfig.location}
              </div>
              <div className="font-mono text-[11px] text-[var(--color-gray-3)]">
                {siteConfig.registration}
              </div>
            </div>

            {/* Capabilities tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {["AI", "Automation", "IoT", "Embedded", "Robotics", "Edge"].map((cap) => (
                <span
                  key={cap}
                  className="font-mono text-[9px] tracking-[1px] px-2 py-1 border border-[var(--color-border)] text-[var(--color-gray-3)] rounded-sm"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--color-border)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1px]">
            © {currentYear} AuraSense Technologies. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
            <span className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1.5px]">
              Systems Operational
            </span>
          </div>
          <div className="font-mono text-[10px] text-[var(--color-gray-3)] tracking-[1px] italic">
            Automation. Intelligence. Delivered.
          </div>
        </div>
      </div>
    </footer>
  );
}
