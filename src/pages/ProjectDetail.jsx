import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiCheck, FiGithub } from "react-icons/fi";
import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import CtaBand from "../components/CtaBand.jsx";
import NotFound from "./NotFound.jsx";
import { getProject, projects } from "../data/projects.js";

const btn =
  "group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  if (!project) return <NotFound />;

  const i = projects.findIndex((p) => p.slug === slug);
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];

  return (
    <PageShell>
      <PageHeader
        label={`PROJECT 0${i + 1}`}
        title={project.title}
        actions={
          <>
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className={`${btn} bg-ink text-bg shadow-[0_10px_24px_rgba(0,0,0,0.18)] hover:bg-accent`}>
              Live demo <FiArrowUpRight className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noreferrer" className={`${btn} border border-line bg-surface/80 text-ink hover:border-accent hover:text-accent`}>
                <FiGithub /> Source code
              </a>
            )}
            <Link to="/projects" className="inline-flex items-center gap-2 text-[13px] font-semibold text-muted hover:text-accent">
              <FiArrowLeft /> All projects
            </Link>
          </>
        }
      >
        {project.summary}
      </PageHeader>

      <section className="relative px-6 pb-16 sm:px-8 md:px-[4vw]">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div className="space-y-12">
            <div>
              <SectionLabel>MY ROLE</SectionLabel>
              <p className="mt-6 text-[15px] font-medium leading-[1.85] text-muted">{project.role}</p>
            </div>

            <div>
              <SectionLabel>HIGHLIGHTS</SectionLabel>
              <ul className="mt-6 space-y-4">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-3 text-[15px] font-medium leading-[1.7] text-ink/85">
                    <FiCheck className="mt-1 shrink-0 text-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-8">
            <div className="spot border border-line bg-surface/60 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-faint">Tech stack</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((t) => (
                  <li key={t} className="rounded-full bg-chip px-3 py-1 font-mono text-[11px] font-medium text-accent">{t}</li>
                ))}
              </ul>
            </div>
            <div className="spot border border-line bg-surface/60 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-faint">Skills demonstrated</p>
              <ul className="mt-4 space-y-2.5">
                {project.skills.map((s) => (
                  <li key={s} className="text-[14px] font-semibold text-ink/85">{s}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* previous / next */}
      <nav aria-label="More projects" className="relative px-6 pb-16 sm:px-8 md:px-[4vw]">
        <div className="mx-auto grid max-w-[1400px] gap-5 sm:grid-cols-2">
          <Link to={`/projects/${prev.slug}`} className="spot group border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/50">
            <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-faint"><FiArrowLeft /> Previous</span>
            <span className="mt-2 block font-display text-xl font-bold text-ink">{prev.title}</span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="spot group border border-line bg-surface/60 p-6 text-right transition-colors duration-300 hover:border-accent/50">
            <span className="flex items-center justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-faint">Next <FiArrowRight /></span>
            <span className="mt-2 block font-display text-xl font-bold text-ink">{next.title}</span>
          </Link>
        </div>
      </nav>

      <CtaBand />
    </PageShell>
  );
}
