import { WordReveal } from "./ui.jsx";

const TAGS = [
  "Social Media",
  "SEO",
  "Google Ads",
  "Website Development",
  "Graphic Design",
  "Brand Strategy",
];

export default function Statement() {
  return (
    <section className="statement" id="studio">
      <div className="container">
        <div className="statement__top">
          <p className="kicker">01 — The Studio</p>
          <span className="caption">Think Beyond. Market Smarter. Grow Faster.</span>
        </div>

        <WordReveal
          as="h2"
          className="statement__text"
          text="From innovative marketing strategies to powerful digital experiences, we bring your brand closer to its audience."
          highlight={["closer", "brand"]}
        />

        <div className="statement__bottom">
          <p className="lede">
            We are a creative digital marketing agency helping businesses build their identity,
            strengthen their online presence, and achieve meaningful growth.
          </p>
          <div className="statement__tags">
            {TAGS.map((t) => (
              <span className="tag" key={t}>
                <i />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
