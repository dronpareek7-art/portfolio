import { motion } from "framer-motion";
import { ease } from "../lib/motion.js";

/** Title block shared by every inner page */
export default function PageHeader({ label, title, children, actions }) {
  return (
    <header className="relative px-6 pb-10 pt-28 sm:px-8 md:px-[4vw] md:pb-14 md:pt-40">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.15em] text-accent">// {label}</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="overflow-hidden py-2">
          <motion.h1
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease }}
            style={{ fontSize: "min(7rem, calc((100vw - 3rem) / 8.8))" }}
            className="mt-6 font-display font-extrabold leading-[1.02] tracking-[-0.02em] text-ink"
          >
            {title}
          </motion.h1>
        </div>

        {children && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.25 }}
            className="mt-4 max-w-2xl text-[15px] font-medium leading-[1.8] text-muted md:text-[17px]"
          >
            {children}
          </motion.p>
        )}

        {actions && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {actions}
          </motion.div>
        )}
      </div>
    </header>
  );
}
