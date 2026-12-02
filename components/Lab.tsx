"use client";
import { useState } from "react";
export default function Lab() {
  const [rank, setRank] = useState(4),
    [match, setMatch] = useState(true);
  const semantic = 1 / (60 + rank),
    lexical = match ? 1 / 61 : 0,
    other = 1 / 62 + 1 / 65;
  const [path, setPath] = useState("Request path");
  return (
    <>
      <section className="lab">
        <p className="eyebrow">Retrieval experiment</p>
        <h2>When does an exact match win?</h2>
        <p>
          Compare two illustrative code chunks using reciprocal rank fusion.
          Each retrieval list contributes 1 / (60 + rank).
        </p>
        <label htmlFor="rank">
          Chunk A’s semantic rank <strong>{rank}</strong>
        </label>
        <input
          id="rank"
          type="range"
          min="1"
          max="20"
          value={rank}
          onChange={(e) => setRank(+e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={match}
            onChange={(e) => setMatch(e.target.checked)}
          />{" "}
          Include A’s first-place lexical match
        </label>
        <div aria-live="polite" className="results">
          {[
            ["Chunk A", semantic + lexical],
            ["Chunk B", other],
          ].map(([name, score]) => (
            <div key={name}>
              <span>
                {name} · {Number(score).toFixed(5)}
              </span>
              <meter min="0" max="0.034" value={score} />
            </div>
          ))}
          <strong>
            {semantic + lexical >= other ? "Chunk A" : "Chunk B"} ranks first.
          </strong>
        </div>
        <small>
          Chunk B stays at semantic rank 2 and lexical rank 5. These are
          teaching inputs.
        </small>
      </section>
      <section className="lab">
        <p className="eyebrow">System design</p>
        <h2>Who waits for indexing?</h2>
        <p>Trace the latency and recovery trade-off in Agentic AI Lab.</p>
        <div className="switch">
          {["Request path", "Worker design"].map((v) => (
            <button
              key={v}
              aria-pressed={v === path}
              onClick={() => setPath(v)}
            >
              {v}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {path === "Request path" ? (
            <>
              <h3>Implemented HTTP path</h3>
              <ol>
                <li>The API creates a repository record.</li>
                <li>It awaits cloning, parsing and indexing.</li>
                <li>The caller receives the result after ingestion.</li>
              </ol>
              <p>
                A disconnect can leave the caller uncertain about completion.
              </p>
            </>
          ) : (
            <>
              <h3>Design exercise · partly scaffolded</h3>
              <ol>
                <li>Persist a pending job and return its identifier.</li>
                <li>A worker claims the job and indexes the checkout.</li>
                <li>The client polls for a completed or failed state.</li>
              </ol>
              <p>
                A Celery task exists. Wiring the producer, deduplication and
                recovery are outstanding design work.
              </p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
