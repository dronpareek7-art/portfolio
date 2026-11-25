import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import SkillsGrid from "../components/Skills.jsx";
import Services from "../components/Services.jsx";
import SectionLabel from "../components/SectionLabel.jsx";
import CtaBand from "../components/CtaBand.jsx";

export default function SkillsPage() {
  return (
    <PageShell>
      <PageHeader label="SKILLS" title="Skills & stack">
        The MERN stack, real-time features and the tooling I use to ship them.
      </PageHeader>
      <SkillsGrid />

      <section className="relative px-6 pb-16 pt-6 sm:px-8 md:px-[4vw]">
        <div className="mx-auto max-w-[1400px]">
          <SectionLabel>ROLES I FIT</SectionLabel>
          <h2 className="mb-10 mt-10 max-w-2xl font-display text-[1.9rem] font-bold leading-[1.2] tracking-tight text-ink md:text-[2.6rem]">
            Frontend, backend or <span className="text-accent">both</span>.
          </h2>
          <Services />
        </div>
      </section>

      <CtaBand />
    </PageShell>
  );
}
