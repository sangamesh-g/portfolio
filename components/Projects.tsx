import { projects } from "../lib/content";
import { Diagram } from "./Diagram";
import { ProjectSurface } from "./ProjectSurface";
import captures from "../content/project-captures.json";

const details = {
  "agentic-ai-lab": {
    problem: "Finding the right code in an unfamiliar repository takes time, especially when you only know what the code does.",
    status: "Implemented indexing, retrieval, and an approval checkpoint. Resuming approved edits and pushing them remotely still need end-to-end verification.",
    github: "https://github.com/sangamesh-g/agentic-ai-lab",
    githubLabel: "GitHub",
  },
  mediqwik: {
    problem: "Patients and care teams need a shared way to find hospitals, manage appointments, and access records.",
    status: "Healthcare workflow prototype. The symptom-checking integration is experimental.",
    github: "https://github.com/sangamesh-g/mediqwik-ml-backend",
    githubLabel: "ML backend on GitHub",
  },
  mws: {
    problem: "Independent services need to verify the same identity without calling the login service on every request.",
    status: "Backend practice project with sample order and product routes.",
    github: "https://github.com/sangamesh-g/micro-webservice-project",
    githubLabel: "GitHub",
  },
};

export default function Projects() {
  return (
    <section className="projects project-showcase" id="work" aria-labelledby="projects-title">
      <h2 id="projects-title">Projects</h2>
      <div className="project-showcase-grid">
        {projects.map((project, index) => {
          const detail = details[project.slug as keyof typeof details];
          const images = captures[project.slug as keyof typeof captures] as { src: string; label: string }[];
          const titleId = "showcase-" + project.slug;
          return (
            <ProjectSurface key={project.slug} theme={project.slug} featured={index === 0} titleId={titleId}>
              <div className="showcase-media">
                {images.map(({src,label}) => (
                  <figure className="showcase-capture" key={src}>
                    <div><img src={src} alt={label} width="1120" height="720" decoding="async" /></div>
                    <figcaption>{label}</figcaption>
                  </figure>
                ))}
                <figure className="showcase-workflow">
                  <figcaption>{index === 0 ? "Retrieval architecture" : index === 1 ? "Booking workflow" : "Request authentication workflow"}</figcaption>
                  {index < 2 ? <Diagram clinical={index === 1} /> :
                    <ol>{project.flow.map(step => <li key={step}>{step}</li>)}</ol>}
                </figure>
              </div>
              <div className="showcase-copy">
                <p className="eyebrow">{project.area}</p>
                <h3 id={titleId}>{project.title}</h3>
                <p className="showcase-problem">{detail.problem}</p>
                <p>{project.summary}</p>
                <h4>What I built</h4>
                <ul className="showcase-contributions">
                  {project.implementation.map(([label, description]) => <li key={label}><strong>{label}</strong> · {description}</li>)}
                </ul>
                <ul className="showcase-stack" aria-label="Technology stack">
                  {project.stack.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
                <p className="showcase-status">{detail.status}</p>
                <div className="showcase-actions">
                  <a className="ghost" href={"/work/" + project.slug + "/"} aria-label={"Know more about " + project.title}>Know more <span aria-hidden="true">↗</span></a>
                  <a href={detail.github}>{detail.githubLabel} <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </ProjectSurface>
          );
        })}
      </div>
    </section>
  );
}


