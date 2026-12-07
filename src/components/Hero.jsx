import { useEffect, useRef } from "react";
import { Button } from "./ui.jsx";

const STATS = [
  { num: "120", suffix: "+", label: "Projects delivered" },
  { num: "60", suffix: "+", label: "Brands grown" },
  { num: "8", suffix: "+", label: "Years of craft" },
];

const CUBES = [
  {
    id: "hero-cube-1",
    size: 240,
    style: { right: "2%", top: "16%" },
    imgs: ["/img/i-1092644.jpg", "/img/f-590016.jpg", "/img/e-3861969.jpg", "/img/a-3184291.jpg"],
    dur: "26s",
    delay: "0s",
    depth: "0.5",
  },
  {
    id: "hero-cube-2",
    size: 118,
    style: { right: "30%", top: "36%" },
    imgs: ["/img/h-196644.jpg", "/img/l-1181675.jpg", "/img/k-3184433.jpg", "/img/g-265087.jpg"],
    dur: "34s",
    delay: "-6s",
    depth: "-0.3",
  },
  {
    id: "hero-cube-3",
    size: 200,
    style: { right: "3%", bottom: "26%" },
    imgs: ["/img/g-265087.jpg", "/img/d-3183150.jpg", "/img/b-3184465.jpg", "/img/f-590016.jpg"],
    dur: "30s",
    delay: "-12s",
    depth: "0.9",
  },
  {
    id: "hero-cube-4",
    size: 108,
    style: { right: "44%", bottom: "30%" },
    imgs: ["/img/l-1181675.jpg", "/img/i-1092644.jpg", "/img/c-3184418.jpg", "/img/h-196644.jpg"],
    dur: "22s",
    delay: "-3s",
    depth: "-0.8",
  },
  {
    id: "hero-cube-5",
    size: 84,
    style: { right: "18%", bottom: "6%" },
    imgs: ["/img/e-3861969.jpg", "/img/k-3184433.jpg", "/img/a-3184291.jpg", "/img/i-1092644.jpg"],
    dur: "19s",
    delay: "-8s",
    depth: "0.2",
  },
];

function ImageCube({ cube, inline = false }) {
  const style = {
    "--s": `${cube.size}px`,
    "--dur": cube.dur,
    "--delay": cube.delay,
    "--depth": inline ? 0 : cube.depth,
    ...(inline ? {} : cube.style),
  };
  return (
    <div className={`icube ${inline ? "icube--inline" : ""}`} style={style}>
      <div className="icube__inner">
        {[0, 1, 2, 3].map((i) => (
          <div className="icube__face" style={{ "--i": i }} key={i}>
            <img src={cube.imgs[i]} alt="" loading="eager" />
          </div>
        ))}
        <div className="icube__cap icube__cap--top" />
        <div className="icube__cap icube__cap--bottom" />
      </div>
    </div>
  );
}

export default function Hero() {
  const fieldRef = useRef(null);

  useEffect(() => {
    const el = fieldRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const px = e.clientX / window.innerWidth - 0.5;
        const py = e.clientY / window.innerHeight - 0.5;
        el.style.setProperty("--px", (px * 2).toFixed(3));
        el.style.setProperty("--py", (py * 2).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero__wash" aria-hidden="true">
        <span className="hero-glow hero-glow--1" />
        <span className="hero-glow hero-glow--2" />
        <span className="hero-glow hero-glow--3" />
      </div>

      <div className="hero__field" aria-hidden="true" ref={fieldRef}>
        {CUBES.map((cube) => (
          <ImageCube cube={cube} key={cube.id} />
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__top">
          <p className="kicker">Welcome to NEXO</p>
          <div className="hero__top-right">
            <span className="pill">
              <i className="dot-live" />
              Booking projects for 2026
            </span>
            <span className="mono">EST. 2018 — INDIA</span>
          </div>
        </div>

        <div className="hero__body">
          <h1 className="display hero__title lines">
            <span className="ln">
              <span>Transforming</span>
            </span>
            <span className="ln">
              <span>
                Brands<span className="dot">.</span>
              </span>
            </span>
          </h1>

          <p className="hero__sub">Creating Digital Impact.</p>

          <p className="hero__lede lede">
            We are a creative digital marketing agency helping businesses build their identity,
            strengthen their online presence, and achieve meaningful growth.
          </p>

          <div className="hero__actions">
            <Button href="#services" label="Explore Our Services" />
            <Button href="#contact" label="Contact Us" variant="dark" icon="right" />
          </div>

          <div className="hero__mobile-cubes" aria-hidden="true">
            {CUBES.slice(0, 3).map((cube) => (
              <ImageCube cube={{ ...cube, size: 104 }} inline key={`${cube.id}-m`} />
            ))}
          </div>
        </div>

        <div className="hero__foot">
          <div className="hero__stats">
            {STATS.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat__num">
                  {s.num}
                  <sup>{s.suffix}</sup>
                </div>
                <div className="stat__label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="hero__scroll">
            <i />
            Scroll to explore
          </div>
        </div>
      </div>

      <div className="hero__wordmark" aria-hidden="true">
        <div className="hero__wordmark-track">
          <span>
            AVRO<span className="hero__wordmark-dot">.</span>
          </span>
          <span>
            AVRO<span className="hero__wordmark-dot">.</span>
          </span>
          <span>
            AVRO<span className="hero__wordmark-dot">.</span>
          </span>
        </div>
      </div>
    </section>
  );
}
