"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/content/site-content";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "bg-[rgba(5,8,16,0.92)] backdrop-blur-xl border-b border-[var(--color-border)]"
            : "bg-transparent"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container-site flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group focus-visible:outline-none"
            aria-label="AuraSense Technologies — Home"
          >
            <div className="relative w-8 h-8 flex-shrink-0">
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <polygon
                  points="16,2 30,25 2,25"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                  fill="none"
                />
                <polygon
                  points="16,8 24,22 8,22"
                  stroke="#F59E0B"
                  strokeWidth="1"
                  fill="rgba(245,158,11,0.08)"
                />
                <circle cx="16" cy="16" r="2" fill="#F59E0B" />
              </svg>
            </div>
            <div>
              <span className="font-condensed font-black text-lg tracking-[3px] text-[var(--color-white)] group-hover:text-[var(--color-amber)] transition-colors duration-300">
                AURASENSE
              </span>
              <span className="block font-mono text-[8px] tracking-[2px] text-[var(--color-gray-3)] uppercase mt-0.5">
                Technologies
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8" role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNavClick(item.href)}
                  className={`relative font-mono text-[11px] tracking-[1.5px] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded-sm px-1 py-1 ${
                    activeSection === item.href
                      ? "text-[var(--color-amber)]"
                      : "text-[var(--color-gray-2)] hover:text-[var(--color-white)]"
                  }`}
                  aria-current={
                    activeSection === item.href ? "page" : undefined
                  }
                >
                  {item.label}
                  {activeSection === item.href && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-px bg-[var(--color-amber)]"
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavClick("#contact")}
              className="hidden lg:flex items-center gap-2 px-5 py-2.5 border border-[var(--color-amber-border)] text-[var(--color-amber)] font-mono text-[11px] tracking-[1.5px] uppercase rounded-sm hover:bg-[var(--color-amber)] hover:text-[var(--color-void)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)]"
              aria-label="Get in touch with AuraSense"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              Get in Touch
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden flex flex-col gap-1.5 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] rounded-sm"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              <span
                className={`block w-5 h-0.5 bg-[var(--color-white)] transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-[var(--color-white)] transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-[var(--color-white)] transition-all duration-300 ${
                  mobileOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-[99] bg-[rgba(5,8,16,0.97)] backdrop-blur-xl border-b border-[var(--color-border)] lg:hidden"
            role="dialog"
            aria-label="Mobile navigation"
          >
            <ul className="container-site py-8 flex flex-col gap-6" role="list">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <button
                    onClick={() => handleNavClick(item.href)}
                    className="font-mono text-[13px] tracking-[2px] uppercase text-[var(--color-gray-2)] hover:text-[var(--color-amber)] transition-colors w-full text-left"
                  >
                    <span className="text-[var(--color-gray-3)] mr-3">
                      0{i + 1}
                    </span>
                    {item.label}
                  </button>
                </motion.li>
              ))}
              <li>
                <button
                  onClick={() => handleNavClick("#contact")}
                  className="w-full py-3 border border-[var(--color-amber-border)] text-[var(--color-amber)] font-mono text-[12px] tracking-[2px] uppercase rounded-sm hover:bg-[var(--color-amber)] hover:text-[var(--color-void)] transition-all duration-300 mt-4"
                >
                  Get in Touch
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
