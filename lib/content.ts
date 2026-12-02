import { readFileSync } from "node:fs";
import path from "node:path";
export function document(slug: string) {
  const source = readFileSync(
    path.join(process.cwd(), "content", slug + ".md"),
    "utf8",
  ).trim();
  const [intro, ...sections] = source.split(/^## /m);
  const [title, ...description] = intro.trim().split("\n");
  return {
    title: title.replace(/^# /, ""),
    description: description.join(" ").trim(),
    sections: sections.map((section) => {
      const [heading, ...body] = section.trim().split("\n");
      return { heading, body: body.join(" ").trim() };
    }),
  };
}
export const projects = [
  {
    slug: "agentic-ai-lab",
    area: "Developer tooling",
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Qdrant", "Redis", "SQLAlchemy"],
    contributions: [
      "Built the API that indexes Git repositories and updates the index when code changes.",
      "Combined keyword, semantic and symbol search to surface relevant code.",
      "Added a human approval step before the workflow moves forward with proposed edits.",
    ],
    status: "Developer tooling prototype",
    repo: "https://github.com/sangamesh-g/agentic-ai-lab",
  },
  {
    slug: "mediqwik",
    area: "Healthcare workflows",
    stack: ["Python", "Django", "SQLite", "Django Channels", "JavaScript", "scikit-learn"],
    contributions: [
      "Built separate views for patients, doctors and hospitals.",
      "Implemented appointment booking that validates the slot and saves both changes together.",
      "Added record PDFs and logged who accessed records during emergencies.",
    ],
    status: "Healthcare workflow prototype",
    repo: "https://github.com/sangamesh-g/mediqwik-ml-backend",
  },
];
export const profiles = {
  github: "https://github.com/sangamesh-g",
  linkedin: "https://www.linkedin.com/in/g-sangamesh/",
  leetcode: "https://leetcode.com/u/GgZPOvRgKN/",
  resume:
    "https://drive.google.com/file/d/1S5d-X5ngJRZzs1zm_CDSZH9gVJG2h5bh/view",
  email: "ghullesangamesh@gmail.com",
};
export const domain =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
