import { profiles } from "../lib/content";
import ContactBlock from "../components/ContactBlock";
import Certificates from "../components/Certificates";
import WorkExperience from "../components/WorkExperience";
import SkillsShowcase from "../components/SkillsShowcase";
import WorkShowcase from "../components/WorkShowcase";

export default function Home() {
  return (
    <>
      <section className="hero quick-hero" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="hero-id">
            <img className="quick-portrait" src="/media/portrait.jpg" width="400" height="530" alt="Portrait of Sangamesh Gulle" fetchPriority="high" />
            <h1 id="hero-title">Sangamesh Gulle</h1>
          </div>
          <p className="eyebrow hero-location">Final-year CSE (Data Science) · Hyderabad</p>
          <h2 className="hero-role"><span>Python</span><span>Backend</span><span><b>&amp;</b> AI Engineer</span></h2>
          <p className="intro">I build <strong>Python APIs</strong>, <strong>code search tools</strong>, and backend systems for workflows like <strong>appointment booking</strong>.</p>
          <div className="actions hero-actions">
            <a className="primary" href="#about">Get to know me <span aria-hidden="true">↘</span></a>
            <a className="secondary" href={profiles.resume}>View résumé <span aria-hidden="true">↗</span></a>
            <a className="hero-social" href={profiles.github}>GitHub</a>
            <a className="hero-social" href={profiles.linkedin}>LinkedIn</a>
          </div>
        </div>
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
      <WorkExperience />
      <WorkShowcase />
      <SkillsShowcase />
      <Certificates />
      <ContactBlock />
    </>
  );
}
