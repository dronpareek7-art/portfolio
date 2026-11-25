import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";
import Logo from "./Logo.jsx";
import grayPhoto from "../assets/drona-gray.webp";
import colorPhoto from "../assets/drona-color.webp";

const ease = [0.76, 0, 0.24, 1];
const COUNT_MS = 3000; // counter 0 -> 100
const HOLD_MS = 900; // pause on 100
const LEAVE_MS = 750; // content leaves, then the panel lifts

const Chevron = ({ flip, out }) => (
  <motion.svg
    viewBox="0 0 24 80"
    preserveAspectRatio="none"
    aria-hidden="true"
    fill="none"
    className={`w-4 self-stretch sm:w-6 ${flip ? "scale-x-[-1]" : ""}`}
    animate={out ? { opacity: 0, scaleY: 0.55 } : { opacity: 1, scaleY: 1 }}
    transition={{ duration: 0.55, ease: "easeInOut", delay: out ? 0.2 : 0 }}
  >
    <polyline points="20,2 4,40 20,78" stroke="#8fa3bd" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
  </motion.svg>
);

/**
 * Intro: logo outline draws and fills with the counter, name + chevrons stay centred.
 * At 100 the content lifts away, the chevrons close, then the dark panel slides up.
 * onReveal -> mount the hero, onDone -> remove loader.
 */
export default function Loader({ onReveal, onDone }) {
  const [count, setCount] = useState(0);
  const [out, setOut] = useState(false); // content leaving
  const [lift, setLift] = useState(false); // panel sliding up
  const progress = useMotionValue(0);
  const cb = useRef({ onReveal, onDone });
  cb.current = { onReveal, onDone };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dur = reduce ? 700 : COUNT_MS;
    let raf = 0;
    const timers = [];
    let loaded = false;
    let finished = false;

    Promise.all(
      [grayPhoto, colorPhoto].map(
        (src) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = src; })
      )
    ).then(() => { loaded = true; });

    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      let e = 1 - Math.pow(1 - p, 1.8);
      if (!loaded) e = Math.min(e, 0.99); // never reach 100 before the photos are ready
      progress.set(e);
      setCount(Math.round(e * 100));
      if (e >= 1 && !finished) {
        finished = true;
        timers.push(setTimeout(() => setOut(true), HOLD_MS));
        timers.push(
          setTimeout(() => {
            setLift(true);
            document.body.style.overflow = "";
            cb.current.onReveal();
          }, HOLD_MS + LEAVE_MS)
        );
        timers.push(setTimeout(() => cb.current.onDone(), HOLD_MS + LEAVE_MS + 1100));
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [progress]);

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] overflow-hidden bg-[#171717] text-white"
      initial={{ y: 0 }}
      animate={{ y: lift ? "-100%" : 0 }}
      transition={{ duration: 1, ease }}
    >
      {/* vertical grid lines */}
      <div className="pointer-events-none absolute inset-0 flex" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-full flex-1 border-l border-white/[0.05]" />
        ))}
      </div>

      <span className="absolute left-5 top-4 font-mono text-[10px] tracking-[0.2em] text-white/30">LOADING</span>
      <span className="absolute right-5 top-4 font-mono text-[10px] tracking-[0.2em] text-white/30">v1.0.0</span>

      <div className="relative flex h-full flex-col items-center justify-center">
        {/* logo, then [chevron] name [chevron] */}
        <motion.div
          animate={out ? { opacity: 0, y: -36 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Logo progress={progress} className="w-32 sm:w-40" />
        </motion.div>

        <div className="mt-8 flex items-stretch gap-5 sm:gap-8">
          <Chevron out={out} />
          <motion.h1
            className="text-center font-display text-[2.6rem] font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl"
            initial={{ opacity: 0 }}
            animate={out ? { opacity: 0, y: -36 } : { opacity: 1, y: 0 }}
            transition={{ duration: out ? 0.55 : 0.5, delay: out ? 0.05 : 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="block text-[#f1f1f1]">Drona</span>
            <span className="block text-[#34568c]">Pareek</span>
          </motion.h1>
          <Chevron flip out={out} />
        </div>

        {/* counter */}
        <div className="mt-8 flex flex-col items-center">
          <motion.div
            className="h-px w-40 origin-center bg-white/15"
            animate={{ scaleX: out ? 0 : 1 }}
            transition={{ duration: 0.5, delay: out ? 0.25 : 0 }}
          />
          <motion.p
            className="mt-4 font-mono text-3xl tabular-nums text-[#f1f1f1]"
            initial={{ opacity: 0, y: 8 }}
            animate={out ? { opacity: 0, y: 0 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: out ? 0.2 : 0.35 }}
          >
            {String(count).padStart(3, "0")}
            <span className="ml-1 text-xs text-white/50">%</span>
          </motion.p>
          <motion.p
            className="mt-5 font-mono text-[11px] text-white/30"
            animate={{ opacity: count >= 30 ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#34568c]">const</span> developer = <span className="text-white/60">await</span> init();
          </motion.p>
        </div>

        {/* pulsing dots */}
        <div className="absolute bottom-6 flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <span key={i} className="dot-pulse h-1 w-1 rounded-full bg-white/60" style={{ animationDelay: `${i * 0.2}s` }} />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
