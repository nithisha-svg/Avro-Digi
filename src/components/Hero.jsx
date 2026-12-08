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
    style: { right: "6%", top: "10%" },
    imgs: ["/img/i-1092644.jpg", "/img/f-590016.jpg", "/img/e-3861969.jpg", "/img/a-3184291.jpg"],
    dur: "26s",
    delay: "0s",
    depth: "0.5",
  },
  {
    id: "hero-cube-2",
    size: 118,
    style: { right: "34%", top: "40%" },
    imgs: ["/img/h-196644.jpg", "/img/l-1181675.jpg", "/img/k-3184433.jpg", "/img/g-265087.jpg"],
    dur: "34s",
    delay: "-6s",
    depth: "-0.3",
  },
  {
    id: "hero-cube-3",
    size: 200,
    style: { right: "6%", bottom: "26%" },
    imgs: ["/img/g-265087.jpg", "/img/d-3183150.jpg", "/img/b-3184465.jpg", "/img/f-590016.jpg"],
    dur: "30s",
    delay: "-12s",
    depth: "0.9",
  },
  {
    id: "hero-cube-4",
    size: 108,
    style: { right: "34%", bottom: "28%" },
    imgs: ["/img/l-1181675.jpg", "/img/i-1092644.jpg", "/img/c-3184418.jpg", "/img/h-196644.jpg"],
    dur: "22s",
    delay: "-3s",
    depth: "-0.8",
  },
  {
    id: "hero-cube-5",
    size: 84,
    style: { right: "6%", bottom: "6%" },
    imgs: ["/img/e-3861969.jpg", "/img/k-3184433.jpg", "/img/a-3184291.jpg", "/img/i-1092644.jpg"],
    dur: "19s",
    delay: "-8s",
    depth: "0.2",
  },
];

function ImageCube({ cube, inline = false, index = 0 }) {
  const style = {
    "--s": `${cube.size}px`,
    "--dur": cube.dur,
    "--delay": cube.delay,
    "--depth": inline ? 0 : cube.depth,
    "--enter-delay": inline ? "0s" : `${index * 0.12}s`,
    ...(inline ? {} : cube.style),
  };
  return (
    <div className={`icube ${inline ? "icube--inline" : ""}`} style={style}>
      <span className="icube__shadow" aria-hidden="true" />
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
        {CUBES.map((cube, i) => (
          <ImageCube cube={cube} index={i} key={cube.id} />
        ))}

        <div className="hero__badge">
          <svg viewBox="0 0 200 200" role="presentation">
            <defs>
              <path
                id="hero-badge-path"
                d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
              />
            </defs>
            <circle
              cx="100"
              cy="100"
              r="74"
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.28"
              strokeDasharray="1.5 7"
            />
            <circle cx="100" cy="100" r="52" fill="none" stroke="currentColor" strokeOpacity="0.16" />
            <text fill="currentColor" fontSize="9" letterSpacing="3.2" fontWeight="500">
              <textPath href="#hero-badge-path">
                NEXO · CREATIVE DIGITAL STUDIO · INDIA ·
              </textPath>
            </text>
            <g transform="translate(100 100)">
              <path
                d="M0,-13 C1.1,-4.9 4.9,-1.1 13,0 C4.9,1.1 1.1,4.9 0,13 C-1.1,4.9 -4.9,1.1 -13,0 C-4.9,-1.1 -1.1,-4.9 0,-13Z"
                fill="currentColor"
              />
            </g>
          </svg>
        </div>

        <span className="hero__cross" />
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
