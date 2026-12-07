import { useRef, useState } from "react";
import { Button, Icon } from "./ui.jsx";

const ROWS = [
  { label: "Email", value: "hello@youragency.com", href: "mailto:hello@youragency.com", icon: "mail" },
  { label: "Phone", value: "+91 XXXXX XXXXX", href: "tel:+910000000000", icon: "phone" },
  { label: "Location", value: "Your City, India", href: "#contact", icon: "pin" },
];

export default function Contact() {
  const formRef = useRef(null);
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    formRef.current?.reset();
    window.setTimeout(() => setSent(false), 7000);
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <div>
          <p className="kicker kicker--light">07 — Contact Us</p>
          <h2 className="h2">
            Let&apos;s Create <em>Something Amazing.</em>
          </h2>
          <p className="contact__lead lede">
            Have a business idea or a project in mind? Let&apos;s talk about how NEXO can help your
            brand grow.
          </p>

          <div className="contact__list">
            {ROWS.map((row) => (
              <a className="contact__row" href={row.href} key={row.label}>
                <span>{row.label}</span>
                <strong>{row.value}</strong>
                <Icon name={row.icon} size={17} stroke={1.4} />
              </a>
            ))}
          </div>

          <div className="contact__cta">
            <a className="link-arrow" href="mailto:hello@youragency.com">
              Start Your Digital Journey Today
              <Icon name="arrow" size={15} />
            </a>
          </div>
        </div>

        <div className="contact-form">
          <div className="contact-form__head">
            <h3>Let&apos;s Connect</h3>
            <span className="caption">Avg. reply — 24h</span>
          </div>

          <form ref={formRef} onSubmit={onSubmit}>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="cf-name">Your name</label>
                <input id="cf-name" name="name" type="text" placeholder="Jane Sharma" required />
              </div>
              <div className="field">
                <label htmlFor="cf-email">Email address</label>
                <input
                  id="cf-email"
                  name="email"
                  type="email"
                  placeholder="you@brand.com"
                  required
                />
              </div>
              <div className="field field--full">
                <label htmlFor="cf-service">What do you need?</label>
                <select id="cf-service" name="service" defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option>Social Media Marketing</option>
                  <option>Search Engine Optimization</option>
                  <option>Google Ads</option>
                  <option>Website Development</option>
                  <option>Graphic Design</option>
                  <option>Something else</option>
                </select>
              </div>
              <div className="field field--full">
                <label htmlFor="cf-message">Tell us about the project</label>
                <textarea
                  id="cf-message"
                  name="message"
                  rows="3"
                  placeholder="A few lines about your brand, goals, timeline…"
                />
              </div>
            </div>

            <div className="form-foot">
              <span className="form-note">
                We&apos;ll only use your details to reply to this enquiry.
              </span>
              <Button type="submit" label="Send Message" variant="dark" icon="arrow" />
            </div>

            {sent && (
              <div className="form-success" role="status">
                <Icon name="check" size={16} stroke={2} />
                Thanks — your message is on its way. We&apos;ll be in touch within 24 hours.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
