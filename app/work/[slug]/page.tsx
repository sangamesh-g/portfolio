import { notFound } from "next/navigation";
import { projects } from "../../../lib/content";
import { ProjectEntry } from "../../../components/ProjectEntry";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}
export default async function Study({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return (
    <div className="page project-page">
      <a className="back" href="/#work">← All projects</a>
      <ProjectEntry project={project} heading="h1" />
    </div>
  );
}
