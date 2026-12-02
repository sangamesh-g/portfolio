import { profiles } from "../lib/content";
import ContactBlock from "../components/ContactBlock";
import Certificates from "../components/Certificates";
import WorkExperience from "../components/WorkExperience";
import SkillsShowcase from "../components/SkillsShowcase";
import WorkShowcase from "../components/WorkShowcase";

import Knot from "../components/Knot";
export default function Home() {
  return (
    <>
      <section className="cover" aria-labelledby="hero-title">
        <div className="cover-copy">
          <p className="availability"><i/> Open to opportunities</p>
          <h1 id="hero-title">Sangamesh<br/><em>Gulle<span>.</span></em></h1>
          <p className="cover-role">Python Backend &amp; AI Engineer</p>
          <p className="cover-summary">I build Python APIs, code search tools, and the systems behind appointment booking.</p>
          <div className="cover-actions"><a href="#work">Explore projects <span>↓</span></a><a href={profiles.resume}>Résumé ↗</a></div>
        </div>
        <Knot/>
      </section>
      <div className="cover-strip"><span><i/> Hyderabad, India</span><div><a href={profiles.github}>GitHub ↗</a><a href={profiles.linkedin}>LinkedIn ↗</a></div></div>
      <WorkShowcase />
      <section className="section" id="about" aria-labelledby="about-title">
        <h2 id="about-title" className="display">About me<span>.</span></h2>
        <div className="split"><img className="about-portrait" src="/media/portrait.jpg" width="400" height="530" loading="lazy" alt="Sangamesh Gulle"/>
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

      <SkillsShowcase />
      <Certificates />
      <ContactBlock />
    </>
  );
}


