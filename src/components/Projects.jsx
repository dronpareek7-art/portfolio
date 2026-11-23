import { motion } from "framer-motion";
import { FiArrowUpRight } from "react-icons/fi";

const ease = [0.22, 1, 0.36, 1];

// ✏️ Add / edit projects here
const projects = [
  {
    title: "Movies Hub",
    url: "https://movies-hub-black-phi.vercel.app",
    text: "Movie discovery app on the TMDB API with real-time fetching across 500K+ movies and TV records. Firebase authentication with persistent watchlists, Context API state across 10+ components and dynamic routes for movie, TV and actor pages.",
    tags: ["React.js", "TMDB API", "Firebase", "Context API"],
  },
  {
    title: "Budget Calculator",
    url: "https://budget-calculator-drab-seven.vercel.app/",
    text: "Personal finance tracker for monthly income and expenses with real-time state updates and interactive pie and bar charts built with Chart.js. Fully usable on mobile and desktop.",
    tags: ["React.js", "Chart.js", "Responsive UI"],
  },
  {
    title: "E-commerce Store",
    url: "https://e-commerce-react-hrh7.vercel.app/",
    text: "Storefront with 50+ products, cart management and smooth interactions. Pulls live product data from an external REST API; skeleton loaders cut perceived load time by about 40%.",
    tags: ["React.js", "REST API", "Reusable components"],
  },
  {
    title: "Pokémon World",
    url: "https://pokemon-world-alpha.vercel.app/",
    text: "Pokémon explorer on PokeAPI with real-time search and type filters for 100+ Pokémon, plus flip cards that reveal stats and abilities. Written in vanilla JavaScript with async/await.",
    tags: ["JavaScript", "PokeAPI", "DOM"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 pb-20 pt-8 md:px-[4vw]">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.15em] text-accent">// PROJECTS</span>
          <span className="h-px flex-1 bg-line" />
        </div>
        <h2 className="mt-12 text-center font-display text-[2.6rem] font-extrabold tracking-tight text-ink md:text-6xl">
          Selected Work
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.a
              key={p.title}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${p.title}, open live demo`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.85, ease, delay: (i % 2) * 0.1 }}
              className="spot group relative flex flex-col overflow-hidden border border-line bg-surface/60 p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_18px_40px_rgba(28,43,68,0.09)] dark:hover:shadow-[0_18px_50px_rgba(111,155,255,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:p-9"
            >
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-5 right-4 select-none font-display text-[7rem] font-extrabold leading-none text-ink/[0.05]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative flex items-start justify-between gap-4">
                <h3 className="font-display text-[1.7rem] font-bold tracking-tight text-ink md:text-[2rem]">{p.title}</h3>
                <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-ink/80 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                  <FiArrowUpRight className="text-lg" />
                </span>
              </div>
              <p className="relative mt-4 max-w-[34rem] flex-1 text-[14px] font-medium leading-[1.8] text-muted">{p.text}</p>
              <ul className="relative mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] text-ink/70">{t}</li>
                ))}
              </ul>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
