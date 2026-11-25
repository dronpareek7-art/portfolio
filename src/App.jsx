import { useEffect, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Loader from "./components/Loader.jsx";
import Layout from "./layouts/Layout.jsx";
import Home from "./pages/Home.jsx";
import AboutPage from "./pages/About.jsx";
import ProjectsPage from "./pages/Projects.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import SkillsPage from "./pages/Skills.jsx";
import ResumePage from "./pages/Resume.jsx";
import ContactPage from "./pages/Contact.jsx";
import PlayPage from "./pages/Play.jsx";
import NotFound from "./pages/NotFound.jsx";
import { IntroContext } from "./lib/intro.jsx";
import { T0 } from "./lib/motion.js";

export default function App() {
  const { pathname } = useLocation();

  // The intro loader only plays when someone lands on the home page.
  // A link straight to /projects (or any other page) skips it.
  const [playLoader] = useState(() => pathname === "/");
  const [phase, setPhase] = useState(playLoader ? "loading" : "done"); // loading -> revealing -> done
  const started = phase !== "loading";

  const intro = useMemo(() => ({ started, delay: playLoader ? T0 : 0.1 }), [started, playLoader]);

  // Cards with the "spot" class get a soft light that follows the cursor.
  // One listener, work is done at most once per frame and only when the pointer is over a card.
  useEffect(() => {
    let raf = 0;
    let ev = null;
    const apply = () => {
      raf = 0;
      const card = ev.target.closest?.(".spot");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${ev.clientX - r.left}px`);
      card.style.setProperty("--my", `${ev.clientY - r.top}px`);
    };
    const onMove = (e) => {
      if (e.pointerType === "touch") return;
      ev = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // The hero replaces a same-height placeholder; on tablets/phones it is taller, so ask
  // scroll-linked effects to measure again once it (and the photo) have settled.
  useEffect(() => {
    if (!started || !playLoader) return undefined;
    const t1 = setTimeout(() => window.dispatchEvent(new Event("resize")), 150);
    const t2 = setTimeout(() => window.dispatchEvent(new Event("resize")), 1800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [started, playLoader]);

  return (
    // reducedMotion="user" -> animations respect the OS "reduce motion" setting
    <MotionConfig reducedMotion="user">
      <IntroContext.Provider value={intro}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectDetail />} />
            <Route path="skills" element={<SkillsPage />} />
            <Route path="resume" element={<ResumePage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="play" element={<PlayPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </IntroContext.Provider>

      {phase !== "done" && <Loader onReveal={() => setPhase("revealing")} onDone={() => setPhase("done")} />}
    </MotionConfig>
  );
}
