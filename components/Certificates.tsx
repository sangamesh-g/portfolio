import credentials from "../content/credentials.json";

const groups = ["Awards", "Courses & badges", "Participation", "Assessments"];
const awardOrder = ["hack-n-win", "code-con", "hack-o-heist", "space-day"];
const participation = ["mr_novus24_page-0001", "technow_2.0_page-0001", "aidsworkshop_page-0001", "agents-edition"];
function groupFor(image: string | null) {
  if (!image) return "Assessments";
  if (awardOrder.includes(image)) return "Awards";
  if (participation.includes(image)) return "Participation";
  return "Courses & badges";
}

export default function Certificates() {
  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <p className="eyebrow">Selected evidence</p>
      <h2 className="display" id="certificates-title">Achievements<span>.</span></h2>
      <div className="credentials">
        {groups.map((group) => (
          <section className="credential-group" key={group}>
            <h3>{group}</h3>
            {credentials.filter(([, , , image]) => groupFor(image) === group).map(([title, issuer, body, image]) => (
              <details key={title}>
                <summary><span>{title}</span><small>{issuer}</small></summary>
                <div>
                  <p>{body}</p>
                  {image && <a href={"/media/" + encodeURIComponent(image) + ".jpg"}>
                    <img loading="lazy" width="460" height="310"
                      src={"/media/" + encodeURIComponent(image) + ".jpg"} alt={title + " - " + issuer} />
                  </a>}
                </div>
              </details>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
