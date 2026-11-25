import { useCallback, useEffect, useRef, useState } from "react";
import { FiCheck, FiClock, FiCopy, FiRotateCcw, FiZap } from "react-icons/fi";

const ROUNDS = 10;
const TIME = 20; // seconds per round
const HINT_COST = 0.5;
const BEST_KEY = "emoji-quiz-best";

// ✏️ Add your own puzzles: emoji, answer, three wrong options and a hint
const BANK = [
  { emoji: "🦁👑🌅", answer: "The Lion King", wrong: ["Madagascar", "Zootopia", "The Jungle Book"], hint: "Disney, 1994. Hakuna Matata." },
  { emoji: "🚢🧊💔", answer: "Titanic", wrong: ["Poseidon", "Cast Away", "Life of Pi"], hint: "Jack and Rose." },
  { emoji: "🕷️🧑🏙️", answer: "Spider-Man", wrong: ["Ant-Man", "Daredevil", "Black Panther"], hint: "With great power comes great responsibility." },
  { emoji: "🦈🌊😱", answer: "Jaws", wrong: ["Waterworld", "Finding Nemo", "Aquaman"], hint: "\"You're gonna need a bigger boat.\"" },
  { emoji: "🐠🔍🌊", answer: "Finding Nemo", wrong: ["Shark Tale", "Moana", "The Little Mermaid"], hint: "Just keep swimming." },
  { emoji: "❄️👸⛄", answer: "Frozen", wrong: ["Tangled", "Brave", "Moana"], hint: "Let it go, let it go." },
  { emoji: "🦇🃏🌃", answer: "The Dark Knight", wrong: ["Iron Man", "Watchmen", "Man of Steel"], hint: "Why so serious?" },
  { emoji: "🦖🏝️🧬", answer: "Jurassic Park", wrong: ["King Kong", "Godzilla", "Avatar"], hint: "Life finds a way." },
  { emoji: "🧙‍♂️💍🌋", answer: "The Lord of the Rings", wrong: ["Harry Potter", "Narnia", "Eragon"], hint: "One ring to rule them all." },
  { emoji: "🏴‍☠️🦜⚓", answer: "Pirates of the Caribbean", wrong: ["Treasure Planet", "Hook", "Peter Pan"], hint: "Captain Jack Sparrow." },
  { emoji: "🐼🥋🍜", answer: "Kung Fu Panda", wrong: ["Madagascar", "Ice Age", "Rio"], hint: "Po, the Dragon Warrior." },
  { emoji: "🤖🚗🔊", answer: "Transformers", wrong: ["Pacific Rim", "Real Steel", "The Iron Giant"], hint: "Robots in disguise." },
  { emoji: "⚡👓🧹", answer: "Harry Potter", wrong: ["Percy Jackson", "Matilda", "The Golden Compass"], hint: "The boy who lived." },
  { emoji: "🚀🌌🌽", answer: "Interstellar", wrong: ["Gravity", "The Martian", "Armageddon"], hint: "Christopher Nolan, a black hole and time." },
  { emoji: "3️⃣🤪🎓", answer: "3 Idiots", wrong: ["Chhichhore", "Student of the Year", "Taare Zameen Par"], hint: "Aal izz well." },
  { emoji: "🏏🌾🌞", answer: "Lagaan", wrong: ["Chak De! India", "Dangal", "Iqbal"], hint: "A cricket match against the British, 2001." },
  { emoji: "🤼‍♀️🥇🇮🇳", answer: "Dangal", wrong: ["Sultan", "Mary Kom", "Bhaag Milkha Bhaag"], hint: "Mahavir Singh Phogat and his daughters." },
  { emoji: "🏑🇮🇳👩‍🏫", answer: "Chak De! India", wrong: ["Gold", "Iqbal", "Sultan"], hint: "Shah Rukh Khan as a hockey coach." },
  { emoji: "👽📻🙏", answer: "PK", wrong: ["Koi... Mil Gaya", "Ra.One", "Krrish"], hint: "Aamir Khan as an alien." },
  { emoji: "🏍️🇪🇸🌊", answer: "Zindagi Na Milegi Dobara", wrong: ["Dil Chahta Hai", "Yeh Jawaani Hai Deewani", "Wake Up Sid"], hint: "A road trip in Spain." },
];

const shuffle = (a) => {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
};
const build = () => shuffle(BANK).slice(0, ROUNDS).map((q) => ({ ...q, options: shuffle([q.answer, ...q.wrong]) }));
const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
};

export default function EmojiQuiz() {
  const [game, setGame] = useState(null);
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState(null);
  const [hint, setHint] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [best, setBest] = useState(readBest);
  const [copied, setCopied] = useState(false);
  const nextTimer = useRef(0);

  const q = game?.[idx];
  const finished = game && idx >= ROUNDS;

  const start = useCallback(() => {
    clearTimeout(nextTimer.current);
    setGame(build());
    setIdx(0);
    setScore(0);
    setPicked(null);
    setHint(false);
    setStreak(0);
    setBestStreak(0);
    setCopied(false);
  }, []);

  const choose = useCallback(
    (opt) => {
      if (picked || !q) return;
      const right = opt === q.answer;
      setPicked(opt);
      if (right) {
        setScore((s) => s + (hint ? 1 - HINT_COST : 1));
        setStreak((s) => {
          setBestStreak((b) => Math.max(b, s + 1));
          return s + 1;
        });
      } else {
        setStreak(0);
      }
      nextTimer.current = setTimeout(() => {
        setIdx((i) => i + 1);
        setPicked(null);
        setHint(false);
      }, 1300);
    },
    [picked, q, hint]
  );

  // time is up -> counts as a wrong answer
  useEffect(() => {
    if (!q || picked) return undefined;
    const t = setTimeout(() => choose("__timeout"), TIME * 1000);
    return () => clearTimeout(t);
  }, [q, picked, choose]);

  useEffect(() => () => clearTimeout(nextTimer.current), []);

  // save the best score when a game ends
  useEffect(() => {
    if (!finished) return;
    if (score > best) {
      setBest(score);
      try {
        localStorage.setItem(BEST_KEY, String(score));
      } catch {
        /* ignore */
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  const share = async () => {
    const text = `I scored ${score}/${ROUNDS} on Drona's Emoji Movie Quiz. Can you beat me? ${window.location.origin}/play`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  /* ---------- start screen ---------- */
  if (!game) {
    return (
      <div className="mx-auto max-w-xl border border-line bg-surface/60 p-8 text-center md:p-10">
        <p className="text-5xl" aria-hidden="true">🎬🍿🎯</p>
        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">Emoji Movie Quiz</h3>
        <ul className="mx-auto mt-4 max-w-sm space-y-2 text-left text-[14px] font-medium leading-[1.7] text-muted">
          <li>▸ {ROUNDS} rounds of Hollywood and Bollywood. Decode the emojis.</li>
          <li>▸ {TIME} seconds per round. A hint costs {HINT_COST} point.</li>
          <li>▸ Chain correct answers for a streak.</li>
        </ul>
        {best > 0 && <p className="mt-5 font-mono text-[12px] text-accent">Your best: {best}/{ROUNDS}</p>}
        <button type="button" onClick={start} className="mt-6 bg-ink px-8 py-3.5 font-mono text-[13px] font-semibold text-bg shadow-[6px_6px_0_rgb(var(--accent)/0.35)] transition-all hover:bg-accent">
          Start the quiz
        </button>
      </div>
    );
  }

  /* ---------- result screen ---------- */
  if (finished) {
    const msg =
      score >= 9 ? "Absolute cinephile!" : score >= 7 ? "Impressive. You really watch movies." : score >= 4 ? "Not bad. Time for a movie marathon?" : "Popcorn first, then try again!";
    return (
      <div role="status" className="mx-auto max-w-xl border border-line bg-surface/60 p-8 text-center md:p-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent">Final score</p>
        <p className="mt-3 font-display text-6xl font-extrabold text-ink">
          {score}<span className="text-3xl text-faint">/{ROUNDS}</span>
        </p>
        <p className="mt-3 text-[15px] font-semibold text-ink">{msg}</p>
        <p className="mt-2 font-mono text-[12px] text-muted">Best streak: {bestStreak} · Your best: {Math.max(best, score)}/{ROUNDS}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={start} className="flex items-center gap-2 bg-ink px-6 py-3 font-mono text-[13px] font-semibold text-bg transition-colors hover:bg-accent">
            <FiRotateCcw /> Play again
          </button>
          <button type="button" onClick={share} className="flex items-center gap-2 border border-line px-6 py-3 font-mono text-[13px] font-semibold text-ink transition-colors hover:border-accent hover:text-accent">
            {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy my score</>}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- a round ---------- */
  return (
    <div className="mx-auto max-w-xl">
      <div className="flex items-center justify-between font-mono text-[12px] text-muted">
        <span>Round <b className="text-ink">{idx + 1}</b>/{ROUNDS}</span>
        <span className="flex items-center gap-4">
          {streak >= 2 && <span className="flex items-center gap-1 text-amber-500"><FiZap /> {streak} streak</span>}
          <span>Score <b className="text-ink">{score}</b></span>
        </span>
      </div>

      {/* time bar (restarts every round) */}
      <div className="mt-3 h-1.5 overflow-hidden bg-line" aria-hidden="true">
        <div
          key={`${idx}-${picked ? "stop" : "run"}`}
          className="h-full origin-left bg-accent"
          style={picked ? { transform: "scaleX(0)" } : { animation: `shrink ${TIME}s linear forwards` }}
        />
      </div>

      <div className="mt-6 border border-line bg-surface/60 p-6 text-center md:p-8">
        <p className="text-[clamp(2.6rem,12vw,4.2rem)] leading-tight" role="img" aria-label="Emoji clue">{q.emoji}</p>
        <p className="mt-2 font-mono text-[12px] text-faint">Which movie is this?</p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {q.options.map((o) => {
            const right = picked && o === q.answer;
            const wrong = picked === o && o !== q.answer;
            return (
              <button
                key={o}
                type="button"
                disabled={!!picked}
                onClick={() => choose(o)}
                className={`border px-4 py-3.5 text-[14px] font-semibold transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  right
                    ? "border-emerald-500 bg-emerald-500/15 text-ink"
                    : wrong
                      ? "border-red-500 bg-red-500/15 text-ink"
                      : "border-line bg-surface text-ink hover:border-accent hover:text-accent disabled:opacity-60"
                }`}
              >
                {o}
              </button>
            );
          })}
        </div>

        <div className="mt-5 min-h-[2.5rem]">
          {picked ? (
            <p className="text-[14px] font-semibold text-ink" role="status">
              {picked === q.answer ? "Correct!" : picked === "__timeout" ? `Time's up! It was ${q.answer}.` : `Not quite. It was ${q.answer}.`}
            </p>
          ) : hint ? (
            <p className="text-[13px] font-medium text-muted"><FiClock className="mr-1 inline" /> Hint: {q.hint}</p>
          ) : (
            <button
              type="button"
              onClick={() => setHint(true)}
              className="font-mono text-[12px] font-semibold text-accent underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              Need a hint? (-{HINT_COST} point)
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
