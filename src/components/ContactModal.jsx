import { useEffect, useState } from "react";
import { CONTACT } from "../data/site";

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
      <div className="enquiry-card contact-square">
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
            <input
              name="name"
              placeholder="Name *"
              required
              autoComplete="name"
              aria-label="Name"
            />
            <input
              name="email"
              type="email"
              placeholder="Email *"
              required
              autoComplete="email"
              aria-label="Email"
            />
            <input
              name="phone"
              type="tel"
              placeholder="Mobile Number *"
              required
              autoComplete="tel"
              aria-label="Mobile Number"
            />
            <textarea
              name="message"
              placeholder="Tell us about your project"
              aria-label="Project details"
            ></textarea>
            <div className="contact-foot">
              <button className="btn" type="submit">
                Send
              </button>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
