import { useEffect, useRef, useState } from "react";
import { Button, Icon } from "./ui.jsx";
import { SERVICES } from "../data.js";

const COUNT = SERVICES.length;

export default function Services() {
  const gridRef = useRef(null);
  const visualRef = useRef(null);
  const stageRef = useRef(null);
  const railRef = useRef(null);
  const rafRef = useRef(0);
  const [index, setIndex] = useState(0);
  const [radius, setRadius] = useState(320);

  /* face width → apothem so the 5 faces close into a box */
  useEffect(() => {
    const measure = () => {
      const w = stageRef.current?.getBoundingClientRect().width ?? 0;
      if (w) setRadius(w * 0.6882);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* scroll drives the turn + progress rail */
  useEffect(() => {
    const update = () => {
      rafRef.current = 0;
      const grid = gridRef.current;
      if (!grid) return;
      const vh = window.innerHeight;
      const rect = grid.getBoundingClientRect();
      const total = Math.max(0, grid.offsetHeight - vh);
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const raw = vh ? scrolled / vh : 0;
      const next = Math.max(0, Math.min(COUNT - 1, Math.round(raw)));
      setIndex((prev) => (prev === next ? prev : next));
      if (railRef.current) {
        railRef.current.style.height = `${total ? Math.min(100, (scrolled / total) * 100) : 0}%`;
      }
    };

    const onScroll = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  /* pointer parallax on the cuboid camera */
  useEffect(() => {
    const visual = visualRef.current;
    const grid = gridRef.current;
    if (!visual || !grid) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = visual.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        grid.style.setProperty("--px", (px * 2).toFixed(3));
        grid.style.setProperty("--py", (py * 2).toFixed(3));
      });
    };
    const onLeave = () => {
      grid.style.setProperty("--px", "0");
      grid.style.setProperty("--py", "0");
    };

    visual.addEventListener("pointermove", onMove);
    visual.addEventListener("pointerleave", onLeave);
    return () => {
      visual.removeEventListener("pointermove", onMove);
      visual.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const goTo = (i) => {
    const grid = gridRef.current;
    if (!grid) return;
    const top = grid.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + i * window.innerHeight + 2, behavior: "smooth" });
  };

  return (
    <section className="services" id="services">
      <div className="container svc-overview">
        <div>
          <p className="kicker">03 — Our Services</p>
          <h2 className="h2">
            Everything your brand needs <em>to succeed</em> in the digital world.
          </h2>
        </div>

        <div className="svc-overview__side">
          <p className="lede">
            From innovative marketing strategies to powerful digital experiences, we bring your
            brand closer to its audience.
          </p>
          <div className="svc-stats">
            <div className="svc-stat">
              <b>05</b>
              <span>Core services</span>
            </div>
            <div className="svc-stat">
              <b>360°</b>
              <span>Digital coverage</span>
            </div>
            <div className="svc-stat">
              <b>24h</b>
              <span>Reply time</span>
            </div>
          </div>
          <div className="svc-overview__meta">
            <span>Scroll to rotate the box</span>
            <Icon name="down" size={14} />
          </div>
        </div>
      </div>

      <div
        className="svc-grid"
        ref={gridRef}
        style={{ "--turn": `${-index * (360 / COUNT)}deg`, "--svc-radius": `${radius}px` }}
      >
        <div className="svc-visual" ref={visualRef}>
          <div className="svc-sticky">
            <div className="svc-stage" ref={stageRef}>
              <div className="svc-shadow" aria-hidden="true" />
              <div className="svc-camera">
                <div className="svc-box">
                  {SERVICES.map((s, i) => (
                    <figure className="svc-face" key={s.n} style={{ "--i": i }}>                      <img src={s.img} alt={`${s.title} — NEXO service`} loading="lazy" />
                      <div className="svc-face__meta">
                        <div>
                          <small>
                            {s.n} / 0{COUNT}
                          </small>
                          <b>{s.title}</b>
                        </div>
                        <span className="svc-face__word">{s.word}</span>
                      </div>
                    </figure>
                  ))}
                </div>
              </div>
            </div>

            <div className="svc-visual__foot">
              <span>Rotate</span>
              <div className="svc-dots">
                {SERVICES.map((s, i) => (
                  <button
                    key={s.n}
                    type="button"
                    className={i === index ? "is-active" : ""}
                    onClick={() => goTo(i)}
                    aria-label={`Show ${s.title}`}
                    aria-current={i === index ? "true" : undefined}
                  />
                ))}
              </div>
              <span className="mono">
                {SERVICES[index].n} / 0{COUNT}
              </span>
            </div>

            <span className="svc-rail" aria-hidden="true">
              <i ref={railRef} />
            </span>
          </div>
        </div>

        <div className="svc-details">
          {SERVICES.map((s, i) => (
            <article
              className="svc-panel"
              key={s.n}
              style={{ "--bg": s.bg, "--fg": s.fg, "--z": i + 1 }}
              aria-labelledby={`svc-title-${i}`}
            >
              <img className="svc-panel__img" src={s.img} alt="" loading="lazy" />
              <div className="svc-panel__top">
                <i />
                <span>
                  {s.n} — Service {i + 1} / 0{COUNT}
                </span>
              </div>
              <div className="svc-panel__num" aria-hidden="true">
                {s.n}
              </div>
              <h3 className="svc-panel__title" id={`svc-title-${i}`}>
                {s.title}
              </h3>
              <p className="svc-panel__desc">{s.desc}</p>
              <div className="svc-panel__tags">
                {s.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a className="svc-panel__link" href="#contact">
                Start a project <Icon name="arrow" size={13} />
              </a>
              <span className="svc-panel__word" aria-hidden="true">
                {s.word}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
