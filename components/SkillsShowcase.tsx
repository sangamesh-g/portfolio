"use client";

import { useState } from "react";
import { Stack, skillGroups } from "./Stack";

export default function SkillsShowcase() {
  const [paused, setPaused] = useState(false);

  return (
    <section id="stack" className="section skill-showcase" aria-labelledby="stack-title">
      <div className="skills-heading">
        <h2 id="stack-title" className="display">Skills<span>.</span></h2>
        <button type="button" className="skills-pause" aria-controls="skills-grid"
          onClick={() => setPaused(value => !value)}>
          {paused ? "Play motion" : "Pause motion"}
        </button>
      </div>
      <div id="skills-grid" className="skills-grid" data-paused={paused}>
        {skillGroups.map(({ title, tools }, index) => {
          const titleId = "skill-category-" + index;
          return (
            <section className="skills-category" key={title} aria-labelledby={titleId}>
              <h3 id={titleId}>{title}</h3>
              <div className="skills-window" tabIndex={0} aria-labelledby={titleId} role="region">
                <div className="skills-track">
                  <Stack tools={tools} />
                  <div className="skills-loop-copy" aria-hidden="true"><Stack tools={tools} /></div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
