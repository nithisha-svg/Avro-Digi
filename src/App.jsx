import { useCallback, useEffect, useState } from "react";
import { Preloader, ScrollProgress, useReveal } from "./components/ui.jsx";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Statement from "./components/Statement.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Why from "./components/Why.jsx";
import Work from "./components/Work.jsx";
import Process from "./components/Process.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const skipIntro =
    typeof window !== "undefined" && new URLSearchParams(window.location.search).has("np");
  const [loaded, setLoaded] = useState(skipIntro);
  const onLoaded = useCallback(() => setLoaded(true), []);

  useReveal(loaded);

  /* deep links: jump without a long smooth scroll on first paint */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const forcedY = params.get("y");
    const target = forcedY !== null ? Number(forcedY) : null;
    const hash = window.location.hash;

    const jump = () => {
      const el = hash ? document.querySelector(hash) : null;
      const top = target !== null ? target : el ? el.getBoundingClientRect().top + window.scrollY : null;
      if (top === null || Number.isNaN(top)) return;
      const prev = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, top);
      window.setTimeout(() => {
        document.documentElement.style.scrollBehavior = prev;
      }, 350);
    };

    jump();
    const t = window.setTimeout(jump, 250);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      {!skipIntro && <Preloader onDone={onLoaded} />}
      <ScrollProgress />
      <Header loaded={loaded} />
      <main>
        <Hero />
        <Statement />
        <About />
        <Services />
        <Why />
        <Work />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
