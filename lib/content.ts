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
    "slug": "agentic-ai-lab",
    "title": "GitHub AI Coding Agent",
    "area": "AI engineering · Developer tools",
    "summary": "I built a backend that turns a Git repository into searchable context for an AI assistant. A developer can ask where something is implemented, get relevant source snippets, and review the changes the assistant proposes.",
    "stack": [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "Qdrant",
      "Redis",
      "SQLAlchemy",
      "Docker"
    ],
    "flow": [
      "Index repository",
      "Retrieve relevant code",
      "Propose changes",
      "Human review"
    ],
    "implementation": [
      [
        "Repository indexing",
        "Built FastAPI endpoints for adding and syncing repositories. Used Tree-sitter to extract functions and symbols, and used Git changes to update affected parts of the index."
      ],
      [
        "Code search",
        "Combined exact matches from PostgreSQL with meaning-based matches from Qdrant and symbol lookup. Fused the ranked lists and reranked the results before sending them to the model."
      ],
      [
        "Reviewable edits",
        "Built a LangGraph workflow that passes state through search, planning, and edit proposal steps. Added a human approval checkpoint before the workflow proceeds to execution."
      ]
    ],
    "decision": "I combined keyword and semantic search because developers sometimes remember the exact function name and sometimes only remember what it does. The approval step lets a developer review proposed edits before the workflow can apply them."
  },
  {
    "slug": "mediqwik",
    "title": "MediQwik 2.0",
    "area": "Backend engineering · Healthcare workflow",
    "summary": "I built a Django prototype that connects patients, doctors, and hospitals. Patients can look up hospitals and book appointments, while doctors and hospital staff can manage those bookings from their own views.",
    "stack": [
      "Python",
      "Django",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
      "Django Channels",
      "GitHub Actions"
    ],
    "flow": [
      "Find a hospital",
      "Choose a slot",
      "Save the appointment",
      "Update the schedule"
    ],
    "implementation": [
      [
        "Booking and access",
        "Built role-specific views, sign-in, hospital search, and appointment scheduling. Added slot validation and saved the appointment and availability update in the same database transaction."
      ],
      [
        "Live updates and records",
        "Used Django Channels and WebSockets to deliver live hospital updates. Added patient record workflows, PDF generation, and an audit trail for emergency access."
      ],
      [
        "ML integration and CI",
        "Connected a symptom-checker demo to the web app and configured GitHub Actions to run Ruff checks. The symptom checker is a prototype, not a clinical tool."
      ]
    ],
    "decision": "I kept appointments, availability, and records in separate app modules on a shared Django backend. Saving the appointment and availability together avoids committing just one of those changes when a booking fails."
  },
  {
    "slug": "mws",
    "title": "Micro Webservice system (MWS)",
    "area": "System design · Service boundaries",
    "summary": "I built three Python services to explore how sign-in and access control work when an application is split across services. A Django service issues tokens, while separate Django REST Framework and FastAPI apps verify them before handling protected requests.",
    "stack": [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "SQLite",
      "JWT"
    ],
    "flow": [
      "Sign in to auth service",
      "Receive a signed token",
      "Verify it in the receiving service",
      "Handle or forward the request"
    ],
    "implementation": [
      [
        "Central identity service",
        "Built sign-in, refresh, and logout flows. Modeled users, roles, permissions, sessions, and token records using Django models."
      ],
      [
        "Verification in two frameworks",
        "Implemented reusable token verification in Django REST Framework and FastAPI. The auth service signs the tokens; each receiving service verifies them with a public key without sending every request back to the issuer."
      ],
      [
        "Service-to-service requests",
        "Built Django proxy endpoints and an HTTP client for calls to the auth service, with request timeouts and consistent error handling."
      ]
    ],
    "decision": "Verifying tokens in the receiving service removes an auth-service call from ordinary protected requests. The trade-off is that verification alone does not tell a service whether a session was just revoked."
  }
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
