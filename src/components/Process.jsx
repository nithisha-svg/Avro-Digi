import { Button, Icon } from "./ui.jsx";
import { STEPS } from "../data.js";

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="container process__grid">
        <div className="process__aside">
          <p className="kicker">06 — How We Work</p>
          <h2 className="h2">
            A Simple Process. <em>A Powerful Outcome.</em>
          </h2>
          <p className="lede">Your Growth Journey Starts With Us.</p>
          <div className="process__cta">
            <Button href="#contact" label="Book a Strategy Call" variant="dark" icon="right" />
          </div>
        </div>

        <div className="process__list">
          {STEPS.map((step, i) => (
            <div
              className="step"
              key={step.n}
              data-reveal=""
              style={{ "--delay": `${i * 70}ms` }}
            >
              <span className="step__num">{step.n}</span>
              <div className="step__body">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
              <span className="step__arrow" aria-hidden="true">
                <Icon name="arrow" size={17} />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
