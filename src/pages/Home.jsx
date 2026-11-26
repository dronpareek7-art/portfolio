import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiFileText, FiPlay, FiTerminal } from "react-icons/fi";
import Hero from "../components/Hero.jsx";
import { SlideOver } from "../components/Shell.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import CountUp from "../components/CountUp.jsx";
import Services from "../components/Services.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { principles, stats } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { useIntro } from "../lib/intro.jsx";
import { useTerminal } from "../lib/terminal.jsx";
import { ease } from "../lib/motion.js";

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-8%" },
  transition: { duration: 0.8, ease },
};

function Explore() {
  const { ask } = useTerminal();
  const cards = [
    {
      Icon: FiFileText,
      title: "Read my resume",
      text: "Education, skills and projects on one page, ready to download.",
      to: "/resume",
    },
    {
      Icon: FiTerminal,
      title: "Ask my terminal",
      text: "Type any question about me, from skills to availability, and get an answer.",
      onClick: () => ask("Tell me about yourself"),
    },
    {
      Icon: FiPlay,
      title: "Take a break",
      text: "A tech memory match and an emoji movie quiz. Try to beat my best score.",
      to: "/play",
    },
  ];
  const cls =
    "spot group flex h-full flex-col items-start border border-line bg-surface/60 p-6 text-left transition-colors duration-300 hover:border-accent/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:p-7";
  const inner = ({ Icon, title, text }) => (
    <>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-chip text-xl text-accent">
        <Icon />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2 flex-1 text-[14px] font-medium leading-[1.75] text-muted">
        {text}
      </p>
      <span className="mt-5 flex items-center gap-2 text-[13px] font-semibold text-accent">
        Open{" "}
        <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {cards.map((c) => (
        <motion.li key={c.title} {...reveal}>
          {c.to ? (
            <Link to={c.to} className={cls}>
              {inner(c)}
            </Link>
          ) : (
            <button
              type="button"
              onClick={c.onClick}
              className={`${cls} w-full`}
            >
              {inner(c)}
            </button>
          )}
        </motion.li>
      ))}
    </ul>
  );
}

function HomeContent() {
  return (
    <SlideOver>
      {/* intro + numbers */}
      <section className="relative px-6 pb-8 pt-16 sm:px-8 md:px-[4vw] md:pt-24">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>WHO I AM</SectionLabel>
          <div className="mt-10 grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-16">
            <motion.h2
              {...reveal}
              className="font-display text-[1.9rem] font-bold leading-[1.2] tracking-tight text-ink md:text-[2.8rem]"
            >
              I build web apps that are{" "}
              <span className="text-accent">fast</span>,{" "}
              <span className="text-accent">clean</span> and shipped{" "}
              <span className="text-soft">to production</span>.
            </motion.h2>
            <motion.div
              {...reveal}
              className="space-y-5 text-[14px] font-medium leading-[1.85] text-muted md:text-[15px]"
            >
              <p>
                Full stack developer from Jaipur working with React.js, Node.js,
                Express.js and MongoDB. I own features from the database to the
                pixel and I like the unglamorous parts too: loading states,
                error handling and mobile layouts.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-accent"
              >
                Read my story{" "}
                <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </div>

          <ul className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label} className="bg-bg px-5 py-7 md:px-7 md:py-9">
                <p className="font-display text-[1.5rem]  min-[400px]:text-[2rem] min-[500px]:text-[2.3rem] min-[640px]:text-[2.5rem] min-[768px]:text-[2.8rem] md:text-[3rem] lg:text-[2.7rem] font-extrabold leading-none tracking-tight text-ink">
                  {" "}
                  <CountUp
                    prefix={s.prefix}
                    value={s.value}
                    suffix={s.suffix}
                  />
                </p>
                <p className="mt-3 max-w-[14rem] text-[12px] font-medium leading-[1.6] text-muted md:text-[13px]">
                  {s.label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* what I do */}
      <section className="relative px-6 pb-16 pt-14 sm:px-8 md:px-[4vw] md:pt-20">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>WHAT I DO</SectionLabel>
          <div className="mb-10 mt-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl font-display text-[1.9rem] font-bold leading-[1.2] tracking-tight text-ink md:text-[2.6rem]">
              One developer for the{" "}
              <span className="text-accent">whole stack</span>.
            </h2>
            <Link
              to="/skills"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-accent"
            >
              See all skills{" "}
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <Services />
        </div>
      </section>

      {/* selected work */}
      <section className="relative px-6 pb-16 pt-6 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>SELECTED WORK</SectionLabel>
          <div className="mb-10 mt-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl font-display text-[1.9rem] font-bold leading-[1.2] tracking-tight text-ink md:text-[2.6rem]">
              Apps you can open today, and the{" "}
              <span className="text-accent">SaaS I&apos;m building now</span>.
            </h2>
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-accent"
            >
              All projects{" "}
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* why me */}
      <section className="relative px-6 pb-16 pt-6 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>WHY WORK WITH ME</SectionLabel>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <motion.li
                key={p.title}
                {...reveal}
                transition={{ ...reveal.transition, delay: i * 0.07 }}
                className="spot border border-line bg-surface/60 p-6"
              >
                <span className="font-mono text-[11px] tracking-[0.15em] text-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
                  {p.title}
                </h3>
                <p className="mt-2 text-[14px] font-medium leading-[1.75] text-muted">
                  {p.text}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* explore */}
      <section className="relative px-6 pb-8 pt-6 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>EXPLORE</SectionLabel>
          <div className="mt-10">
            <Explore />
          </div>
        </div>
      </section>

      <CtaBand />
    </SlideOver>
  );
}

export default function Home() {
  const { started } = useIntro();
  // The part below the hero is built while the loader is still counting, so nothing heavy
  // has to mount at the moment the curtain lifts.
  const [warm, setWarm] = useState(started);
  useEffect(() => {
    if (warm) return undefined;
    const t = setTimeout(() => setWarm(true), 350);
    return () => clearTimeout(t);
  }, [warm]);
  useEffect(() => {
    if (started) setWarm(true);
  }, [started]);

  return (
    <>
      <Hero />
      {warm && <HomeContent />}
    </>
  );
}
