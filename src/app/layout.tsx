import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "ReFlow — Autonomous Browser Automation & RPA Platform",
    template: "%s | ReFlow",
  },
  description:
    "Record a repetitive browser task once in Chrome and replay it whenever the work comes back. ReFlow reads the table or cards on the page and produces a spreadsheet — and when a selector breaks, it falls back to a confidence-scored match against the recorded element.",
  keywords: [
    "browser automation",
    "RPA",
    "Chrome automation",
    "workflow capture",
    "invoice download automation",
    "portal export automation",
    "local automation runner",
    "no-code browser RPA",
  ],
  authors: [{ name: "ReFlow Engineering" }],
  creator: "ReFlow",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "ReFlow — Autonomous Browser Automation & RPA Platform",
    description:
      "Record once in Chrome, replay whenever. ReFlow turns portals without a download button into a spreadsheet you can actually use.",
    siteName: "ReFlow",
  },
  twitter: {
    card: "summary_large_image",
    title: "ReFlow — Autonomous Browser Automation & RPA Platform",
    description:
      "Record once in Chrome, replay whenever. ReFlow turns portals without a download button into a spreadsheet you can actually use.",
    creator: "@reflow_app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#050505] text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-50 px-4 py-2 bg-white text-zinc-950 font-mono text-xs font-bold rounded-full shadow-2xl border border-white/20 ring-2 ring-cyan-400"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
