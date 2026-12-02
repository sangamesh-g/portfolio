import { document, projects, profiles } from "../lib/content";
import { Diagram } from "../components/Diagram";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">
            <i /> Open to internships
          </p>
          <h1>
            Sangamesh
            <br />
            <em>Gulle.</em>
          </h1>
          <h2>Backend & AI Engineer</h2>
          <p className="intro">
            I build Python services that connect code, data and AI. My work
            spans repository search, reviewable agent workflows and healthcare
            scheduling.
          </p>
          <div className="actions">
            <a className="primary" href="#work">
              Explore my work ↓
            </a>
            <a className="secondary" href={profiles.resume}>
              View résumé ↗
            </a>
          </div>
          <div className="social">
            <a href={profiles.github}>GitHub ↗</a>
            <a href={profiles.linkedin}>LinkedIn ↗</a>
            <a href={profiles.leetcode}>LeetCode ↗</a>
          </div>
        </div>
        <figure className="portrait">
          <div className="portrait-frame">
            <span className="corner tl" />
            <span className="corner br" />
            <img
              src="/media/portrait.jpg"
              alt="Sangamesh Gulle"
              fetchPriority="high"
              width="400"
              height="530"
            />
          </div>
          <figcaption>
            <span>HYDERABAD, IN</span>
            <span>CSE · CLASS OF 2027</span>
          </figcaption>
        </figure>
      </section>
      <section id="work" className="section">
        <p className="eyebrow">Project index</p>
        <h2 className="display">
          Selected work<span>.</span>
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const info = document(p.slug);
            return (
              <a
                className="workcard"
                key={p.slug}
                href={"/work/" + p.slug + "/"}
              >
                <div className={"plate tone" + i}>
                  <span className="stamp">{p.area}</span>
                  <Diagram clinical={i === 1} />
                </div>
                <div className="cardbody">
                  <p className="eyebrow">{p.status}</p>
                  <h3>
                    {info.title} <span>↗</span>
                  </h3>
                  <p>{info.description}</p>
                  <small>{p.stack}</small>
                </div>
              </a>
            );
          })}
        </div>
      </section>
      <section className="section split">
        <div>
          <p className="eyebrow">Engineering notebook</p>
          <h2 className="display">
            Inside the
            <br />
            request<span>.</span>
          </h2>
        </div>
        <div>
          <p className="intro">
            What happens when exact search and semantic search disagree? What
            changes when indexing moves to a worker?
          </p>
          <a className="textlink" href="/notebook/">
            Explore the interactive notebook →
          </a>
        </div>
      </section>
      <section className="section split">
        <div>
          <p className="eyebrow">Background</p>
          <h2 className="display">
            Beyond the code<span>.</span>
          </h2>
        </div>
        <div>
          <p className="intro">
            I study Data Science at Malla Reddy College of Engineering.
            Alongside project work, I’ve helped interns resolve technical
            questions during Summer of AI and competed in college hackathons.
          </p>
          <a className="textlink" href="/profile/">
            Experience and credentials →
          </a>
        </div>
      </section>
    </>
  );
}
