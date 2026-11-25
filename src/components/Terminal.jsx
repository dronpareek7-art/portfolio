import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { useTerminal } from "../lib/terminal.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { QUICK_COMMANDS, SUGGESTIONS, run } from "../lib/askDrona.js";
import { ease } from "../lib/motion.js";

const BOOT = [
  "Drona Pareek Portfolio Terminal v1.0 (Jaipur Edition)",
  'Ask me anything about Drona in plain English, or type "help" for commands.',
  { text: "--------------------------------", tone: "dim" },
];
const COMPLETIONS = ["help", "ls", "cd", "about", "skills", "projects", "experience", "education", "resume", "contact", "play", "theme", "clear", "whoami", "exit"];

function Line({ line, onNavigate, index }) {
  const style = { animationDelay: `${Math.min(index, 14) * 35}ms` };
  const base = "term-line min-h-[1.45em] whitespace-pre-wrap break-words";
  if (typeof line === "string") return <div className={base} style={style}>{line}</div>;
  if (line.to)
    return (
      <div className={base} style={style}>
        <Link to={line.to} onClick={onNavigate} className="text-sky-300 underline-offset-4 hover:underline focus-visible:underline">
          {line.text}
        </Link>
      </div>
    );
  if (line.href)
    return (
      <div className={base} style={style}>
        <a href={line.href} target="_blank" rel="noreferrer" className="text-sky-300 underline-offset-4 hover:underline focus-visible:underline">
          {line.text}
        </a>
      </div>
    );
  const tone = line.tone === "dim" ? "text-white/40" : line.tone === "ok" ? "text-emerald-300" : "";
  return <div className={`${base} ${tone}`} style={style}>{line.text}</div>;
}

export default function Terminal() {
  const { isOpen, close, seed, clearSeed } = useTerminal();
  const { toggle: toggleTheme } = useTheme();
  const navigate = useNavigate();

  const [entries, setEntries] = useState([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const uid = useRef(0);
  const timers = useRef([]);

  const push = useCallback((items) => {
    setEntries((prev) => [...prev, ...items.map((it) => ({ id: (uid.current += 1), ...it }))]);
  }, []);

  const exec = useCallback(
    (text) => {
      const t = text.trim();
      if (!t) return;
      setHistory((h) => [...h, t]);
      setHIndex(-1);
      const res = run(t);
      if (res.action?.type === "clear") {
        setEntries([]);
        return;
      }
      push([{ type: "in", text: t }, { type: "out", lines: res.lines }]);
      const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));
      if (res.action?.type === "theme") later(() => toggleTheme(), 250);
      if (res.action?.type === "navigate") {
        later(() => {
          navigate(res.action.to);
          close();
        }, 600);
      }
      if (res.action?.type === "close") later(close, 500);
    },
    [push, navigate, close, toggleTheme]
  );

  // boot message once, run a seeded question when opened from a "Ask me" button
  useEffect(() => {
    if (!isOpen) return undefined;
    setEntries((prev) => (prev.length ? prev : [{ id: (uid.current += 1), type: "out", lines: BOOT }]));
    const t = setTimeout(() => {
      inputRef.current?.focus();
      if (seed) {
        exec(seed);
        clearSeed();
      }
    }, 120);
    return () => clearTimeout(t);
  }, [isOpen, seed, exec, clearSeed]);

  // lock page scroll, Escape closes
  useEffect(() => {
    if (!isOpen) return undefined;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close]);

  // keep the newest line in view
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      exec(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const i = hIndex === -1 ? history.length - 1 : Math.max(0, hIndex - 1);
      setHIndex(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIndex === -1) return;
      const i = hIndex + 1;
      if (i >= history.length) {
        setHIndex(-1);
        setValue("");
      } else {
        setHIndex(i);
        setValue(history[i]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const v = value.trim().toLowerCase();
      if (!v || v.includes(" ")) return;
      const match = COMPLETIONS.find((c) => c.startsWith(v));
      if (match) setValue(match);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  const chip = (cmd) => {
    exec(cmd);
    inputRef.current?.focus();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="terminal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
          className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-3 sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Terminal: ask me anything about Drona"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
            className="flex w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0b1118] font-mono text-[12.5px] leading-relaxed text-[#c7d3dc] shadow-[0_30px_80px_rgba(0,0,0,0.6)] sm:text-[13.5px]"
          >
            {/* title bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#101a22] px-4 py-3">
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-3 w-3 rounded-full bg-[#e0614f]" />
                <span className="h-3 w-3 rounded-full bg-[#e6a93a]" />
                <span className="h-3 w-3 rounded-full bg-[#7fb58f]" />
              </div>
              <span className="truncate text-[12px] text-[#9fb0bb]">drona@jaipur-desk:~</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close terminal"
                className="grid h-8 w-8 place-items-center rounded-md border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
              >
                <FiX />
              </button>
            </div>

            {/* output */}
            <div ref={bodyRef} className="h-[min(52vh,26rem)] overflow-y-auto overscroll-contain px-4 py-4 sm:px-5" aria-live="polite">
              {entries.map((en) =>
                en.type === "in" ? (
                  <div key={en.id} className="mt-3 flex gap-2 break-words text-white">
                    <span className="shrink-0 text-emerald-300">visitor@portfolio:~$</span>
                    <span className="min-w-0 break-words">{en.text}</span>
                  </div>
                ) : (
                  <div key={en.id} className="mt-1.5 space-y-0.5">
                    {en.lines.map((line, i) => (
                      <Line key={i} line={line} index={i} onNavigate={close} />
                    ))}
                  </div>
                )
              )}
              {entries.length <= 1 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => chip(s)}
                      className="rounded-full border border-white/15 px-3 py-1.5 text-left text-[12px] text-[#a9bac5] transition-colors hover:border-sky-300 hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* quick commands */}
            <div className="flex gap-2 overflow-x-auto border-t border-white/10 px-4 py-3 [scrollbar-width:thin]" role="group" aria-label="Quick commands">
              {QUICK_COMMANDS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => chip(c)}
                  className="shrink-0 rounded-md border border-white/15 bg-white/[0.03] px-3 py-1.5 text-[12px] font-semibold text-[#a9bac5] transition-colors hover:border-sky-300 hover:text-sky-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
                >
                  {c}
                </button>
              ))}
            </div>

            {/* prompt */}
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 border-t border-white/10 px-4 py-3.5"
            >
              <label htmlFor="terminal-input" className="shrink-0 font-bold text-emerald-300">
                visitor@portfolio:~$
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={onKeyDown}
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="ask anything, or type help"
                className="min-w-0 flex-1 bg-transparent text-white placeholder:text-white/25 focus:outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
