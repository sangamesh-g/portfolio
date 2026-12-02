import { document, projects, profiles } from "../lib/content";
import { Stack, skillGroups } from "../components/Stack";
import ContactBlock from "../components/ContactBlock";

export default function Home() {
  return (
    <>
      <section className="hero quick-hero">
        <div>
          <p className="eyebrow">Final-year CSE (Data Science) · Hyderabad</p>
          <h1>Sangamesh <em>Gulle</em></h1>
          <h2>Python Backend &amp; AI Engineer</h2>
          <p className="intro">I build Python APIs, code search tools, and backend systems for workflows like appointment booking.</p>
          <div className="actions">
            <a className="primary" href="#work">See what I built</a>
            <a className="secondary" href={profiles.resume}>View résumé</a>
            <a href={profiles.github}>GitHub</a>
            <a href={profiles.linkedin}>LinkedIn</a>
          </div>
        </div>
        <img className="quick-portrait" src="/media/portrait.jpg" width="400" height="530" alt="Sangamesh Gulle" />
      </section>
      <section id="work" className="section" aria-labelledby="work-title">
        <h2 id="work-title" className="display">Selected work<span>.</span></h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => {
            const info = document(p.slug);
            return (
              <article className="workcard cardbody ownership-card" key={p.slug}>
                <p className="eyebrow">{p.status}</p>
                <h3><a href={"/work/" + p.slug + "/"}>{info.title}</a></h3>
                <p>{info.description}</p>
                <h4>What I built</h4>
                <ul className="ownership">{p.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
                <Stack tools={p.stack} />
                <a className="textlink" href={"/work/" + p.slug + "/"} aria-label={"Read the " + info.title + " case study"}>Read the case study →</a>
              </article>
            );
          })}
        </div>
        <details className="small-work">
          <summary>Also built: Micro Webservice Practice (MWS)</summary>
          <p>I built a Django service that issues sign-in tokens and two Python services that check those tokens before forwarding requests.</p>
          <Stack tools={["Python", "Django", "Django REST Framework", "FastAPI", "SQLite", "JWT"]} />
        </details>
      </section>
      <section className="section" id="experience" aria-labelledby="experience-title">
        <h2 id="experience-title" className="display">Experience<span>.</span></h2>
        <h3>Student Tribe · Junior Python Backend Developer Intern</h3>
        <p className="intro">Dec 2025 – Jan 2026. I built Django REST APIs and added background jobs with Celery and Redis.</p>
        <a className="textlink" href="/profile/">Education, internships &amp; achievements →</a>
      </section>
      <section className="section" id="stack" aria-labelledby="stack-title">
        <h2 id="stack-title" className="display">Tech stack<span>.</span></h2>
        <div className="stack-groups">
          {skillGroups.map(({ title, tools }) => <div key={title}><h3>{title}</h3><Stack tools={tools} /></div>)}
        </div>
      </section>
      <ContactBlock />
    </>
  );
}
