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
    "Python backend and AI engineering portfolio of Sangamesh Gulle. Explore repository retrieval, Django healthcare workflows and interactive system design notes.",
  openGraph: {
    type: "website",
    siteName: "Sangamesh Gulle · Engineering portfolio",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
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
              <a href="/#work">Work</a>
              <a href="/notebook/">Notebook</a>
              <a href="/profile/">Profile</a>
              <a className="contact" href={"mailto:" + profiles.email}>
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
