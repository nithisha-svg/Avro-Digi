import { useEffect, useState } from "react";
import { Button } from "./ui.jsx";
import { LOGO, NAV } from "../data.js";

function LogoMark() {
  return (
    <span className="logo__mark" aria-hidden="true">
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 3.2 36 12v16.2L20 36.8 4 28.2V12L20 3.2Z" fill="#014B43" />
        <path d="M20 3.2 36 12 20 20.8 4 12 20 3.2Z" fill="#C6F9D5" />
        <path d="M36 12v16.2L20 36.8V20.8L36 12Z" fill="#099078" />
        <path d="M4 12v16.2l16 8.6V20.8L4 12Z" fill="#534F9C" />
        <path d="M20 20.8 36 12v3.4L20 24.2 4 15.4V12l16 8.8Z" fill="#8FBFFF" opacity=".55" />
      </svg>
    </span>
  );
}

export default function Header({ loaded }) {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("is-locked", open);
    return () => document.body.classList.remove("is-locked");
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={`site-header ${stuck ? "is-stuck" : ""} ${open ? "is-menu-open" : ""} ${
          loaded ? "is-ready" : ""
        }`}
      >
        <div className="site-header__inner">
          <a className="logo" href="#home" aria-label={`${LOGO} — home`} onClick={() => setOpen(false)}>
            <LogoMark />
            <span>
              {LOGO}
              <span className="logo__dot">.</span>
            </span>
          </a>

          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <a className="nav__link" href={item.href} key={item.label}>
                <span className="swap">
                  <span>{item.label}</span>
                  <span aria-hidden="true">{item.label}</span>
                </span>
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <span className="lang">IN / EN</span>
            <Button href="#contact" label="Let's Talk" size="sm" className="header-btn" />
            <button
              className={`burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              type="button"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((item, i) => (
            <a
              className="mobile-menu__link"
              href={item.href}
              key={item.label}
              onClick={() => setOpen(false)}
              tabIndex={open ? 0 : -1}
            >
              {item.label}
              <small>0{i + 1}</small>
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a href="mailto:hello@youragency.com" tabIndex={open ? 0 : -1}>
            hello@youragency.com
          </a>
          <a href="tel:+910000000000" tabIndex={open ? 0 : -1}>
            +91 XXXXX XXXXX
          </a>
          <span>Your City, India</span>
        </div>
        <div style={{ marginTop: 26 }}>
          <Button
            href="#contact"
            label="Start a Project"
            onClick={() => setOpen(false)}
            variant="mint"
            icon="right"
          />
        </div>
      </div>
    </>
  );
}
