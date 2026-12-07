import { Icon } from "./ui.jsx";
import { BRAND, LOGO } from "../data.js";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Facebook", href: "https://facebook.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__glow" aria-hidden="true" />
      <div className="container">
        <div className="footer__top">
          <div>
            <a className="logo" href="#home" style={{ color: "var(--paper)" }}>
              <span>
                {LOGO}
                <span className="logo__dot">.</span>
              </span>
            </a>
            <p className="footer__tag">
              <strong style={{ color: "var(--mint)", fontWeight: 500 }}>
                Think Beyond. Grow Beyond.
              </strong>
              <br />
              Your creative partner for digital marketing, branding, and business growth.
            </p>
          </div>

          <nav className="footer__nav" aria-label="Footer">
            {LINKS.map((l) => (
              <a href={l.href} key={l.label}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__word">
          <h2 aria-hidden="true">
            {LOGO}
            <span>.</span>
          </h2>
          <div className="footer__word-meta">
            <span>Creative Digital Studio</span>
            <span>Est. 2018 — India</span>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 {BRAND}. All Rights Reserved.</span>

          <div className="footer__social">
            {SOCIAL.map((s) => (
              <a href={s.href} key={s.label} target="_blank" rel="noreferrer">
                {s.label}
                <Icon name="arrow" size={12} stroke={1.8} />
              </a>
            ))}
          </div>

          <div className="footer__legal">
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms &amp; Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
