import ContactDraft from "../../components/ContactDraft";
import { document, profiles } from "../../lib/content";
import credentials from "../../content/credentials.json";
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
          {d.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
              {s.heading.startsWith("Summer") && (
                <a href="/media/summer-of-ai.jpg">
                  View completion certificate ↗
                </a>
              )}
            </section>
          ))}
        </div>
      </div>
      <section className="section">
        <p className="eyebrow">Selected evidence</p>
        <h2 className="display">
          Recognition & learning<span>.</span>
        </h2>
        <div className="credentials">
          {credentials.map(([title, issuer, body, image]) => (
            <details key={title}>
              <summary>
                <span>{title}</span>
                <small>{issuer}</small>
              </summary>
              <div>
                <p>{body}</p>
                <a href={"/media/" + image + ".jpg"}>
                  <img
                    loading="lazy"
                    width="460"
                    height="310"
                    src={"/media/" + image + ".jpg"}
                    alt={title + " — " + issuer}
                  />
                </a>
              </div>
            </details>
          ))}
        </div>
      </section>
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
      <section className="section">
        <h2 className="display">
          Get in touch<span>.</span>
        </h2>
        <p>
          <a href={"mailto:" + profiles.email}>{profiles.email}</a>
        </p>
        <ContactDraft email={profiles.email} />
      </section>
    </article>
  );
}
