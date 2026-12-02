"use client";
import { useState } from "react";
type Repo = { name: string; html_url: string };
export default function ProfileFeed() {
  const [repos, setRepos] = useState<Repo[]>([]),
    [status, setStatus] = useState("");
  async function load() {
    setStatus("Loading repositories…");
    try {
      const response = await fetch(
        "https://api.github.com/users/sangamesh-g/repos?sort=pushed&per_page=4",
        { signal: AbortSignal.timeout(8000) },
      );
      if (!response.ok) throw Error();
      const data: Repo[] = await response.json();
      setRepos(data);
      setStatus(
        data.length
          ? "Recently updated public repositories"
          : "No public repositories returned.",
      );
    } catch {
      setStatus("GitHub is unavailable. The profile link above still works.");
    }
  }
  return (
    <div>
      <button
        className="textlink"
        onClick={load}
        disabled={status.startsWith("Loading")}
      >
        Load public repositories ↗
      </button>
      <p role="status">{status}</p>
      <ul>
        {repos.map((r) => (
          <li key={r.name}>
            <a href={r.html_url}>{r.name} ↗</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
