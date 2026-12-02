import ContactBlock from "../../components/ContactBlock";
import WorkExperience from "../../components/WorkExperience";
import { document, profiles } from "../../lib/content";
import Certificates from "../../components/Certificates";
import ProfileFeed from "../../components/ProfileFeed";
export const metadata = {
  title: "Profile and credentials",
  description:
    "Education, internships, selected credentials and coding profiles for Sangamesh Gulle.",
};
export default function Profile() {
  const d = document("profile");
  return (
    <article className="page">
      <p className="eyebrow">Background / Hyderabad</p>
      <h1 className="title">
        Engineering profile<span>.</span>
      </h1>
      <p className="lede">{d.description}</p>
      <div className="study">
        <aside>
          <img
            className="bio-photo"
            src="/media/portrait.jpg"
            alt="Portrait of Sangamesh Gulle"
          />
          <a className="textlink" href={profiles.resume}>
            View résumé ↗
          </a>
        </aside>
        <div className="prose">
          {d.sections.filter((s) => !s.heading.startsWith("Student Tribe") && !s.heading.startsWith("Summer")).map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>

            </section>
          ))}
        </div>
      </div>
      <WorkExperience />
      <Certificates />
      <section className="section split">
        <div>
          <h2>Code in public</h2>
          <p>
            <a href={profiles.github}>GitHub · sangamesh-g ↗</a>
          </p>
          <ProfileFeed />
        </div>
        <figure>
          <h2>Algorithm practice</h2>
          <a href={profiles.leetcode}>LeetCode profile ↗</a>
          <img
            className="snapshot"
            loading="lazy"
            src="/media/leetcode.jpg"
            alt="Saved LeetCode profile showing the 50 Days and 100 Days badges and submission calendar"
          />
          <figcaption>
            Saved activity snapshot · includes the 2026 100 Days badge.
          </figcaption>
        </figure>
      </section>
      <ContactBlock />
    </article>
  );
}
