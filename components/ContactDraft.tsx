"use client";

import { useState, type FormEvent } from "react";

export default function ContactDraft({ email }: { email: string }) {
  const [status, setStatus] = useState("");

  function openDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const read = (name: string) => String(fields.get(name) ?? "").trim();
    const body = [read("message"), "", "From: " + read("name"), "Reply to: " + read("email")].join("\r\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(read("subject"))}&body=${encodeURIComponent(body)}`;
    setStatus("Send the draft from your email app. If it didn’t open, use the email link.");
  }

  return (
    <form className="draft contact-form" aria-labelledby="contact-form-title" aria-describedby="contact-note" onSubmit={openDraft}>
      <h3 id="contact-form-title">Write a message</h3>
      <p id="contact-note">This opens a draft in your email app. Nothing is sent or stored by the site.</p>
      <div className="contact-fields">
        <label>Your name<input name="name" autoComplete="name" required maxLength={90} /></label>
        <label>Your email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" required maxLength={140} /></label>
      <label>Message<textarea name="message" required maxLength={1200} rows={5} /></label>
      <button type="submit" className="primary">Open email draft</button>
      <p role="status">{status}</p>
    </form>
  );
}
