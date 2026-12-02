"use client";
import { useState } from "react";
export default function ContactDraft({ email }: { email: string }) {
  const [status, setStatus] = useState("");
  return (
    <details>
      <summary>Write to Sangamesh</summary>
      <form
        className="draft"
        onSubmit={(event) => {
          event.preventDefault();
          const f = new FormData(event.currentTarget);
          const body =
            String(f.get("message")) +
            "\n\n" +
            String(f.get("name")) +
            "\n" +
            String(f.get("email"));
          window.location.href =
            "mailto:" +
            email +
            "?subject=" +
            encodeURIComponent(String(f.get("subject"))) +
            "&body=" +
            encodeURIComponent(body);
          setStatus(
            "Continue in your email app. You can also write directly to " +
              email +
              ".",
          );
        }}
      >
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={90} />
        </label>
        <label>
          Your email
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          Subject
          <input name="subject" required maxLength={140} />
        </label>
        <label>
          Message
          <textarea name="message" required maxLength={1400} rows={4} />
        </label>
        <button className="primary">Open email draft ↗</button>
        <p role="status">{status}</p>
      </form>
    </details>
  );
}
