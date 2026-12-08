import { useCallback, useEffect, useRef, useState } from "react";
import { Button, Icon } from "./ui.jsx";
import { WORK } from "../data.js";

const THRESHOLD = 0.16;
const AUTO_MS = 3800;

export default function Work() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [visible, setVisible] = useState(2);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [auto, setAuto] = useState(true);
  const [inView, setInView] = useState(false);
  const startX = useRef(0);
  const moved = useRef(false);
  const viewportRef = useRef(null);

  useEffect(() => {
    const measure = () => setVisible(window.innerWidth >= 960 ? 2 : 1);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const max = Math.max(0, WORK.length - visible);

  useEffect(() => {
    setIndex((i) => Math.min(i, max));
  }, [max]);

  /* only auto-swap while the slider is on screen */
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* automatic card swapping, bouncing between the ends */
  useEffect(() => {
    if (!auto || dragging || !inView || max <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = window.setTimeout(() => {
      let next = index + dir;
      if (next > max) {
        setDir(-1);
        next = Math.max(0, max - 1);
      } else if (next < 0) {
        setDir(1);
        next = Math.min(max, 1);
      }
      setIndex(next);
    }, AUTO_MS);
    return () => window.clearTimeout(id);
  }, [auto, dragging, inView, index, dir, max]);

  /* manual arrows wrap around so both are always usable */
  const go = useCallback(
    (d) => {
      setDir(d);
      setIndex((i) => {
        const next = i + d;
        if (next > max) return 0;
        if (next < 0) return max;
        return next;
      });
    },
    [max],
  );

  const onPointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    startX.current = e.clientX;
    moved.current = false;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 6) moved.current = true;
    setDrag(dx);
  };

  const endDrag = () => {
    if (!dragging) return;
    const card = viewportRef.current?.querySelector(".work-card");
    const step = card ? card.getBoundingClientRect().width : 420;
    if (drag < -step * THRESHOLD) go(1);
    else if (drag > step * THRESHOLD) go(-1);
    setDrag(0);
    setDragging(false);
  };

  const onClickCapture = (e) => {
    if (moved.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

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
      </div>

      <div
        className={`work-slider ${dragging ? "is-dragging" : ""}`}
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Selected work"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => setAuto(false)}
        onPointerLeave={() => setAuto(true)}
        onFocusCapture={() => setAuto(false)}
        onBlurCapture={() => setAuto(true)}
        onClickCapture={onClickCapture}
        onKeyDown={onKeyDown}
      >
        <div className="work-track" style={{ "--i": index, "--drag": `${drag}px` }}>
          {WORK.map((item) => (
            <a
              className="work-card"
              href="#contact"
              key={item.title}
              aria-label={`${item.title} — ${item.cat}`}
              draggable="false"
            >
              <div className="work-card__media">
                <img src={item.img} alt={item.title} loading="lazy" draggable="false" />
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
          ))}
        </div>
      </div>

      <div className="container work-controls">
        <div className="work-controls__count mono" aria-live="polite">
          <b>{String(index + 1).padStart(2, "0")}</b>
          <span>/ {String(WORK.length).padStart(2, "0")}</span>
        </div>
        <div className="work-controls__bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${(index + 1) / WORK.length})` }} />
        </div>
        <div className="work-controls__nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous work">
            <Icon name="left" size={16} />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next work">
            <Icon name="right" size={16} />
          </button>
        </div>
      </div>

      <div className="container work__foot">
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
    </section>
  );
}
