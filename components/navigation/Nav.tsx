"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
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
            ? "bg-[rgba(245,241,251,0.94)] backdrop-blur-xl border-b border-[var(--color-border)] shadow-sm shadow-[rgba(91,63,166,0.05)]"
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
            <div className="relative w-11 h-11 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo-clean.png"
                alt="AuraSense Logo"
                width={44}
                height={44}
                className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(91,63,166,0.18)]"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-sans font-bold text-2xl tracking-[1px] text-[var(--color-text)] group-hover:text-[var(--color-amber)] transition-colors duration-300 leading-none">
                AuraSense
              </span>
              <span className="block font-mono text-[10px] tracking-[3px] text-[var(--color-amber)] uppercase mt-1 leading-none font-semibold">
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
                      : "text-[var(--color-gray-2)] hover:text-[var(--color-text)]"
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
              className="hidden lg:flex items-center gap-2.5 px-6 py-2.5 font-sans font-semibold text-[13px] tracking-wide rounded-full shadow-[0_4px_16px_rgba(91,63,166,0.25)] hover:shadow-[0_6px_22px_rgba(91,63,166,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] hover:-translate-y-0.5 active:translate-y-0"
              style={{ backgroundColor: "#5B3FA6", color: "#FFFFFF" }}
              aria-label="Get in touch with AuraSense"
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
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
                className={`block w-5 h-0.5 bg-[var(--color-text)] transition-all duration-300 ${
                  mobileOpen ? "rotate-45 translate-y-2" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-[var(--color-text)] transition-all duration-300 ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-[var(--color-text)] transition-all duration-300 ${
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
            className="fixed top-16 left-0 right-0 z-[99] bg-[rgba(255,255,255,0.98)] backdrop-blur-xl border-b border-[var(--color-border)] shadow-xl lg:hidden"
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
                  className="w-full py-3.5 font-sans font-semibold text-[14px] tracking-wide rounded-xl shadow-md transition-all duration-300 mt-4 active:scale-95"
                  style={{ backgroundColor: "#5B3FA6", color: "#FFFFFF" }}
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
