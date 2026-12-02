const iconNames: Record<string, string> = {
  Python: "python", Java: "java", C: "c", HTML: "html5", CSS: "css3",
  JavaScript: "javascript", Django: "django", FastAPI: "fastapi",
  "Django REST Framework": "django", SQLAlchemy: "sqlalchemy",
  PostgreSQL: "postgresql", SQLite: "sqlite", "SQLite (local)": "sqlite", MySQL: "mysql", MongoDB: "mongodb",
  Redis: "redis", LangGraph: "langgraph", LangChain: "langchain", Qdrant: "qdrant",
  "Hugging Face Transformers": "huggingface", "scikit-learn": "scikitlearn",
  Docker: "docker", Git: "git", GitHub: "github", "GitHub Actions": "githubactions",
  "AWS (fundamentals)": "amazonwebservices", "Linux (Ubuntu)": "ubuntu",
  Postman: "postman", Pytest: "pytest",
};

const symbols: Record<string, string> = {
  SQL: "DB", "REST APIs": "API", Celery: "Q", AsyncIO: "↻", "Django Channels": "WS", "Django Channels / WebSockets": "WS", JWT: "ID", "JWT (RS256)": "ID",
  "OpenAI API": "AI", "Hybrid RAG": "RAG", MCP: "MCP", ChromaDB: "DB",
};

export const skillGroups = [
  { title: "Languages & web", tools: ["Python", "Java", "C", "SQL", "HTML", "CSS", "JavaScript"] },
  { title: "Backend & APIs", tools: ["Django", "Django REST Framework", "FastAPI", "REST APIs", "SQLAlchemy", "AsyncIO", "Celery", "Django Channels", "JWT"] },
  { title: "AI & retrieval", tools: ["LangGraph", "LangChain", "OpenAI API", "Hybrid RAG", "MCP", "Hugging Face Transformers", "scikit-learn", "Qdrant", "ChromaDB"] },
  { title: "Data stores", tools: ["PostgreSQL", "SQLite", "MySQL", "MongoDB", "Redis"] },
  { title: "Cloud, testing & tools", tools: ["AWS (fundamentals)", "Docker", "Git", "GitHub", "GitHub Actions", "Linux (Ubuntu)", "Postman", "Pytest"] },
];

export function Stack({ tools }: { tools: readonly string[] }) {
  return (
    <ul className="tech-stack" aria-label="Technologies">
      {tools.map((name) => (
        <li key={name}>
          {iconNames[name] ? <img src={"/tech/" + iconNames[name] + ".svg"} width="19" height="19" alt="" /> :
            <span className="tech-symbol" aria-hidden="true">{symbols[name] ?? name.slice(0, 2)}</span>}
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}
