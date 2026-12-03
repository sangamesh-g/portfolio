import { Diagram } from "./Diagram";

const rows = [
  [
    { title: "Repository Q&A", source: "Agentic AI Lab · Retrieval diagram", kind: "search" },
    { title: "Backend API documentation", source: "MediQwik ML backend · API reference", kind: "api", steps: ["POST /predict", "GET /docs", "GET /redoc", "GET /openapi.json"] },
    { title: "Coding agent workflow", source: "Agentic AI Lab · Workflow summary", kind: "agent", steps: ["Index repository", "Retrieve relevant code", "Propose changes", "Human review"] },
  ],
  [
    { title: "Healthcare data workflow", source: "MediQwik 2.0 · Booking diagram", kind: "data" },
    { title: "Service architecture", source: "MWS · Architecture summary", kind: "system", steps: ["Django identity service", "Signed token", "Django REST Framework / FastAPI", "Public-key verification"] },
    { title: "Multi-agent collaboration", source: "Concept illustration", kind: "concept", steps: ["Coordinator", "Research agent / Review agent", "Combined result"] },
  ],
];

export function ProjectReels() {
  return (
    <section className="reels" aria-labelledby="reels-title">
      <h2 className="sr-only" id="reels-title">Development work previews</h2>
      {rows.map((row,index)=>(
        <ul className="reel-track" key={index}>
          {[...row,...row,...row].map(({title,source,kind,steps},i)=>(
            <li className={"tile tile-"+kind} key={i} aria-hidden={i>=row.length || undefined}>
              <figure>
                <figcaption><strong>{title}</strong><small>{source}</small></figcaption>
                {steps ? <ol>{steps.map(step=><li key={step}>{step}</li>)}</ol> : <Diagram clinical={kind==="data"}/>}
              </figure>
            </li>
          ))}
        </ul>
      ))}
    </section>
  );
}
