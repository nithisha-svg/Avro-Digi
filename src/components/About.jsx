import { useEffect, useRef } from "react";
import { Icon } from "./ui.jsx";

const STATS = [
  {
    value: "120",
    suffix: "+",
    label: "Projects delivered",
    note: "Branding, social, web and performance — shipped end to end.",
  },
  {
    value: "60",
    suffix: "+",
    label: "Brands grown",
    note: "From early-stage founders to established teams across India.",
  },
  {
    value: "08",
    suffix: "+",
    label: "Years of craft",
    note: "Strategy, design and marketing under one creative roof.",
  },
];

const IMAGES = [
  "/img/a-3184291.jpg",
  "/img/i-1092644.jpg",
  "/img/f-590016.jpg",
  "/img/k-3184433.jpg",
  "/img/l-1181675.jpg",
  "/img/h-196644.jpg",
];

export default function About() {
  const stageRef = useRef(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0;
      const entrance = 1 - Math.pow(1 - Math.min(1, p / 0.34), 2);
      const spread = Math.min(1, Math.max(0, (p - 0.04) / 0.6));
      const spreadEased = spread * spread * (3 - 2 * spread);
      el.style.setProperty("--p", p.toFixed(4));
      el.style.setProperty("--in", entrance.toFixed(4));
      el.style.setProperty("--s", spreadEased.toFixed(4));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="numbers" id="about">
      <div className="container numbers__lead">
        <div className="numbers__kicker">
          <p className="kicker kicker--light">02 — Who We Are</p>
          <h2 className="numbers__title">
            Creativity Meets <em>Digital Excellence.</em>
          </h2>
        </div>

        <div className="numbers__copy-col">
          <p className="numbers__copy">
            At NEXO, we believe every brand has the potential to make a difference. We are a
            passionate team of creative thinkers and digital strategists dedicated to helping
            businesses succeed in the competitive digital world.
          </p>
          <p className="numbers__copy">
            We combine creativity, technology, and smart marketing strategies to deliver solutions
            that connect brands with the right audience.
          </p>
          <p className="numbers__copy numbers__copy--strong">
            Our goal is simple: to make your brand more visible, more memorable, and more
            successful.
          </p>
        </div>
      </div>

      <div className="numbers__stage" ref={stageRef}>
        <div className="numbers__sticky">
          <div className="numbers__mosaic" aria-hidden="true">
            {IMAGES.map((src) => (
              <figure className="nshot" key={src}>
                <img src={src} alt="" loading="lazy" />
              </figure>
            ))}
          </div>

          <div className="numbers__veil" aria-hidden="true" />

          <div className="numbers__marquee" aria-hidden="true">
            <div className="numbers__marquee-track">
              <span>The Numbers</span>
              <span>The Numbers</span>
              <span>The Numbers</span>
            </div>
          </div>

          <ul className="number-cards">
            {STATS.map((s, i) => (
              <li className={`number-card number-card--${i + 1}`} key={s.label}>
                <span className="number-card__glass" aria-hidden="true" />
                <span className="number-card__idx">
                  0{i + 1} / 0{STATS.length}
                </span>
                <span className="number-card__value">
                  {s.value}
                  <sup>{s.suffix}</sup>
                </span>
                <span className="number-card__label">{s.label}</span>
                <span className="number-card__note">{s.note}</span>
              </li>
            ))}
          </ul>

          <div className="numbers__hud" aria-hidden="true">
            <span className="mono">The Numbers</span>
            <span className="numbers__progress">
              <i />
            </span>
            <span className="mono">Scroll</span>
          </div>
        </div>
      </div>

      <div className="container numbers__foot">
        <div className="numbers__mv">
          <div className="numbers-mv">
            <h4>
              <Icon name="target" size={14} stroke={1.5} />
              Our Mission
            </h4>
            <p>To empower businesses with creative and effective digital marketing solutions.</p>
          </div>
          <div className="numbers-mv">
            <h4>
              <Icon name="compass" size={14} stroke={1.5} />
              Our Vision
            </h4>
            <p>
              To become a trusted partner in building stronger brands and creating lasting digital
              impact.
            </p>
          </div>
        </div>

        <p className="numbers__caption caption">
          Ad Copy That Drives Results: Techniques for Meta Ads Success — Meta ads | Automads Blog
        </p>
      </div>
    </section>
  );
}
