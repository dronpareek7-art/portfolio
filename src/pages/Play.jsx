import { useState } from "react";
import { FiGrid, FiFilm } from "react-icons/fi";
import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import MemoryMatch from "../components/games/MemoryMatch.jsx";
import EmojiQuiz from "../components/games/EmojiQuiz.jsx";

const games = [
  { id: "memory", label: "Tech Memory Match", note: "8 pairs, fewest moves wins", Icon: FiGrid, Game: MemoryMatch },
  { id: "quiz", label: "Emoji Movie Quiz", note: "Decode 10 emoji puzzles", Icon: FiFilm, Game: EmojiQuiz },
];

export default function PlayPage() {
  const [active, setActive] = useState("memory");
  const current = games.find((g) => g.id === active);

  return (
    <PageShell>
      <PageHeader label="PLAY" title="Take a break">
        Two quick games, because a portfolio shouldn&apos;t be all work. Your best scores are saved on this device.
      </PageHeader>

      <section className="relative px-6 pb-24 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1100px]">
          <div role="tablist" aria-label="Choose a game" className="mx-auto mb-10 grid max-w-2xl gap-3 sm:grid-cols-2">
            {games.map(({ id, label, note, Icon }) => {
              const on = id === active;
              return (
                <button
                  key={id}
                  role="tab"
                  type="button"
                  id={`tab-${id}`}
                  aria-selected={on}
                  aria-controls={`panel-${id}`}
                  onClick={() => setActive(id)}
                  className={`flex items-center gap-4 border p-4 text-left transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    on ? "border-accent bg-chip/60" : "border-line bg-surface/60 hover:border-accent/50"
                  }`}
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg ${on ? "bg-accent text-bg" : "bg-chip text-accent"}`}>
                    <Icon />
                  </span>
                  <span>
                    <span className="block text-[15px] font-bold text-ink">{label}</span>
                    <span className="block font-mono text-[11px] text-muted">{note}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`}>
            <current.Game key={active} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
