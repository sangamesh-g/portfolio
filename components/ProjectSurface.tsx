"use client";

import type { PointerEvent, ReactNode } from "react";

export function ProjectSurface({ children, theme, featured, titleId }: {
  children: ReactNode;
  theme: string;
  featured: boolean;
  titleId: string;
}) {
  function position(event: PointerEvent<HTMLElement>) {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--pointer-x", (event.clientX - bounds.left) + "px");
    card.style.setProperty("--pointer-y", (event.clientY - bounds.top) + "px");
  }

  function release(event: PointerEvent<HTMLElement>) {
    delete event.currentTarget.dataset.pressed;
  }

  return (
    <article
      className={"project-showcase-card theme-" + theme + (featured ? " project-featured" : "")}
      aria-labelledby={titleId}
      onPointerMove={event => { if (event.pointerType === "mouse") position(event); }}
      onPointerDown={event => {
        if (!event.isPrimary || event.button !== 0) return;
        position(event);
        event.currentTarget.dataset.pressed = "true";
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={release}
    >
      {children}
    </article>
  );
}
