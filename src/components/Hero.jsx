import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "../data/profile.js";
import PhotoReveal from "./PhotoReveal.jsx";
import { ease, T0 } from "../lib/motion.js";

// Edit links in src/data/profile.js
const socials = [
  { label: "GitHub", href: profile.github.url, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin.url, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FiMail },
];

const ROLE = "MERN Stack Developer";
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

/** Types the text out character by character, caret keeps blinking afterwards */
function Typewriter({ text, delay = 0, speed = 55 }) {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduce) {
      setCount(text.length);
      return undefined;
    }
    let i = 0;
    let timer = 0;
    const start = setTimeout(() => {
      timer = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(timer);
      }, speed);
    }, delay * 1000);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [text, delay, speed, reduce]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, count)}
        <span className="caret" />
        {/* untyped rest keeps its space, so nothing jumps while typing */}
        <span className="invisible">{text.slice(count)}</span>
      </span>
    </>
  );
}

const RANGE = [0, 700]; // px scrolled

export default function Hero() {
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

  const nameStart = T0 + 0.1;
  const secondStart = nameStart + "Drona".length * LETTER_STEP + 0.08;
  const roleDelay = T0 + 1.35;

  return (
    <section className="relative z-0 flex min-h-screen flex-col overflow-hidden bg-bg lg:sticky lg:top-0 lg:block lg:h-screen lg:min-h-[640px]">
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
        className="relative z-10 flex flex-col items-start px-5 pt-24 text-[19vw] font-extrabold uppercase leading-[0.95] tracking-[-0.02em] sm:px-8 md:flex-row md:items-center md:justify-center md:gap-[0.24em] md:pt-28 md:text-[10.6vw] md:leading-[0.9] lg:absolute lg:inset-x-0 lg:top-[21vh] lg:px-[4vw] lg:pt-0"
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
        className="pointer-events-none relative z-20 h-[min(46vh,92vw)] max-lg:[-webkit-mask-image:linear-gradient(to_bottom,#000_86%,transparent)] max-lg:[mask-image:linear-gradient(to_bottom,#000_86%,transparent)] md:h-[min(48vh,70vw)] lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-[min(66vh,52vw)]"
      >
        {/* soft glow behind the head: pale in light mode, a bright halo in dark mode */}
        <div aria-hidden="true" className="absolute left-1/2 top-[36%] aspect-square h-[150%] -translate-x-1/2 -translate-y-1/2">
          <div className="float-y h-full w-full rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.36),transparent_70%)] opacity-60 dark:opacity-100" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 90 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease, delay: T0 + 0.65 }}
          className="relative flex h-full items-end justify-center"
        >
          <PhotoReveal />
        </motion.div>
      </motion.div>

      {/* Role, CTA and socials (stacked on phones, side by side on tablets, pinned to the corners on desktop) */}
      <div className="relative z-30 flex flex-col gap-8 px-5 pb-10 pt-2 sm:px-8 md:flex-row md:items-end md:justify-between lg:contents">
        <motion.div style={{ x: leftX, opacity: sideOpacity }} className="lg:absolute lg:bottom-[14vh] lg:left-[4vw] lg:z-30">
          <motion.div
            initial={{ opacity: 0, x: -36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease, delay: T0 + 1.05 }}
            className="flex max-w-[19rem] flex-col gap-4"
          >
            <h2 className="text-[22px] font-extrabold tracking-tight text-ink">
              <Typewriter text={ROLE} delay={roleDelay} />
            </h2>
            <p className="max-w-[17rem] text-[13px] font-medium leading-relaxed text-muted">
              Building fast, scalable web apps that are clean, reliable, and conversion focused.
            </p>
            <a
              href="#contact"
              className="group mt-1 flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-semibold text-bg shadow-[0_10px_24px_rgba(0,0,0,0.2)] transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:shadow-[0_10px_30px_rgba(111,155,255,0.25)]"
            >
              Let&apos;s collaborate
              <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </motion.div>

        <motion.ul
          style={{ x: rightX, opacity: sideOpacity }}
          className="flex flex-wrap gap-3 md:flex-col md:items-start lg:absolute lg:bottom-[10vh] lg:right-[4vw] lg:z-30"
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
                className="group flex items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_6px_20px_rgba(0,0,0,0.05)] backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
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
