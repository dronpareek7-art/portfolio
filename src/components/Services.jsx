import { motion } from "framer-motion";
import { FiCode, FiGlobe, FiLayers, FiMonitor, FiServer, FiZap } from "react-icons/fi";
import { services } from "../data/profile.js";
import { ease } from "../lib/motion.js";

const icons = { frontend: FiMonitor, backend: FiServer, fullstack: FiLayers, api: FiCode, realtime: FiZap, cms: FiGlobe };

const list = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } } };

export default function Services() {
  return (
    <motion.ul
      variants={list}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
    >
      {services.map((s) => {
        const Icon = icons[s.key] ?? FiCode;
        return (
          <motion.li key={s.key} variants={item} className="spot border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/40 md:p-7">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-chip text-xl text-accent">
              <Icon />
            </span>
            <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-ink">{s.title}</h3>
            <p className="mt-2 text-[14px] font-medium leading-[1.75] text-muted">{s.text}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink/70">{t}</li>
              ))}
            </ul>
          </motion.li>
        );
      })}
    </motion.ul>
  );
}
