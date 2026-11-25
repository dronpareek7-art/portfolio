import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiExternalLink } from "react-icons/fi";
import { ease } from "../lib/motion.js";

/** One project tile. The whole card opens the case study, "Live demo" opens the site. */
export default function ProjectCard({ project: p, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8%" }}
      transition={{ duration: 0.85, ease, delay: (index % 2) * 0.1 }}
      className="spot group relative flex flex-col overflow-hidden border border-line bg-surface/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_40px_rgba(28,43,68,0.09)] dark:hover:shadow-[0_18px_50px_rgba(111,155,255,0.14)] md:p-9"
    >
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-5 right-4 select-none font-display text-[7rem] font-extrabold leading-none text-ink/[0.05]">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-soft">{p.category}</p>
          <h3 className="mt-2 font-display text-[1.7rem] font-bold tracking-tight text-ink md:text-[2rem]">
            <Link
              to={`/projects/${p.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              {p.title}
            </Link>
          </h3>
        </div>
        <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink/80 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
          <FiArrowUpRight className="text-lg" />
        </span>
      </div>

      <p className="relative mt-4 max-w-[34rem] flex-1 text-[14px] font-medium leading-[1.8] text-muted">{p.summary}</p>

      <ul className="relative mt-6 flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <li key={t} className="rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] text-ink/70">{t}</li>
        ))}
      </ul>

      <a
        href={p.liveUrl}
        target="_blank"
        rel="noreferrer"
        className="relative z-10 mt-6 inline-flex w-fit items-center gap-2 text-[13px] font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        Live demo <FiExternalLink />
      </a>
    </motion.article>
  );
}
