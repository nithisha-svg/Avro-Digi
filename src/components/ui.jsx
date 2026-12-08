import { useCallback, useEffect, useRef, useState } from "react";

/* ---------------- icons ---------------- */

const PATHS = {
  arrow: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  right: (
    <>
      <path d="M4 12h15" />
      <path d="M13 5.5 19.5 12 13 18.5" />
    </>
  ),
  left: (
    <>
      <path d="M20 12H5" />
      <path d="M11 5.5 4.5 12 11 18.5" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v16" />
      <path d="M5 13l7 7 7-7" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  check: <path d="M4 12.6l4.8 4.8L20 6.8" />,
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  phone: (
    <path d="M6.2 3.5h3l1.4 4-1.9 1.4a12.4 12.4 0 0 0 5.4 5.4l1.4-1.9 4 1.4v3A2.2 2.2 0 0 1 17.2 19C10.4 18.6 5.4 13.6 5 6.8a2.2 2.2 0 0 1 1.2-3.3Z" />
  ),
  pin: (
    <>
      <path d="M12 21s6.6-6 6.6-10.6A6.6 6.6 0 1 0 5.4 10.4C5.4 15 12 21 12 21Z" />
      <circle cx="12" cy="10.2" r="2.4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 8.5 4.6L12 12.2 3.5 7.6 12 3Z" />
      <path d="m3.5 12.2 8.5 4.6 8.5-4.6" />
      <path d="m3.5 16.7 8.5 4.6 8.5-4.6" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.4" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  spark: (
    <path d="M12 2.5c.8 5.3 4.2 8.7 9.5 9.5-5.3.8-8.7 4.2-9.5 9.5-.8-5.3-4.2-8.7-9.5-9.5C7.8 11.2 11.2 7.8 12 2.5Z" />
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5 4.5-1.9Z" />
    </>
  ),
  growth: (
    <>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7.5 14.5 3.5-3.8 3 2.6 4.5-5.6" />
    </>
  ),
  chat: (
    <path d="M20.5 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 20.5 12Z" />
  ),
};

export function Icon({ name = "arrow", size = 18, stroke = 1.6, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name] || PATHS.arrow}
    </svg>
  );
}

/* ---------------- button ---------------- */

export function Button({
  label,
  href,
  variant = "",
  size = "",
  icon = "arrow",
  type = "button",
  onClick,
  className = "",
}) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    el.style.setProperty("--mx", `${x * 5}px`);
    el.style.setProperty("--my", `${y * 4}px`);
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--mx", "0px");
    el.style.setProperty("--my", "0px");
  };

  const cls = `btn magnetic ${variant ? `btn--${variant}` : ""} ${size ? `btn--${size}` : ""} ${className}`;

  const inner = (
    <>
      <span className="btn__label">
        <span>{label}</span>
        <span aria-hidden="true">{label}</span>
      </span>
      <span className="btn__icon">
        <Icon name={icon} size={16} />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        ref={ref}
        className={cls}
        href={href}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      className={cls}
      type={type}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onClick={onClick}
    >
      {inner}
    </button>
  );
}

/* ---------------- marquee ---------------- */

export function Marquee({ items, light = false }) {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {items.map((item, i) => (
        <span className="marquee__item" key={i}>
          {item}
          <Icon name="spark" size={15} stroke={1.3} />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`marquee ${light ? "marquee--light" : ""}`} aria-label={items.join(" · ")}>
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}

/* ---------------- word reveal ---------------- */

export function WordReveal({ text, as: Tag = "h2", className = "", highlight = [] }) {
  const words = text.split(" ");
  return (
    <Tag className={`reveal-words ${className}`} data-reveal="">
      {words.map((word, i) => {
        const clean = word.replace(/[^\w]/g, "");
        const hot = highlight.includes(clean);
        return (
          <span className="w" key={`${word}-${i}`} style={{ "--delay": `${i * 26}ms` }}>
            <span>{hot ? <em>{word}</em> : word}</span>
          </span>
        );
      })}
    </Tag>
  );
}

/* ---------------- hero cube ---------------- */

const CUBE_FACES = [
  { cls: "front", label: "Strategy", meta: "01 / Think" },
  { cls: "right", label: "Design", meta: "02 / Craft" },
  { cls: "back", label: "Growth", meta: "03 / Scale" },
  { cls: "left", label: "Digital", meta: "04 / Build" },
  { cls: "top", label: "Brand", meta: "05 / Identity" },
  { cls: "bottom", label: "Impact", meta: "06 / Results" },
];

export function Cube() {
  return (
    <div className="cube-stage" aria-hidden="true">
      <div className="cube-orbit" />
      <div className="cube">
        {CUBE_FACES.map((face) => (
          <div className={`cube__face cube__face--${face.cls}`} key={face.cls}>
            {face.cls !== "top" && face.cls !== "bottom" ? (
              <>
                <small>{face.meta}</small>
                <b>{face.label}</b>
              </>
            ) : (
              <small style={{ alignSelf: "flex-end" }}>Avro.</small>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- reveal observer ---------------- */

export function useReveal(active) {
  useEffect(() => {
    if (!active) return;
    const selector = "[data-reveal], .lines, .reveal-words, .img-reveal";
    const elements = Array.from(document.querySelectorAll(selector));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [active]);
}

/* ---------------- scroll progress ---------------- */

export function ScrollProgress() {
  const ref = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      if (ref.current) ref.current.style.setProperty("--p", `${p}%`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <div className="scroll-progress" ref={ref} aria-hidden="true" />;
}

/* ---------------- tilt hook ---------------- */

export function useTilt(ref, strength = 8) {
  const onMove = useCallback(
    (e) => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(pointer: coarse)").matches) return;
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty("--tx", `${px * strength}deg`);
      el.style.setProperty("--ty", `${-py * strength}deg`);
      el.style.setProperty("--wx", `${-py * strength * 0.6}deg`);
      el.style.setProperty("--wy", `${px * strength * 0.6}deg`);
    },
    [ref, strength],
  );

  const onLeave = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tx", "0deg");
    el.style.setProperty("--ty", "0deg");
    el.style.setProperty("--wx", "0deg");
    el.style.setProperty("--wy", "0deg");
  }, [ref]);

  return { onPointerMove: onMove, onPointerLeave: onLeave };
}

/* ---------------- preloader ---------------- */

const PRELOADER_CUBES = [
  { s: 56, x: -116, y: 50, z: 40, c: "var(--indigo)", d: 0 },
  { s: 32, x: 92, y: -34, z: -36, c: "var(--mint)", d: 0.14 },
  { s: 22, x: 128, y: 68, z: 70, c: "var(--sky)", d: 0.24 },
  { s: 40, x: -48, y: -72, z: -18, c: "var(--teal)", d: 0.08 },
  { s: 18, x: 38, y: 100, z: 16, c: "var(--paper)", d: 0.2 },
];

const PRE_FACES = ["front", "back", "right", "left", "top", "bottom"];

function PreCube({ cube }) {
  return (
    <span
      className="pcube"
      aria-hidden="true"
      style={{
        "--s": `${cube.s}px`,
        "--x": `${cube.x}px`,
        "--y": `${cube.y}px`,
        "--z": `${cube.z}px`,
        "--c": cube.c,
        "--d": `${cube.d}s`,
      }}
    >
      <span className="pcube__spin">
        {PRE_FACES.map((f) => (
          <i className={`pcube__face pcube__face--${f}`} key={f} />
        ))}
      </span>
    </span>
  );
}

export function Preloader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let raf = 0;
    let start = 0;
    const duration = 2800;

    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 2.2);
      setPct(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setDone(true);
        window.setTimeout(() => onDone?.(), 120);
        window.setTimeout(() => setHidden(true), 1500);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  if (hidden) return null;

  return (
    <div className={`preloader ${done ? "is-done" : ""}`} role="status" aria-live="polite">
      <div className="preloader__cubes">
        {PRELOADER_CUBES.map((cube, i) => (
          <PreCube cube={cube} key={i} />
        ))}
      </div>

      <div className="preloader__inner">
        <div className="preloader__mark">
          <span className="preloader__word">
            {"Avro".split("").map((ch, i) => (
              <span className="preloader__glyph" style={{ "--d": `${i * 0.045}s` }} key={`${ch}${i}`}>
                <span className="preloader__glyph-face">{ch}</span>
                <span className="preloader__glyph-face preloader__glyph-face--back" aria-hidden="true">
                  {ch}
                </span>
              </span>
            ))}
          </span>
          <em>.</em>
        </div>
        <div className="preloader__bar">
          <i style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="preloader__meta">
          <span>Creative Digital Studio</span>
          <span className="mono">{String(pct).padStart(3, "0")}%</span>
        </div>
      </div>
      <span className="sr-only">Loading, {pct}%</span>
    </div>
  );
}
