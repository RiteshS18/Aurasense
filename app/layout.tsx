import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AuraSense Technologies — Automation. Intelligence. Delivered.",
    template: "%s | AuraSense Technologies",
  },
  description:
    "AuraSense Technologies engineers bespoke industrial automation, AI, IoT, and embedded systems — from discovery to deployment. Based in Tamil Nadu, delivering nationwide.",
  keywords: [
    "industrial automation",
    "AI integration",
    "IoT systems",
    "embedded systems",
    "robotics",
    "edge AI",
    "SCADA",
    "Tamil Nadu",
    "Erode",
    "engineering consulting",
    "automation company",
  ],
  authors: [{ name: "AuraSense Technologies" }],
  creator: "AuraSense Technologies",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://aurasense.in",
    siteName: "AuraSense Technologies",
    title: "AuraSense Technologies — Automation. Intelligence. Delivered.",
    description:
      "We engineer bespoke automation systems — from discovery to deployment. AI, Industrial Automation, Robotics, IoT, Embedded Systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AuraSense Technologies",
    description:
      "Engineering bespoke automation systems — AI, IoT, Robotics, Embedded Systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050810",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise antialiased">{children}</body>
    </html>
  );
}
