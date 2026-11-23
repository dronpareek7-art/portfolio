import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { FaLinkedin, FaGithub, FaPhone } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";
import { FiArrowRight } from "react-icons/fi";
import { profile } from "../data/profile.js";

const ease = [0.22, 1, 0.36, 1];

const cards = [
  { label: "LinkedIn", value: `@${profile.linkedin.handle}`, href: profile.linkedin.url, Icon: FaLinkedin, color: "#0A66C2", external: true },
  { label: "GitHub", value: `@${profile.github.handle}`, href: profile.github.url, Icon: FaGithub, color: "rgb(var(--ink))", external: true },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: SiGmail, color: "#EA4335" },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, Icon: FaPhone, color: "#2563eb" },
];

const RING = "LET'S CONNECT • AVAILABLE FOR PROJECTS • OPEN TO COLLABORATE • ";

const PULL = 0.38; // how far the badge follows the cursor
const TEXT_PULL = 0.5; // extra drift of the label inside the badge

export default function Contact() {
  const reduce = useReducedMotion();
  const zone = useRef(null);
  const [hot, setHot] = useState(false);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 170, damping: 14, mass: 0.12 };
  const x = useSpring(mx, spring);
  const y = useSpring(my, spring);
  const tx = useTransform(x, (v) => v * TEXT_PULL);
  const ty = useTransform(y, (v) => v * TEXT_PULL);

  const onMove = (e) => {
    if (reduce || e.pointerType === "touch") return;
    const r = zone.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * PULL);
    my.set((e.clientY - (r.top + r.height / 2)) * PULL);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
    setHot(false);
  };

  return (
    <section id="contact" className="relative px-6 pb-24 pt-16 md:px-[4vw] md:pt-24">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8%" }}
          className="overflow-hidden py-2"
        >
          <motion.h2
            variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
            transition={{ duration: 1, ease }}
            style={{ fontSize: "min(8.6rem, calc((100vw - 3rem) / 10.3))" }}
            className="font-display font-extrabold uppercase leading-[1] tracking-[-0.02em] text-ink"
          >
            Let&apos;s <span className="text-accent">build</span> together
          </motion.h2>
        </motion.div>

        <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2">
          {cards.map(({ label, value, href, Icon, color, external }, i) => (
            <motion.a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.8, ease, delay: (i % 2) * 0.08 }}
              className="spot group border border-line bg-surface/60 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_16px_36px_rgba(28,43,68,0.09)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:p-8"
            >
              <div className="flex items-center gap-3.5">
                <Icon style={{ color }} className="text-[30px]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-soft">{label}</span>
              </div>
              <p className="mt-6 break-all font-mono text-[clamp(1.05rem,5vw,1.35rem)] text-ink md:text-[1.9rem]">{value}</p>
              <p className="mt-6 flex items-center gap-2 text-[14px] font-medium text-muted transition-colors group-hover:text-accent">
                Connect
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
              </p>
            </motion.a>
          ))}
        </div>

        {/* magnetic badge: the circle is pulled toward the cursor when it gets close */}
        <div className="mt-12 flex justify-center">
          <div
            ref={zone}
            onPointerMove={onMove}
            onPointerLeave={onLeave}
            className="grid place-items-center p-3 sm:p-14"
          >
            <motion.a
              href={profile.linkedin.url}
              target="_blank"
              rel="noreferrer"
              aria-label="Let's connect on LinkedIn"
              style={{ x, y }}
              onPointerEnter={() => setHot(true)}
              onFocus={() => setHot(true)}
              onBlur={() => setHot(false)}
              className={`relative block h-60 w-60 rounded-full sm:h-[15.5rem] sm:w-[15.5rem] border transition-[background-color,border-color] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                hot ? "border-accent bg-accent/10" : "border-transparent bg-transparent"
              }`}
            >
              <svg viewBox="0 0 200 200" className="spin-slow absolute inset-0 h-full w-full text-soft" aria-hidden="true">
                <defs>
                  <path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
                </defs>
                <circle cx="100" cy="100" r="98" fill="none" stroke="currentColor" strokeWidth="1.2" />
                <text className="font-mono" fontSize="11.5" letterSpacing="3.2" fill="currentColor">
                  <textPath href="#ring">{RING}</textPath>
                </text>
              </svg>
              <motion.span
                style={{ x: tx, y: ty }}
                className="absolute inset-0 grid place-content-center text-center font-display text-[1.35rem] font-semibold leading-tight tracking-wide text-ink"
              >
                <span>
                  LET&apos;S
                  <br />
                  CONNECT
                </span>
              </motion.span>
            </motion.a>
          </div>
        </div>
      </div>
    </section>
  );
}
