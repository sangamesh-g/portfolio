import type { Metadata } from "next";
import { domain, profiles } from "../lib/content";
import "./style.css";
export const metadata: Metadata = {
  metadataBase: domain ? new URL(domain) : undefined,
  title: {
    default: "Sangamesh Gulle — Backend & AI Engineer",
    template: "%s | Sangamesh Gulle",
  },
  description:
    "Python backend and AI engineering portfolio of Sangamesh Gulle. See the Python APIs, repository search, and appointment booking workflows he built.",
  openGraph: {
    type: "website",
    siteName: "Sangamesh Gulle · Engineering portfolio",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // Dark Reader may add attributes to the root before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header>
          <div className="wrap nav">
            <a href="/" className="brand">
              <span className="monogram">sg</span>Sangamesh Gulle
            </a>
            <nav aria-label="Main navigation">
              <a href="/#about">About</a>
              <a href="/#stack">Skills</a>
              <a href="/#experience">Experience</a>
              <a href="/#work">Projects</a>
              <a className="contact" href="/#contact">
                Contact ↗
              </a>
            </nav>
          </div>
        </header>
        <main id="main" className="wrap">
          {children}
        </main>
        <footer className="wrap">
          <div>
            <strong>Sangamesh Gulle</strong>
            <p>Backend & AI engineering · Hyderabad, India</p>
          </div>
          <a href={"mailto:" + profiles.email}>{profiles.email} ↗</a>
        </footer>
      </body>
    </html>
  );
}
