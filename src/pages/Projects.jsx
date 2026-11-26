import { useMemo, useState } from "react";
import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { FiGithub } from "react-icons/fi";
import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";

const FILTERS = ["All", "React.js", "MongoDB", "Firebase", "JavaScript"];

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const available = useMemo(() => FILTERS.filter((f) => f === "All" || projects.some((p) => p.tags.includes(f))), []);
  const shown = filter === "All" ? projects : projects.filter((p) => p.tags.includes(filter));

  return (
    <PageShell>
      <PageHeader label="PROJECTS" title="Selected work">
        {projects.length} featured projects: one full stack SaaS in the making and live apps you can open right now. Read a case study for the details.
      </PageHeader>

      <section className="relative px-6 pb-16 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by technology">
            {available.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full border px-4 py-2 font-mono text-[12px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  filter === f ? "border-ink bg-ink text-bg" : "border-line bg-surface/70 text-ink/70 hover:border-accent hover:text-accent"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div key={filter} className="mt-8 grid gap-6 md:grid-cols-2">
            {shown.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative px-6 pb-16 sm:px-8 md:px-[4vw]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 border border-line bg-surface/60 p-6 md:p-8">
          <div>
            <p className="font-display text-xl font-bold text-ink md:text-2xl">There&apos;s more on GitHub.</p>
            <p className="mt-1 text-[14px] font-medium text-muted">{profile.github.repos} repositories, and many of them are live. These are just the highlights.</p>
          </div>
          <a
            href={profile.github.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-semibold text-bg transition-colors duration-300 hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <FiGithub /> Browse all repositories
          </a>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
