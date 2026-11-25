import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiFileText, FiTerminal } from "react-icons/fi";
import { useTerminal } from "../lib/terminal.jsx";
import { ease } from "../lib/motion.js";

/** Closing call to action, used at the bottom of the main pages */
export default function CtaBand() {
  const { ask } = useTerminal();
  return (
    <section className="relative px-6 pb-24 pt-10 sm:px-8 md:px-[4vw]">
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.85, ease }}
        className="spot mx-auto max-w-[1400px] border border-line bg-surface/60 px-6 py-14 text-center md:px-16 md:py-20"
      >
        <p className="font-mono text-[11px] tracking-[0.15em] text-accent">// LET&apos;S WORK TOGETHER</p>
        <h2
          style={{ fontSize: "min(4.5rem, calc((100vw - 5rem) / 9))" }}
          className="mx-auto mt-5 max-w-4xl font-display font-extrabold leading-[1.05] tracking-[-0.02em] text-ink"
        >
          Have a project or an opening? <span className="text-accent">Let&apos;s talk.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-[14px] font-medium leading-[1.8] text-muted md:text-[15px]">
          I usually reply within a day. Send a message, grab my resume or ask my terminal anything you want to know first.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/contact"
            className="group flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-semibold text-bg shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:shadow-[0_10px_30px_rgba(111,155,255,0.25)]"
          >
            Start a conversation
            <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link
            to="/resume"
            className="flex items-center gap-2 rounded-full border border-line bg-surface/80 px-6 py-3.5 text-[13px] font-semibold text-ink transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <FiFileText /> View resume
          </Link>
          <button
            type="button"
            onClick={() => ask("Why should we hire you?")}
            className="flex items-center gap-2 rounded-full border border-line bg-surface/80 px-6 py-3.5 text-[13px] font-semibold text-ink transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <FiTerminal /> Ask my terminal
          </button>
        </div>
      </motion.div>
    </section>
  );
}
