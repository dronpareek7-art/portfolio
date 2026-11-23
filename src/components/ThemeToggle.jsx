import { AnimatePresence, motion } from "framer-motion";
import { FiMoon, FiSun } from "react-icons/fi";
import { useTheme } from "../context/ThemeContext.jsx";
import { ease } from "../lib/motion.js";

export default function ThemeToggle({ className = "" }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={`relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full border border-line bg-surface/70 text-ink backdrop-blur transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 16, rotate: -80, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -16, rotate: 80, opacity: 0 }}
          transition={{ duration: 0.28, ease }}
          className="grid place-items-center"
        >
          {dark ? <FiMoon className="text-[18px]" /> : <FiSun className="text-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
