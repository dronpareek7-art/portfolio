import { FiDownload, FiExternalLink } from "react-icons/fi";
import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ResumeViewer from "../components/ResumeViewer.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import CtaBand from "../components/CtaBand.jsx";
import { profile } from "../data/profile.js";

const glance = [
  { title: "Experience", lines: ["Web Developer, iShivax", "Jun 2026 - present", "Internship, Full Stack Learning", "Mar 2026 - Jun 2026"] },
  { title: "Education", lines: ["BCA, KKC PG College, Churu", "2024 - 2027, CGPA 8.5", "Full Stack Web Development training"] },
  { title: "Core stack", lines: ["React.js, JavaScript, Tailwind CSS", "Node.js, Express.js, REST APIs", "MongoDB, Mongoose, Firebase", "Git, GitHub, Postman, Vercel, Render"] },
];

export default function ResumePage() {
  const { file, downloadName, updated } = profile.resume;
  return (
    <PageShell>
      <PageHeader
        label="RESUME"
        title="Resume"
        actions={
          <>
            <a
              href={file}
              download={downloadName}
              className="inline-flex items-center gap-3 bg-ink px-6 py-4 font-mono text-[13px] font-semibold text-bg shadow-[5px_5px_0_rgb(var(--accent)/0.35)] transition-all duration-300 hover:bg-accent hover:shadow-[2px_2px_0_rgb(var(--ink)/0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <FiDownload /> Download PDF
            </a>
            <a
              href={file}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 text-[13px] font-semibold text-muted transition-colors hover:text-accent sm:inline-flex"
            >
              Open in new tab <FiExternalLink />
            </a>
            <span className="border border-dashed border-line bg-chip/50 px-4 py-3 font-mono text-[12px] text-muted">Last updated: {updated}</span>
          </>
        }
      >
        A summary of my education, technical background and projects.
      </PageHeader>

      <section className="relative px-6 pb-14 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1100px]">
          <ResumeViewer />
        </div>
      </section>

      <section className="relative px-6 pb-16 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1100px]">
          <SectionLabel>AT A GLANCE</SectionLabel>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {glance.map((g) => (
              <li key={g.title} className="spot border border-line bg-surface/60 p-6">
                <h3 className="font-display text-lg font-bold text-ink">{g.title}</h3>
                <ul className="mt-4 space-y-2 text-[14px] font-medium text-muted">
                  {g.lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
