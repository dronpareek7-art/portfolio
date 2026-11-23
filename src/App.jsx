import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  // loading -> revealing (curtain lifting, hero animates in) -> done (loader removed)
  const [phase, setPhase] = useState("loading");

  // cards with the "spot" class get a soft light that follows the cursor
  useEffect(() => {
    const onMove = (e) => {
      const card = e.target.closest?.(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);

  return (
    // reducedMotion="user" -> animations respect the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      {phase !== "loading" && (
        <main>
          <Navbar />
          <Hero />
          {/* Content slides up over the pinned hero */}
          <div className="relative z-10 overflow-hidden rounded-t-[1.75rem] border-t border-ink/10 bg-bg shadow-[0_-24px_60px_rgba(22,22,22,0.14)] dark:shadow-[0_-30px_90px_rgba(111,155,255,0.14)] md:rounded-t-[2.5rem]">
            {/* ambient colour: barely there in light mode, a proper glow in dark mode */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -left-40 top-[8%] h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-3xl dark:bg-accent/20" />
              <div className="absolute -right-40 top-[42%] h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-3xl dark:bg-gold/[0.07]" />
              <div className="absolute -left-32 top-[78%] h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-3xl dark:bg-accent/15" />
            </div>
            <div className="pointer-events-none absolute inset-0 hidden md:flex" aria-hidden="true">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-full flex-1 border-l border-ink/[0.06]" />
              ))}
            </div>
            <About />
            <Experience />
            <Projects />
            <Skills />
            <Education />
            <Contact />
          </div>
          <Footer />
        </main>
      )}
      {phase !== "done" && (
        <Loader onReveal={() => setPhase("revealing")} onDone={() => setPhase("done")} />
      )}
    </MotionConfig>
  );
}
