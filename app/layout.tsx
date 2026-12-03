import "./portfolio.css";
import "./projects.css";
import type { Metadata } from "next";
import { domain, profiles } from "../lib/content";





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
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Kanit:wght@300;400;500;600;700;800;900&amp;display=swap"/></head><body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <header><nav aria-label="Main navigation"><a href="/#about">About</a><a href="/#expertise">Expertise</a><a href="/#work">Projects</a><a href="/#contact">Contact</a></nav></header>
        <main id="main" className="wrap">
          {children}
        </main>
        <footer className="wrap"><a href={profiles.resume}>Résumé ↗</a><a href={profiles.github}>GitHub ↗</a><a href={profiles.linkedin}>LinkedIn ↗</a><a href="/#leetcode">LeetCode</a><a href="/notebook/">Notebook</a>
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



