import { profiles } from "../lib/content";
import ContactDraft from "./ContactDraft";

export default function ContactBlock() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="display">Contact<span>.</span></h2>
      <div className="contact-grid">
        <div className="contact-info">
          <h3>Get in touch</h3>
          <p>For Python backend and AI engineering roles or project conversations.</p>
          <address>
            <a href={"mailto:" + profiles.email}>{profiles.email}</a>
          </address>
          <ul className="contact-links" aria-label="Professional profiles">
            <li><a href={profiles.linkedin}>LinkedIn</a></li>
            <li><a href={profiles.github}>GitHub</a></li>
          </ul>
        </div>
        <ContactDraft email={profiles.email} />
      </div>
    </section>
  );
}
