import type { projects } from "../lib/content";
import { Stack } from "./Stack";

export function ProjectEntry({ project, heading: Heading = "h3" }: {
  project: (typeof projects)[number];
  heading?: "h1" | "h3";
}) {
  const tools = project.stack.map((name) => {
    if (project.slug === "mediqwik" && name === "SQLite") return "SQLite (local)";
    if (project.slug === "mediqwik" && name === "Django Channels") return "Django Channels / WebSockets";
    if (project.slug === "mws" && name === "JWT") return "JWT (RS256)";
    return name;
  });
  return (
    <article aria-labelledby={project.slug + "-title"} className="project-entry">
      <div className="project-overview">
        <figure className={"project-cover project-cover--" + project.slug}>
          <figcaption>{project.slug === "mediqwik" ? "Platform features" : "How it works"}</figcaption>
          <ol className="project-flow">
            {project.flow.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{step}</li>)}
          </ol>
        </figure>
        <p className="eyebrow">{project.area}</p>
        <Heading id={project.slug + "-title"}>{project.title}</Heading>
        <p className="project-summary">{project.summary}</p>
        <a className="ghost" href={project.repository.url}>{project.repository.label} ↗</a>
        <p className="project-subhead">Tech stack</p>
        <Stack tools={tools} />
      </div>
      <div className="project-build">
        <p className="project-subhead">What I implemented</p>
        <dl className="project-implementation">
          {project.implementation.map(([label, detail]) => <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>)}
        </dl>
        <div className="project-decision">
          <p className="project-subhead">Why I designed it this way</p>
          <p>{project.decision}</p>
        </div>
      </div>
    </article>
  );
}

