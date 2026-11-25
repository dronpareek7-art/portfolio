import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../data/profile.js";
import PhotoReveal from "./PhotoReveal.jsx";
import { ease } from "../lib/motion.js";
import { useIntro } from "../lib/intro.jsx";

// Edit links in src/data/profile.js
const socials = [
  { label: "GitHub", href: profile.github.url, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin.url, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FiMail },
];

const LETTER_STEP = 0.06; // seconds between two letters

/** Each letter rises out of its own mask, left to right (same reveal as the intro video) */
function Letters({ text, start }) {
  return [...text].map((ch, i) => (
    <span key={i} className="-mx-[0.04em] inline-block overflow-hidden px-[0.04em] py-[0.06em] align-bottom">
      <motion.span
        className="inline-block"
        initial={{ y: "115%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease, delay: start + i * LETTER_STEP }}
      >
        {ch}
      </motion.span>
    </span>
  ));
}

/** Types a role, holds it, deletes it and moves on to the next one. The caret keeps blinking. */
function RoleTyper({ roles, delay = 0, paused = false, typeSpeed = 60, deleteSpeed = 30, hold = 1700 }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(reduce ? roles[0] : "");

  useEffect(() => {
    if (reduce || paused) return undefined;
    let role = 0;
    let n = 0;
    let typing = true;
    let timer = 0;
    const tick = () => {
      const word = roles[role];
      if (typing) {
        n += 1;
        setText(word.slice(0, n));
        if (n === word.length) {
          typing = false;
          timer = setTimeout(tick, hold);
          return;
        }
        timer = setTimeout(tick, typeSpeed);
      } else {
        n -= 1;
        setText(word.slice(0, n));
        if (n === 0) {
          typing = true;
          role = (role + 1) % roles.length;
          timer = setTimeout(tick, 350);
          return;
        }
        timer = setTimeout(tick, deleteSpeed);
      }
    };
    timer = setTimeout(tick, delay * 1000);
    return () => clearTimeout(timer);
  }, [roles, delay, paused, reduce, typeSpeed, deleteSpeed, hold]);

  return (
    <>
      <span className="sr-only">{roles.join(", ")}</span>
      <span aria-hidden="true">
        {text}
        <span className="caret" />
      </span>
    </>
  );
}

const RANGE = [0, 700]; // px scrolled

export default function Hero() {
  const { started, delay: T0 } = useIntro();
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();
  // maps scroll distance to a value; reduced motion keeps everything still
  const map = (from, to) => useTransform(scrollY, RANGE, reduce ? [from, from] : [from, to]);
  const nameY = map(0, -150);
  const nameOpacity = map(1, 0.1);
  const photoScale = map(1, 0.9);
  const photoOpacity = map(1, 0.35);
  const leftX = map(0, -90);
  const rightX = map(0, 90);
  const sideOpacity = map(1, 0);

  // Once the content has slid completely over the hero, switch the hero off.
  // It saves GPU work and means it can never show through the content.
  const heroRef = useRef(null);
  const heroHeight = useRef(0);
  const [covered, setCovered] = useState(false);
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return undefined;
    heroHeight.current = el.offsetHeight;
    const ro = new ResizeObserver(() => {
      heroHeight.current = el.offsetHeight;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [started]);
  useMotionValueEvent(scrollY, "change", (y) => {
    setCovered(y > (heroHeight.current || window.innerHeight) + 40);
  });

  // while the loader is on screen the hero is just a same-height placeholder
  if (!started) return <div aria-hidden="true" style={{ height: "100vh" }} />;

  const nameStart = T0 + 0.1;
  const secondStart = nameStart + "Drona".length * LETTER_STEP + 0.08;
  const roleDelay = T0 + 1.35;

  return (
    <section
      ref={heroRef}
      style={{ visibility: covered ? "hidden" : "visible" }}
      className="relative z-0 flex min-h-screen flex-col overflow-hidden bg-bg lg:sticky lg:top-0 lg:block lg:h-screen lg:min-h-[640px]"
    >
      {/* vertical grid lines draw in from the top */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden sm:flex">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.3, ease, delay: T0 + i * 0.07 }}
            className="h-full flex-1 origin-top border-l border-ink/[0.06]"
          />
        ))}
      </div>

      {/* Name */}
      <motion.h1
        aria-label="Drona Pareek"
        style={{ y: nameY, opacity: nameOpacity }}
        className="relative z-10 flex flex-col items-start will-change-[transform,opacity] px-5 pt-24 text-[19vw] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:px-8 md:flex-row md:items-center md:justify-center md:gap-[0.24em] md:pt-28 md:text-[10.6vw] md:leading-[0.9] lg:absolute lg:inset-x-0 lg:top-[21vh] lg:px-[4vw] lg:pt-0"
      >
        <span aria-hidden="true" className="text-outline flex">
          <Letters text="Drona" start={nameStart} />
        </span>
        <span aria-hidden="true" className="flex text-ink">
          <Letters text="Pareek" start={secondStart} />
        </span>
      </motion.h1>

      {/* Photo: gray by default, colour is "scratched" in under the cursor */}
      <motion.div
        style={{ scale: photoScale, opacity: photoOpacity, transformOrigin: "50% 100%" }}
        className="pointer-events-none relative z-20 h-[min(46vh,92vw)] will-change-[transform,opacity] md:h-[min(48vh,70vw)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[min(66vh,52vw)]"
      >
        {/* soft glow behind the head: pale in light mode, a bright halo in dark mode */}
        <div aria-hidden="true" className="absolute left-1/2 top-[36%] aspect-square h-[150%] -translate-x-1/2 -translate-y-1/2">
          <div className="h-full w-full rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.36),transparent_70%)] opacity-60 dark:opacity-100" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: T0 + 0.65 }}
          className="relative flex h-full items-end justify-center"
        >
          <PhotoReveal />
        </motion.div>

        {/* phone: the photo fades into the page at its lower edge */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-1/4 bg-gradient-to-t from-bg to-transparent lg:hidden" />
      </motion.div>

      {/* Role, CTA and socials (stacked on phones, side by side on tablets, pinned to the corners on desktop) */}
      <div className="relative z-30 flex flex-col gap-8 px-5 pb-10 pt-2 sm:px-8 md:flex-row md:items-end md:justify-between lg:contents">
        <motion.div style={{ x: leftX, opacity: sideOpacity }} className="will-change-[transform,opacity] lg:absolute lg:bottom-[14vh] lg:left-[4vw] lg:z-30">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: T0 + 1.05 }}
            className="flex max-w-[21rem] flex-col gap-4"
          >
            <h2 className="text-[22px] font-extrabold tracking-tight text-ink">
              <RoleTyper roles={profile.roles} delay={roleDelay} paused={covered} />
            </h2>
            <p className="max-w-[20rem] text-[13px] font-medium leading-relaxed text-muted">
              {profile.tagline}
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                to="/contact"
                className="group flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-semibold text-bg shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:shadow-[0_10px_30px_rgba(111,155,255,0.25)]"
              >
                Let&apos;s collaborate
                <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/projects"
                className="group flex items-center gap-1.5 text-[13px] font-semibold text-ink/80 transition-colors duration-300 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                View my work
                <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>

        <motion.ul
          style={{ x: rightX, opacity: sideOpacity }}
          className="flex flex-wrap gap-3 will-change-[transform,opacity] md:flex-col md:items-start lg:absolute lg:bottom-[10vh] lg:right-[4vw] lg:z-30"
        >
          {socials.map(({ label, href, Icon }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease, delay: T0 + 1.15 + i * 0.09 }}
            >
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={label}
                className="group flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_6px_20px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Icon className="text-[15px]" />
                {label}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
