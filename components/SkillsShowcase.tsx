"use client";

import { useEffect, useState } from "react";
import { Stack, skillGroups } from "./Stack";

export default function SkillsShowcase() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const count = skillGroups.length;
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() { setPlaying(!motion.matches); }
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (!playing || hovered) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % count), 4800);
    return () => window.clearInterval(timer);
  }, [playing, hovered, count]);
  function select(index: number) {
    setPlaying(false);
    setActive((index + count) % count);
  }

  return (
    <section id="stack" className="section skill-showcase" aria-labelledby="stack-title">
      <p className="eyebrow studio-label">Toolbox</p>
      <h2 id="stack-title" className="display">Skills<span>.</span></h2>
      <div className="skill-console">
        <div className="skill-controls" aria-label="Skills carousel controls">
          {skillGroups.map(({title}, index) => (
            <button key={title} type="button" aria-controls={"skill-panel-" + index}
              aria-pressed={index === active} onClick={() => select(index)}>{title}</button>
          ))}
        </div>
        <div className="skill-stage" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} aria-live={playing ? "off" : "polite"}>
          {skillGroups.map(({title,tools}, index) => (
            <div key={title} id={"skill-panel-" + index} hidden={index !== active} className="skill-panel">
              <p className="eyebrow">Toolbox / {String(index + 1).padStart(2,"0")}</p>
              <h3>{title}</h3>
              <Stack tools={tools} />
            </div>
          ))}
        </div>
        <div className="skill-transport">
          <button type="button" aria-label="Previous skills category" onClick={() => select(active - 1)}>←</button>
          <button type="button" onClick={() => setPlaying((value) => !value)}>{playing ? "Pause rotation" : "Play rotation"}</button>
          <button type="button" aria-label="Next skills category" onClick={() => select(active + 1)}>→</button>
        </div>
      </div>
    </section>
  );
}
