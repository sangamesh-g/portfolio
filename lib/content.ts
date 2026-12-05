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
    "repository": { "url": "https://github.com/sangamesh-g/agentic-ai-lab", "label": "GitHub" },
    "title": "GitHub AI Coding Agent | Multi-Agent RAG Platform",
    "area": "AI engineering · Developer tools",
    "summary": "A backend platform for asking questions about GitHub repositories, finding relevant code, and proposing changes through a reviewable workflow. Built with FastAPI, LangGraph, PostgreSQL, Qdrant, Redis, and SQLAlchemy.",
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
        "Repository ingestion and APIs",
        "Built REST APIs for repository indexing, synchronization, search, and symbol lookup. Used Tree-sitter to parse code, extract symbols and dependencies, and create searchable chunks. Added incremental updates and a Celery worker for background ingestion."
      ],
      [
        "Hybrid retrieval and LLM context",
        "Combined Qdrant vector search, GIN-indexed PostgreSQL full-text search, and symbol lookup. Used Reciprocal Rank Fusion and a cross-encoder to improve ranking, expanded relevant code context, and cached retrieval results in Redis."
      ],
      [
        "Multi-agent coding workflow",
        "Orchestrated planning, retrieval, and code editing in LangGraph, with tools for Git, file operations, and command execution. Added a human approval checkpoint before proposed changes proceed."
      ],
      [
        "Authentication, persistence, and operations",
        "Added JWT authentication, persisted workflow state, and integrated PostgreSQL checkpointing where configured. Used structured logs and Docker Compose to support local development. Background ingestion and approval-to-execution still need end-to-end verification."
      ]
    ],
    "decision": "I combined keyword and semantic search because developers sometimes remember the exact function name and sometimes only remember what it does. The approval step lets a developer review proposed edits before the workflow can apply them."
  },
  {
    "slug": "mediqwik",
    "repository": { "url": "https://github.com/sangamesh-g/mediqwik-ml-backend", "label": "ML backend on GitHub" },
    "title": "MediQwik 2.0 | Healthcare Management & Medicine Prediction",
    "area": "Backend engineering · Healthcare workflow",
    "summary": "A full-stack Django healthcare prototype connecting patients, doctors, and hospital teams. It brings together nearby hospital search, appointment scheduling, medical history and records, emergency and ambulance requests, real-time hospital data, and an experimental symptom prediction module.",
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
      "Find nearby hospitals and check departments and beds",
      "Book appointments and manage medical records and history",
      "Request emergency help and track ambulance status",
      "Receive hospital data updates through WebSockets"
    ],
    "implementation": [
      [
        "Patient and hospital workflows",
        "Built responsive dashboards and Django ORM services for authentication, appointment scheduling, nearby hospital search, medical records, and medical history. Hospital teams can manage departments and bed availability."
      ],
      [
        "Real-time hospital data",
        "Used Django Channels and WebSockets to share hospital information with connected users and providers. Added channels for hospital dashboard updates and emergency and ambulance status. End-to-end delivery across all hospital updates remains unverified."
      ],
      [
        "Emergency assistance and records",
        "Built emergency and ambulance request workflows with status tracking, plus PDF export and an audit trail for access to emergency records."
      ],
      [
        "Experimental medicine prediction",
        "Integrated a machine learning prototype that uses reported symptoms to generate preliminary predictions and medicine suggestions for demonstration."
      ],
      [
        "CI/CD and deployment",
        "Configured GitHub Actions for CI and Docker image builds. The project résumé describes Ruff checks and AWS EC2 deployment using GitHub Secrets. The local checkout uses SQLite and currently has Ruff linting commented out. PostgreSQL and the EC2 deployment workflow could not be verified in this checkout."
      ]
    ],
    "decision": "I kept appointments, availability, and records in separate app modules on a shared Django backend. Saving the appointment and availability together avoids committing just one of those changes when a booking fails."
  },
  {
    "slug": "mws",
    "repository": { "url": "https://github.com/sangamesh-g/micro-webservice-project", "label": "GitHub" },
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



