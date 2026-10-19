"use client";

import { motion } from "framer-motion";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";
import { BlueprintGrid } from "@/components/ui/BlueprintGrid";

const ease = [0.16, 1, 0.3, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { delay, duration: 0.8, ease },
});

const whatWeDo = [
  {
    index: "01",
    title: "End-to-End Product Development",
    description:
      "We take projects from the initial idea and design stage through engineering, prototyping, system integration, testing, and final product deployment.",
  },
  {
    index: "02",
    title: "Electronic Automation Solutions",
    description:
      "Our expertise helps businesses improve operational efficiency, reliability, accuracy, and control through innovative, customized engineering solutions.",
  },
  {
    index: "03",
    title: "Embedded Electronics & AI Integration",
    description:
      "We combine embedded electronics, intelligent control systems, and AI to build smarter, more adaptive products that can analyze information and support increasingly autonomous operation.",
  },
  {
    index: "04",
    title: "Installation & Lifetime Technical Support",
    description:
      "We assist with installation, commissioning, troubleshooting, maintenance, remote diagnostics, and support throughout the product's operational life, subject to the applicable service agreement.",
  },
];

const approach = [
  { step: "Understand", text: "Identify customer needs, challenges, and technical requirements." },
  { step: "Design", text: "Develop the right electronic, embedded, and automation architecture." },
  { step: "Build", text: "Engineer and integrate the necessary hardware, software, and control systems." },
  { step: "Deploy", text: "Support installation, testing, commissioning, and successful implementation." },
  { step: "Support & Evolve", text: "Provide ongoing assistance and explore improvements as needs and technologies change." },
];

const whyUs = [
  { title: "Complete Solutions", text: "One engineering partner from concept to deployment." },
  { title: "Engineering Expertise", text: "A multidisciplinary team of engineers and management professionals." },
  { title: "Future-Ready Technology", text: "A commitment to integrating AI with embedded electronics." },
  { title: "Customer-Focused Development", text: "Solutions designed around practical requirements and applications." },
  { title: "Long-Term Partnership", text: "Continued technical support beyond installation and delivery." },
];

function Card({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      {...fadeUp(delay)}
      className={`group relative rounded-2xl border border-[var(--color-border)] bg-white p-7 shadow-sm transition-all duration-500 hover:border-[var(--color-amber)] hover:shadow-lg ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-base relative bg-[var(--color-abyss)]"
      aria-label="About Us"
    >
      <BlueprintGrid opacity={0.4} size="coarse" />

      <div className="container-site relative z-10 flex flex-col gap-24 lg:gap-32">
        {/* ───────── WHO WE ARE ───────── */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col gap-8">
            <SectionEyebrow label="Who We Are" />

            <motion.h2
              {...fadeUp()}
              className="headline-lg text-[var(--color-text)]"
            >
              ENGINEERING
              <br />
              INTELLIGENT
              <br />
              <span className="text-[#5B3FA6]">
                AUTOMATION.
              </span>
            </motion.h2>

            <motion.p
              {...fadeUp(0.1)}
              className="font-condensed text-xl font-bold leading-snug text-[var(--color-amber)]"
            >
              Engineering Intelligent Automation for the Future
            </motion.p>
          </div>

          <div className="flex flex-col gap-6 text-[var(--color-gray-2)]">
            <motion.p {...fadeUp(0.1)} className="text-lg leading-relaxed">
              Based in{" "}
              <strong className="font-semibold text-[var(--color-text)]">
                Bengaluru
              </strong>
              , we are an established technology and engineering company
              specializing in electronic automation, embedded systems, and
              intelligent product development. Our team of skilled engineers
              and management professionals transforms ideas into reliable,
              practical, and future-ready solutions.
            </motion.p>

            <motion.p {...fadeUp(0.2)} className="text-base leading-relaxed">
              We support our customers throughout the entire product journey —
              from initial concept and system design to development,
              manufacturing coordination, installation, commissioning, and
              ongoing technical support.
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="text-base leading-relaxed">
              Great engineering goes beyond building a product. It means
              delivering a complete solution that performs reliably, evolves
              with technology, and continues to create value throughout its
              operational life.
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-3">
              {["Electronic Automation", "Embedded Systems", "AI Integration", "Bengaluru"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[1.5px] text-[var(--color-gray-2)] shadow-sm"
                  >
                    {badge}
                  </span>
                )
              )}
            </motion.div>
          </div>
        </div>

        {/* ───────── WHAT WE DO ───────── */}
        <div className="flex flex-col gap-10">
          <SectionEyebrow label="What We Do" />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {whatWeDo.map((item, i) => (
              <Card key={item.title} delay={i * 0.1}>
                <div className="flex gap-6">
                  <div className="w-1 flex-shrink-0 rounded-full bg-[var(--color-amber)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="flex flex-col gap-3">
                    <span className="font-condensed text-3xl font-black leading-none text-[var(--color-amber)]">
                      {item.index}
                    </span>
                    <h3 className="text-base font-semibold text-[var(--color-text)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-gray-2)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ───────── OUR APPROACH ───────── */}
        <div className="flex flex-col gap-10">
          <SectionEyebrow label="Our Approach" />

          <motion.p
            {...fadeUp()}
            className="max-w-2xl text-lg leading-relaxed text-[var(--color-gray-2)]"
          >
            We bring engineering expertise and practical problem-solving
            together to deliver solutions tailored to real-world requirements.
          </motion.p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {approach.map((item, i) => (
              <Card key={item.step} delay={i * 0.08} className="!p-6">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[10px] font-semibold tracking-[2px] text-[var(--color-highlight)]">
                    STEP {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-condensed text-2xl font-black leading-none text-[var(--color-amber)]">
                    {item.step}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--color-gray-2)]">
                    {item.text}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ───────── VISION & MISSION ───────── */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {[
            {
              label: "OUR VISION",
              text: "To become a trusted engineering partner for intelligent automation and embedded technology, creating innovative products that combine dependable electronics with the possibilities of Artificial Intelligence.",
            },
            {
              label: "OUR MISSION",
              text: "To deliver complete, reliable, and innovative engineering solutions by combining electronic automation, embedded systems, AI-driven intelligence, and long-term customer support.",
            },
          ].map((item, i) => (
            <Card key={item.label} delay={i * 0.12} className="!p-8">
              <div className="flex flex-col gap-4">
                <span className="w-fit rounded-md border border-[#9A5A1A]/20 bg-[#9A5A1A]/10 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[2px] text-[var(--color-highlight)]">
                  {item.label}
                </span>
                <p className="font-condensed text-xl font-bold leading-snug text-[var(--color-amber)]">
                  {item.text}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* ───────── WHY CHOOSE US ───────── */}
        <div className="flex flex-col gap-10">
          <SectionEyebrow label="Why Choose Us" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyUs.map((item, i) => (
              <Card key={item.title} delay={i * 0.08} className="!p-6">
                <div className="flex gap-5">
                  <div className="w-1 flex-shrink-0 rounded-full bg-[var(--color-amber)] opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="flex flex-col gap-2">
                    <h3 className="text-base font-semibold text-[var(--color-text)]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-gray-2)]">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* ───────── CLOSING ───────── */}
        <motion.div
          {...fadeUp()}
          className="flex flex-col items-start gap-6 rounded-2xl border border-[var(--color-border)] bg-white p-8 shadow-sm md:p-12"
        >
          <h2 className="headline-lg text-[var(--color-text)]">
            BUILDING SMARTER
            <br />
            <span className="text-[#5B3FA6]">
              SOLUTIONS, TOGETHER.
            </span>
          </h2>

          <p className="max-w-3xl text-base leading-relaxed text-[var(--color-gray-2)]">
            We see every project as an opportunity to combine engineering
            excellence with meaningful innovation. By bringing together
            electronic automation, embedded intelligence, and AI-enabled
            technologies, we are working toward a future where products are
            smarter, systems are more efficient, and technology delivers
            lasting value.
          </p>

          <p className="font-condensed text-xl font-bold leading-snug text-[var(--color-amber)]">
            From the first idea to complete implementation — and beyond — we
            engineer solutions for today and tomorrow.
          </p>

          <a
            href="#contact"
            className="rounded-full bg-[var(--color-amber)] px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-300 hover:-translate-y-0.5"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}