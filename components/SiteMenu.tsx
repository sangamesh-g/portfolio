"use client";

import { useRef } from "react";

const links = [
  ["About", "/#about"],
  ["Work", "/#experience"],
  ["Projects", "/#work"],
  ["Skills", "/#stack"],
  ["Achievements", "/#certificates"],
  ["Contact", "/#contact"],
];

export default function SiteMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const trigger = useRef<HTMLElement>(null);
  return (
    <details className="site-menu" ref={menu} onKeyDown={(event) => {
      if (event.key === "Escape" && menu.current?.open) {
        menu.current.open = false;
        trigger.current?.focus();
      }
    }}>
      <summary ref={trigger} aria-label="Navigation menu">
        <span className="menu-bars" aria-hidden="true"><i /><i /><i /></span>
      </summary>
      <nav aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a href={href} key={label} onClick={() => { if (menu.current) menu.current.open = false; }}>
            {label}<span aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>
    </details>
  );
}
