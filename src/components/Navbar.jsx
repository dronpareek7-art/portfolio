import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiMail, FiTerminal } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { ease } from "../lib/motion.js";
import { useIntro } from "../lib/intro.jsx";
import { useTerminal } from "../lib/terminal.jsx";

// Edit labels here. "count" is the small number next to a link.
const routes = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects", count: String(projects.length) },
  { label: "Skills", to: "/skills" },
  { label: "Resume", to: "/resume" },
  { label: "Play", to: "/play" },
  { label: "Contact", to: "/contact" },
];
const desktopRoutes = routes.filter((r) => r.to !== "/");

const isActive = (to, path) => (to === "/" ? path === "/" : path === to || path.startsWith(`${to}/`));

const socials = [
  { label: "GitHub", href: profile.github.url, Icon: FaGithub, external: true },
  { label: "LinkedIn", href: profile.linkedin.url, Icon: FaLinkedinIn, external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: FiMail },
];

const panel = {
  closed: { clipPath: "inset(0 0 100% 0)", transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } },
  open: {
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1], staggerChildren: 0.06, delayChildren: 0.2 },
  },
};
const rise = { closed: { y: "110%" }, open: { y: 0, transition: { duration: 0.75, ease } } };
const fade = { closed: { opacity: 0, y: 18 }, open: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

/** Local time in Jaipur, only mounted while the menu is open */
function MenuClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return <p className="font-mono text-[11px] tracking-wide text-faint">Jaipur · {time} IST</p>;
}

export default function Navbar() {
  const { started, delay } = useIntro();
  const { pathname } = useLocation();
  const terminal = useTerminal();

  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const headerRef = useRef(null);
  const panelRef = useRef(null);
  const toggleRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  // solid bar after the first scroll, hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    if (y < 120) setHidden(false);
    else if (y > prev + 4) setHidden(true);
    else if (y < prev - 4) setHidden(false);
  });

  // every page change closes the menu
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // menu open: lock page scroll, Escape closes, Tab stays inside the menu
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panelRef.current?.querySelector("a")?.focus({ preventScroll: true }), 450);

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = [
        ...(headerRef.current?.querySelectorAll("a[href], button") ?? []),
        ...(panelRef.current?.querySelectorAll("a[href], button") ?? []),
      ].filter((n) => n.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // growing the window past the mobile breakpoint closes the menu
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (!started) return null;

  const bar = scrolled && !open;
  const openTerminal = () => {
    setOpen(false);
    setTimeout(terminal.open, open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        ref={headerRef}
        animate={{ y: hidden && !open ? "-110%" : 0 }}
        transition={{ duration: 0.45, ease }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <motion.div
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay }}
          className="relative"
        >
          {/* solid background once the page has scrolled (no blur: keeps scrolling smooth) */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 border-b transition-[background-color,border-color] duration-300 ${
              bar ? "border-line bg-bg/90 shadow-[0_8px_30px_rgba(0,0,0,0.05)]" : "border-transparent bg-transparent"
            }`}
          />
          {/* scroll progress */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: progress }}
            className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent transition-opacity duration-300 ${bar ? "opacity-100" : "opacity-0"}`}
          />

          <div className="relative mx-auto flex max-w-[1800px] items-center justify-between gap-3 px-5 py-3 sm:px-8 lg:px-[4vw] lg:py-4">
            {/* Logo and availability */}
            <div className="flex items-center gap-5">
              <Link
                to="/"
                aria-label="Drona Pareek, home"
                className="shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                <Logo className="w-11 sm:w-12 lg:w-14" />
              </Link>

              <div className="hidden items-center gap-2.5 rounded-full border border-line bg-surface/80 px-4 py-2.5 text-[12px] font-semibold text-ink shadow-[0_8px_28px_rgba(0,0,0,0.06)] 2xl:flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                Available for New Project
              </div>
            </div>

            {/* Desktop links */}
            <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
              {desktopRoutes.map((r) => {
                const on = isActive(r.to, pathname);
                return (
                  <Link
                    key={r.to}
                    to={r.to}
                    aria-current={on ? "page" : undefined}
                    className={`relative isolate rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-300 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                      on ? "text-ink" : "text-ink/70"
                    }`}
                  >
                    {on && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-chip"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {r.label}
                    {r.count && <span className="ml-1 text-[10px] font-medium text-faint">[{r.count}]</span>}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={terminal.open}
                aria-label="Open the terminal and ask me anything"
                title="Ask me anything (press /)"
                className="hidden h-11 items-center gap-2 rounded-full border border-line bg-surface/70 px-4 font-mono text-[12px] font-semibold text-ink transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:flex"
              >
                <FiTerminal className="text-[15px]" />
                Ask me
                <kbd className="rounded border border-line px-1.5 py-0.5 text-[10px] font-medium text-faint">/</kbd>
              </button>

              <ThemeToggle />

              <Link
                to="/contact"
                className="group hidden items-center gap-2 rounded-full bg-ink px-5 py-3 text-[13px] font-semibold text-bg shadow-[0_10px_24px_rgba(0,0,0,0.16)] transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:shadow-[0_10px_30px_rgba(111,155,255,0.22)] xl:flex"
              >
                Let&apos;s Talk
                <FiArrowUpRight className="text-base transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              {/* Mobile menu button */}
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={open}
                aria-controls="mobile-navigation"
                className="relative flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-[6px] rounded-full bg-ink transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent lg:hidden"
              >
                <motion.span
                  animate={open ? { rotate: 45, y: 3.75, width: 20 } : { rotate: 0, y: 0, width: 20 }}
                  transition={{ duration: 0.3, ease }}
                  className="block h-[1.5px] bg-bg"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -3.75, width: 20 } : { rotate: 0, y: 0, width: 13 }}
                  transition={{ duration: 0.3, ease }}
                  className="block h-[1.5px] bg-bg"
                />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Mobile navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            key="mobile-navigation"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            variants={panel}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 overflow-y-auto bg-bg lg:hidden"
          >
            {/* ambient glow + grid */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div className="absolute -right-32 -top-32 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.22),transparent)]" />
              <div className="absolute -bottom-32 -left-32 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(closest-side,rgb(var(--gold)/0.22),transparent)]" />
              <div className="absolute inset-0 flex">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-full flex-1 border-l border-ink/[0.05]" />
                ))}
              </div>
            </div>

            <div className="relative flex min-h-full flex-col justify-between gap-8 px-6 pb-8 pt-24 sm:px-10">
              <div>
                <p className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-faint">
                  <span>// MENU</span>
                  <span className="h-px flex-1 bg-line" />
                </p>

                <nav aria-label="Mobile primary">
                  <ul>
                    {routes.map((r, i) => {
                      const on = isActive(r.to, pathname);
                      return (
                        <li key={r.to} className="border-b border-line">
                          <div className="overflow-hidden">
                            <motion.div variants={rise}>
                              <Link
                                to={r.to}
                                aria-current={on ? "page" : undefined}
                                className={`group flex items-center justify-between py-3.5 font-display text-[clamp(1.8rem,8vw,3rem)] font-bold leading-none tracking-tight transition-colors duration-300 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                                  on ? "text-accent" : "text-ink"
                                }`}
                              >
                                <span className="flex items-baseline gap-4">
                                  <span className="font-mono text-[11px] font-medium tracking-wide text-faint">0{i + 1}</span>
                                  {r.label}
                                </span>
                                <span className="flex items-center gap-3">
                                  {r.count && <span className="font-mono text-xs font-medium text-faint">[{r.count}]</span>}
                                  <FiArrowUpRight className="text-xl text-faint transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent" />
                                </span>
                              </Link>
                            </motion.div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <motion.button
                  variants={fade}
                  type="button"
                  onClick={openTerminal}
                  className="mt-5 flex w-full items-center gap-3 rounded-2xl border border-line bg-surface/70 px-4 py-3.5 text-left transition-colors duration-300 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <FiTerminal className="text-lg text-accent" />
                  <span className="flex-1">
                    <span className="block text-[14px] font-semibold text-ink">Ask me anything</span>
                    <span className="block font-mono text-[11px] text-faint">skills, projects, availability...</span>
                  </span>
                  <FiArrowUpRight className="text-lg text-faint" />
                </motion.button>
              </div>

              <motion.div variants={fade} className="space-y-5">
                <Link
                  to="/contact"
                  className="flex w-full items-center justify-between rounded-full bg-ink px-6 py-4 text-sm font-semibold text-bg transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  Let&apos;s Talk
                  <FiArrowUpRight className="text-lg" />
                </Link>

                <div className="flex items-center justify-between gap-4">
                  <ul className="flex items-center gap-3">
                    {socials.map(({ label, href, Icon, external }) => (
                      <li key={label}>
                        <a
                          href={href}
                          aria-label={label}
                          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface/70 text-[17px] text-ink transition-colors duration-300 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        >
                          <Icon />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <MenuClock />
                </div>

                <div className="flex items-center justify-between text-[11px] font-medium text-muted">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Available for New Project
                  </span>
                  <span>© {new Date().getFullYear()} Drona</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
