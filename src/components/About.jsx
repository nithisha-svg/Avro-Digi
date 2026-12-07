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
  return (
    <section className="numbers" id="about">
      <div className="container numbers__lead">
        <div className="numbers__kicker">
          <p className="kicker kicker--light">02 — Who We Are</p>
          <span className="numbers__kicker-note">A creative studio for ambitious brands</span>
        </div>

        <div className="numbers__intro">
          <h2 className="h2">
            Creativity Meets <em>Digital Excellence.</em>
          </h2>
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

      <div className="numbers__band">
        <div className="numbers__mosaic" aria-hidden="true">
          {IMAGES.map((src, i) => (
            <figure className="nshot" key={src}>
              <img src={src} alt="" loading="lazy" />
            </figure>
          ))}
        </div>

        <div className="numbers__band-inner">
          <span className="numbers__ghost" aria-hidden="true">
            The Numbers
          </span>

          <ul className="number-cards">
            {STATS.map((s, i) => (
              <li className={`number-card number-card--${i + 1}`} key={s.label}>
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
