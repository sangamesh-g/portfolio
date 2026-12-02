import { projects } from "../lib/content";
import { Stack } from "./Stack";

export function ProjectEntry({ project, heading: Heading = "h3" }: {
  project: (typeof projects)[number];
  heading?: "h1" | "h3";
}) {
  return (
    <article aria-labelledby={project.slug + "-title"} className="project-entry">
      <div className="project-overview">
        <p className="eyebrow">{project.area}</p>
        <Heading id={project.slug + "-title"}>{project.title}</Heading>
        <p className="project-summary">{project.summary}</p>
        <p className="project-subhead">Tech stack</p>
        <Stack tools={project.stack} />
      </div>
      <div className="project-build">
        <p className="project-subhead">How it works</p>
        <ol className="project-flow">
          {project.flow.map((step, index) => <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>)}
        </ol>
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
