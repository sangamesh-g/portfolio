import { projects } from "../lib/content";
import captures from "../content/project-captures.json";
import { Diagram } from "./Diagram";

export default function Projects() {
  return (
    <section className="projects" id="work">
      <h2>Projects</h2>
      {projects.map((project, index) => {
        const images = captures[project.slug as keyof typeof captures];
        const labels = [project.stack.slice(0, 3).join(" / "), ...project.flow.slice(0, 2)];
        return (
          <article className="stack-card" key={project.slug} style={{ top: 24 + index * 28 }}>
            <div className="card-head">
              <strong>0{index + 1}</strong>
              <div>
                <small>{project.area}</small>
                <h3>{project.title}</h3>
                {project.slug === "mediqwik" && <p>{project.summary}</p>}
              </div>
              <div className="project-actions">
                <a className="ghost" href={"/work/" + project.slug + "/"}>Know more ↗</a>
                <a className="ghost" href={project.repository.url}
                  aria-label={project.title + " — " + project.repository.label}>
                  {project.repository.label} ↗
                </a>
              </div>
            </div>
            <div className="gallery">
              {labels.map((label, slot) => {
                const capture = images.length === 3 ? images[slot] : slot === 2 ? images[0] : undefined;
                return (
                  <figure key={label} className={images.length === 3 ? "gallery-infographic" : undefined}>
                    {capture ? (
                      <img src={capture.src} alt={capture.label} decoding="async" />
                    ) : (
                      <div className="project-gallery-art">
                        {slot === 1 && project.slug !== "mws" ? (
                          <Diagram clinical={project.slug === "mediqwik"} />
                        ) : (
                          <p>{(slot === 0 ? project.stack.slice(0, 3) : project.flow.slice(0, 3)).join(" · ")}</p>
                        )}
                      </div>
                    )}
                    <figcaption>{images.length === 3 ? capture?.label : label}</figcaption>
                  </figure>
                );
              })}
            </div>
          </article>
        );
      })}
    </section>
  );
}





