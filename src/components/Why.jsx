import { useRef } from "react";
import { Button, Icon, useTilt } from "./ui.jsx";
import { REASONS } from "../data.js";

function ReasonCard({ item, index }) {
  const ref = useRef(null);
  const tilt = useTilt(ref, 5);

  return (
    <article
      ref={ref}
      {...tilt}
      className={`why-card ${index === 0 ? "why-card--accent" : ""}`}
      data-reveal=""
      style={{ "--delay": `${index * 70}ms` }}
    >
      <div className="why-card__num">
        {item.n}
        <Icon name={item.icon} size={17} stroke={1.4} />
      </div>
      <h3>{item.title}</h3>
      <p>{item.desc}</p>
      <span className="why-card__cube" aria-hidden="true">
        <i />
        <i style={{ animationDelay: "-3s" }} />
        <i style={{ animationDelay: "-6s" }} />
      </span>
    </article>
  );
}

export default function Why() {
  return (
    <section className="section why" id="why">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">04 — Why Choose NEXO?</p>
            <h2 className="h2 section-head__title">
              Your Success Is <em>Our Strategy.</em>
            </h2>
          </div>
          <div className="section-head__side">
            <p className="lede">
              We don&apos;t just create campaigns; we create digital experiences that help
              businesses move forward.
            </p>
          </div>
        </div>

        <div className="why__grid">
          {REASONS.map((item, i) => (
            <ReasonCard item={item} index={i} key={item.n} />
          ))}
        </div>

        <div className="why__note">
          <span className="caption">
            Built on clarity, craft, and measurable growth — every single time.
          </span>
          <Button href="#contact" label="Work With Us" variant="mint" size="sm" />
        </div>
      </div>
    </section>
  );
}
