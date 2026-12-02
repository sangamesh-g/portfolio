import Lab from "../../components/Lab";
export const metadata = {
  title: "Engineering notebook",
  description:
    "Explore rank fusion, request-bound indexing and service identity with interactive engineering notes.",
};
export default function Notebook() {
  return (
    <article className="page">
      <p className="eyebrow">Engineering notebook</p>
      <h1 className="title">
        Systems under study<span>.</span>
      </h1>
      <p className="lede">
        Two experiments drawn from the backend decisions in my projects.
      </p>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <Lab />
      </div>
      <section className="section prose">
        <p className="eyebrow">Practice project</p>
        <h2>Micro Webservice · service identity</h2>
        <p>
          I built three Python service entry points to practice centralized
          identity, downstream token verification and synchronous HTTP calls.
          The issuer rejected replay on the sequential refresh path tested in
          the audit.
        </p>
        <details>
          <summary>
            Why does logout at the issuer leave a design question?
          </summary>
          <p>
            A downstream service can accept a signed access token locally until
            it expires. Issuer-side logout alone does not propagate revocation
            to every verifier. Short token lifetimes reduce that window. A
            shared revocation check adds a read dependency.
          </p>
        </details>
      </section>
    </article>
  );
}
