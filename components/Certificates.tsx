import credentials from "../content/credentials.json";

export default function Certificates() {
  return (
    <section className="section" id="certificates" aria-labelledby="certificates-title">
      <p className="eyebrow">Selected evidence</p>
      <h2 className="display" id="certificates-title">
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
  );
}
