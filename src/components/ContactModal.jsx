import { useEffect, useState } from "react";
import { CONTACT } from "../data/site";
import { SERVICES } from "../data/services";

export default function ContactModal({ open, onClose }) {
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) {
      setSent(false);
      return undefined;
    }
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="enquiry contact-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Us"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="enquiry-card">
        <button
          className="enquiry-close"
          type="button"
          aria-label="Close contact window"
          onClick={onClose}
        >
          ×
        </button>
        {sent ? (
          <div className="enquiry-done">
            <h2>Message sent.</h2>
            <p>Thank you. We will get back to you shortly.</p>
            <button className="btn" type="button" onClick={onClose}>
              Close
            </button>
          </div>
        ) : (
          <form
            className="contact-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <h2>Contact Us</h2>
            <div className="contact-meta">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              <a href={CONTACT.whatsapp}>WhatsApp</a>
            </div>
            <label>
              Name *
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email *
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Phone *
              <input name="phone" required autoComplete="tel" />
            </label>
            <label>
              Service
              <select name="service" defaultValue="">
                <option value="">Select a service</option>
                {SERVICES.map((service) => (
                  <option key={service.slug} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Corporate">Corporate</option>
              </select>
            </label>
            <label>
              Project details *
              <textarea
                name="message"
                rows="4"
                required
                placeholder="Tell us about your project"
              ></textarea>
            </label>
            <button className="btn" type="submit">
              Send message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
