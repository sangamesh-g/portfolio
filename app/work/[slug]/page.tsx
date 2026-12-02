import { notFound } from "next/navigation";
import { projects, document } from "../../../lib/content";
import { Diagram } from "../../../components/Diagram";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!projects.some((p) => p.slug === slug)) return {};
  const d = document(slug);
  return { title: d.title, description: d.description };
}
export default async function Study({ params }: Props) {
  const { slug } = await params,
    p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  const d = document(slug);
  return (
    <article className="page">
      <a className="back" href="/#work">
        ← Selected work
      </a>
      <p className="eyebrow">
        {p.area} / {p.status}
      </p>
      <h1 className="title">{d.title}</h1>
      <p className="lede">{d.description}</p>
      <div className="meta">
        <span>{p.stack}</span>
        <a href={p.repo}>Source repository ↗</a>
      </div>
      <div className="study">
        <aside>
          <figure className="architecture">
            <Diagram clinical={slug === "mediqwik"} />
            <figcaption>
              {slug === "mediqwik"
                ? "Booking write path"
                : "Hybrid retrieval path"}{" "}
              · source-traced
            </figcaption>
          </figure>
        </aside>
        <div className="prose">
          {d.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <a className="textlink" href="/notebook/">
            Open engineering notebook →
          </a>
        </div>
      </div>
    </article>
  );
}
