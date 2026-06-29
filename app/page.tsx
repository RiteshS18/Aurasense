"use client";

import { useEffect } from "react";
import { Nav } from "@/components/navigation/Nav";
import { HeroSection } from "@/components/hero/HeroSection";
import { IndustrySection } from "@/components/industry/IndustrySection";
import { ServicesSection } from "@/components/services/ServicesSection";
import { ProcessSection } from "@/components/process/ProcessSection";
import { PortfolioSection } from "@/components/portfolio/PortfolioSection";
import { AboutSection } from "@/components/about/AboutSection";
import { ContactSection } from "@/components/contact/ContactSection";
import { Footer } from "@/components/footer/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  // Initialize Lenis smooth scroll
  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lenis: any = null;

    const initLenis = async () => {
      try {
        const Lenis = (await import("lenis")).default;
        lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: "vertical",
          gestureOrientation: "vertical",
          smoothWheel: true,
          touchMultiplier: 2,
        });

        const raf = (time: number) => {
          lenis?.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      } catch {
        // Lenis optional — site functions without it
      }
    };

    initLenis();

    return () => {
      lenis?.destroy();
    };
  }, []);

  return (
    <main>
      {/* Fixed UI */}
      <ScrollProgress />
      <Nav />

      {/* Cinematic chapters */}
      <HeroSection />
      <IndustrySection />
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
