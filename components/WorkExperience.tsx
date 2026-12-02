import StudentTribe from "./StudentTribe";

export default function WorkExperience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" className="display">Work Experience<span>.</span></h2>
      <div className="experience-list">
        <article className="experience-panel" aria-labelledby="swecha-title">
          <div>
            <h3 id="swecha-title">Swecha / VISWAM.AI</h3>
            <p className="experience-role">Tech Lead Intern · Summer of AI</p>
            <p className="experience-date">May–July 2025 · Completed</p>
            <ul className="ownership">
              <li>Helped interns resolve technical questions during the eight-week program.</li>
              <li>Supported the program’s day-to-day execution.</li>
            </ul>
          </div>
          <div className="experience-evidence">
            <h4>Completion certificate</h4>
            <p><a className="textlink" href="/media/summer-of-ai.jpg">View Summer of AI certificate</a></p>
          </div>
        </article>
        <StudentTribe />
      </div>
    </section>
  );
}
