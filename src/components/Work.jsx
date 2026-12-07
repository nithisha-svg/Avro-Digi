import { useRef } from "react";
import { Button, Icon, useTilt } from "./ui.jsx";
import { WORK } from "../data.js";

function WorkCard({ item, index }) {
  const ref = useRef(null);
  const tilt = useTilt(ref, 5);

  return (
    <a
      ref={ref}
      {...tilt}
      href="#contact"
      className={`work-card work-card--${item.span}`}
      data-reveal=""
      style={{ "--delay": `${index * 60}ms` }}
      aria-label={`${item.title} — ${item.cat}`}
    >
      <div className="work-card__media img-reveal">
        <img src={item.img} alt={item.title} loading="lazy" />
      </div>
      <div className="work-card__body">
        <div>
          <span className="work-card__cat">{item.cat}</span>
          <h3>{item.title}</h3>
        </div>
        <span className="work-card__go" aria-hidden="true">
          <Icon name="arrow" size={16} />
        </span>
      </div>
    </a>
  );
}

export default function Work() {
  return (
    <section className="section work" id="work">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker kicker--light work__kicker">05 — Our Work</p>
            <h2 className="h2 section-head__title">
              Ideas Into Experiences. <em>Visions Into Reality.</em>
            </h2>
          </div>
          <div className="section-head__side">
            <p className="lede work__lead">
              Great work speaks louder than words. We believe every project is an opportunity to
              create something meaningful, memorable, and impactful.
            </p>
            <p className="body-sm" style={{ marginTop: 14, color: "rgba(242,242,237,.55)" }}>
              Explore our creative approach across branding, social media, website design, and
              digital marketing.
            </p>
          </div>
        </div>

        <div className="work__grid">
          {WORK.map((item, i) => (
            <WorkCard item={item} index={i} key={item.title} />
          ))}
        </div>

        <div className="work__foot">
          <div>
            <p className="h3" style={{ marginBottom: 10 }}>
              Have an idea? Let&apos;s bring it to life.
            </p>
            <p className="work__note">
              Selected work shown for direction. Actual client projects and completed designs will
              replace these references as the NEXO portfolio grows.
            </p>
          </div>
          <Button href="#contact" label="Start Your Project" variant="mint" icon="arrow" />
        </div>
      </div>
    </section>
  );
}
