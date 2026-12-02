import { Stack } from "./Stack";

export default function StudentTribe() {
  return (
    <article className="experience-panel" aria-labelledby="student-tribe-title">
        <div>
          <h3 id="student-tribe-title">Student Tribe</h3>
          <p className="experience-role">Junior Python Backend Developer Intern</p>
          <p className="experience-date">December 2025 – January 2026 · On-site</p>
          <h4>What I worked on</h4>
          <ul className="ownership">
            <li>Built Django REST API endpoints and supported authentication and permissions.</li>
            <li>Added background jobs with Celery and Redis.</li>
            <li>Worked on search in task creation and standardized form styling.</li>
          </ul>
          <Stack tools={["Python", "Django", "Django REST Framework", "Celery", "Redis"]} />
        </div>
        <div className="experience-evidence">
          <h4>Offer letter</h4>
          <p>Student Tribe offered me a Junior Python Backend Developer role with an on-site joining date of <time dateTime="2025-12-09">9 December 2025</time>.</p>
          <h4>Work evidence</h4>
          <p>My December commits show changes to search and forms. A January screenshot shows a pull request merged into the team’s main branch.</p>
        </div>
    </article>
  );
}
