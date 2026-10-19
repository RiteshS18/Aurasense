import Image from "next/image";
import { siteConfig } from "@/content/site-content";

const capabilities = ["AI", "Automation", "IoT", "Embedded", "Robotics", "Edge"];

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[2px] text-[var(--color-highlight)]">
      <span className="h-0.5 w-3 bg-[var(--color-highlight)]" aria-hidden="true" />
      {children}
    </h3>
  );
}

function ContactRow({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-overlay)] text-[#5B3FA6]"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="pt-1.5 text-sm leading-relaxed text-[var(--color-gray-2)]">
        {children}
      </div>
    </li>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      role="contentinfo"
      className="relative border-t border-[var(--color-border)] bg-white"
    >
      <div
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5B3FA6] to-transparent opacity-20"
        aria-hidden="true"
      />

      <div
        className="mx-auto w-full max-w-6xl"
        style={{ padding: "4rem 1.5rem 2rem" }}
      >
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Brand */}
          <div className="flex max-w-md flex-col gap-5">
            <div className="flex items-center gap-3">
              <Image
                src="/logo-clean.png"
                alt="AuraSense Logo"
                width={44}
                height={44}
                className="h-11 w-11 flex-shrink-0 object-contain"
              />
              <div className="flex flex-col justify-center gap-1">
                <span className="text-2xl font-bold leading-none tracking-wide text-[var(--color-text)]">
                  AuraSense
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase leading-none tracking-[3px] text-[#5B3FA6]">
                  Technologies
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[var(--color-gray-2)]">
              Engineering bespoke automation systems, from discovery to
              deployment.
            </p>

            <p className="font-mono text-[11px] font-semibold italic tracking-[1.5px] text-[var(--color-highlight)]">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6 md:items-start lg:pl-16">
            <ColumnTitle>Contact</ColumnTitle>

            <ul className="flex flex-col gap-4">
              <ContactRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                }
              >
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="break-all font-medium text-[var(--color-text)] transition-colors hover:text-[#5B3FA6]"
                >
                  {siteConfig.email}
                </a>
              </ContactRow>

              <ContactRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                }
              >
                {siteConfig.location}
              </ContactRow>

              <ContactRow
                icon={
                  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                }
              >
                {siteConfig.registration}
              </ContactRow>
            </ul>

            <ul className="flex flex-wrap gap-2" aria-label="Capabilities">
              {capabilities.map((cap) => (
                <li
                  key={cap}
                  className="rounded-full border border-[var(--color-border)] bg-[var(--color-void)] font-mono text-[10px] font-medium tracking-[1px] text-[var(--color-gray-2)]"
                  style={{ padding: "0.35rem 0.85rem" }}
                >
                  {cap}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-border)] sm:flex-row"
          style={{ paddingTop: "1.5rem" }}
        >
          <p className="font-mono text-[11px] tracking-[1px] text-[var(--color-gray-2)]">
            © {currentYear} AuraSense Technologies. All rights reserved.
          </p>
          <p className="font-mono text-[11px] italic tracking-[1px] text-[var(--color-gray-2)]">
            Automation. Intelligence. Delivered.
          </p>
        </div>
      </div>
    </footer>
  );
}