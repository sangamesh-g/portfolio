import { projects } from "../lib/content";

const questions = [
  "How do you find code when you only remember what it does?",
  "How do you keep an appointment and its slot in sync?",
  "How do independently running services trust the same sign-in?",
];

export default function WorkShowcase() {
  return (
    <>
      <section id="work" className="section studio-projects" aria-labelledby="work-title">
        <p className="eyebrow studio-label">Selected builds</p>
        <h2 id="work-title" className="display">Projects<span>.</span></h2>
        <p className="project-section-intro">Three builds that show how I design and implement Python systems, from code search to booking transactions and service-to-service authentication.</p>
        <div className="studio-project-grid">
          {projects.map((project, index) => (
            <article className="studio-project" key={project.slug}>
              <a className="studio-project-link" href={"/work/" + project.slug + "/"} aria-labelledby={project.slug + "-gallery-title"}>
                <figure className={"project-cover project-cover--" + project.slug}>
                  <div className="studio-cover-head"><span aria-hidden="true">● ● ●</span><span>Build {String(index + 1).padStart(2,"0")}</span></div>
                  <figcaption>How it works</figcaption>
                  <ol className="project-flow">
                    {project.flow.map((step, i) => <li key={step}><span aria-hidden="true">{i + 1}</span>{step}</li>)}
                  </ol>
                </figure>
                <p className="eyebrow">{project.area}</p>
                <h3 id={project.slug + "-gallery-title"}>{project.title}<span aria-hidden="true">↗</span></h3>
              </a>
              <p className="project-question">{questions[index]}</p>
              <p>{project.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
