import { projects, profiles } from "../lib/content";
import { Stack, skillGroups } from "../components/Stack";
import ContactBlock from "../components/ContactBlock";
import Certificates from "../components/Certificates";
import WorkExperience from "../components/WorkExperience";
import { ProjectEntry } from "../components/ProjectEntry";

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
            <a className="primary" href="#about">Get to know me</a>
            <a className="secondary" href={profiles.resume}>View résumé</a>
            <a href={profiles.github}>GitHub</a>
            <a href={profiles.linkedin}>LinkedIn</a>
          </div>
        </div>
        <img className="quick-portrait" src="/media/portrait.jpg" width="400" height="530" alt="Sangamesh Gulle" />
      </section>
      <section className="section" id="about" aria-labelledby="about-title">
        <h2 id="about-title" className="display">About me<span>.</span></h2>
        <div className="split">
          <div>
            <h3>Background</h3>
            <p className="intro">I’m a final-year student in Hyderabad. I started with Django and moved into Python API development, background jobs, and AI tools that can search and explain code. I’m looking for entry-level backend and AI engineering roles.</p>
          </div>
          <div>
            <h3>Education</h3>
            <p className="intro"><strong>Malla Reddy College of Engineering</strong><br />B.Tech in Computer Science and Engineering (Data Science)<br />Hyderabad · Expected May 2027</p>
            <a className="textlink" href="/profile/">More about me and my achievements →</a>
          </div>
        </div>
      </section>
      <section className="section" id="stack" aria-labelledby="stack-title">
        <h2 id="stack-title" className="display">Tech stack<span>.</span></h2>
        <div className="stack-groups">
          {skillGroups.map(({ title, tools }) => <div key={title}><h3>{title}</h3><Stack tools={tools} /></div>)}
        </div>
      </section>
      <WorkExperience />
      <section id="work" className="section" aria-labelledby="work-title">
        <h2 id="work-title" className="display">Projects<span>.</span></h2>
        <p className="project-section-intro">Three builds that show how I design and implement Python systems, from code search to booking transactions and service-to-service authentication.</p>
        <div className="project-list">
          {projects.map((project) => <ProjectEntry key={project.slug} project={project} />)}
        </div>
      </section>
      <Certificates />
      <ContactBlock />
    </>
  );
}
