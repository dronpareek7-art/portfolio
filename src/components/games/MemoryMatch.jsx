import { useCallback, useEffect, useRef, useState } from "react";
import { FiRotateCcw } from "react-icons/fi";
import { SiReact, SiNodedotjs, SiMongodb, SiJavascript, SiHtml5, SiTailwindcss, SiGit, SiFirebase } from "react-icons/si";

const TECH = [
  { key: "React", Icon: SiReact, color: "#61DAFB" },
  { key: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { key: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { key: "JavaScript", Icon: SiJavascript, color: "#F0C800" },
  { key: "HTML5", Icon: SiHtml5, color: "#E34F26" },
  { key: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { key: "Git", Icon: SiGit, color: "#F05032" },
  { key: "Firebase", Icon: SiFirebase, color: "#F5A100" },
];

const BEST_KEY = "memory-best-moves";

const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const deal = () => shuffle([...TECH, ...TECH].map((t, i) => ({ id: i, ...t })));
const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || null;
  } catch {
    return null;
  }
};
const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function MemoryMatch() {
  const [cards, setCards] = useState(deal);
  const [open, setOpen] = useState([]); // indexes currently face up (not yet matched)
  const [matched, setMatched] = useState([]); // keys already matched
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [best, setBest] = useState(readBest);
  const lock = useRef(false);
  const timer = useRef(0);

  const won = matched.length === TECH.length;

  // clock: starts with the first flip, stops when you win
  useEffect(() => {
    if (!running || won) return undefined;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running, won]);

  useEffect(() => {
    if (!won) return;
    setRunning(false);
    if (!best || moves < best) {
      setBest(moves);
      try {
        localStorage.setItem(BEST_KEY, String(moves));
      } catch {
        /* ignore */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [won]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const flip = (i) => {
    if (lock.current || won || open.includes(i) || matched.includes(cards[i].key)) return;
    setRunning(true);
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;

    setMoves((m) => m + 1);
    const [a, b] = next;
    if (cards[a].key === cards[b].key) {
      setMatched((m) => [...m, cards[a].key]);
      setOpen([]);
    } else {
      lock.current = true;
      timer.current = setTimeout(() => {
        setOpen([]);
        lock.current = false;
      }, 800);
    }
  };

  const reset = useCallback(() => {
    clearTimeout(timer.current);
    lock.current = false;
    setCards(deal());
    setOpen([]);
    setMatched([]);
    setMoves(0);
    setSeconds(0);
    setRunning(false);
  }, []);

  const rating = moves <= 11 ? "Photographic memory!" : moves <= 16 ? "Sharp. Very sharp." : moves <= 22 ? "Solid run." : "Practice makes perfect.";

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <dl className="flex gap-6 font-mono text-[12px] text-muted">
          <div><dt className="text-[10px] uppercase tracking-[0.15em] text-faint">Moves</dt><dd className="mt-1 text-xl font-bold text-ink">{moves}</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.15em] text-faint">Time</dt><dd className="mt-1 text-xl font-bold text-ink">{fmt(seconds)}</dd></div>
          <div><dt className="text-[10px] uppercase tracking-[0.15em] text-faint">Best</dt><dd className="mt-1 text-xl font-bold text-accent">{best ?? "-"}</dd></div>
        </dl>
        <button
          type="button"
          onClick={reset}
          className="flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-[13px] font-semibold text-ink transition-colors hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        >
          <FiRotateCcw /> Restart
        </button>
      </div>

      <div className="mx-auto mt-8 grid max-w-[34rem] grid-cols-4 gap-2.5 sm:gap-3.5" role="group" aria-label="Memory cards">
        {cards.map((c, i) => {
          const faceUp = open.includes(i) || matched.includes(c.key);
          const done = matched.includes(c.key);
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => flip(i)}
              aria-label={faceUp ? c.key : `Card ${i + 1}, face down`}
              aria-pressed={faceUp}
              className="flip aspect-square rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="flip-inner" data-flipped={faceUp}>
                <span className="flip-face rounded-lg border border-accent/30 bg-[linear-gradient(135deg,rgb(var(--accent)/0.9),rgb(var(--accent)/0.55))] font-display text-lg font-extrabold text-bg sm:text-2xl">
                  ?
                </span>
                <span className={`flip-face flip-front rounded-lg border bg-surface text-[clamp(1.6rem,7vw,2.6rem)] ${done ? "border-emerald-500/60" : "border-line"}`}>
                  <c.Icon style={{ color: c.color }} aria-hidden="true" />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center font-mono text-[12px] text-faint" aria-live="polite">
        {won ? "" : "Flip two cards at a time and match every pair."}
      </p>

      {won && (
        <div role="status" className="mx-auto mt-6 max-w-[34rem] border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
          <p className="font-display text-2xl font-bold text-ink">You did it in {moves} moves ({fmt(seconds)})</p>
          <p className="mt-2 text-[14px] font-medium text-muted">{rating}{best === moves ? " That's your new best!" : ""}</p>
          <button type="button" onClick={reset} className="mt-5 bg-ink px-6 py-3 font-mono text-[13px] font-semibold text-bg transition-colors hover:bg-accent">
            Play again
          </button>
        </div>
      )}
    </div>
  );
}
