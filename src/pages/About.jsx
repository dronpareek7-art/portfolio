import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import AboutStory from "../components/About.jsx";
import Experience from "../components/Experience.jsx";
import Education from "../components/Education.jsx";
import CtaBand from "../components/CtaBand.jsx";

export default function AboutPage() {
  return (
    <PageShell>
      <PageHeader label="ABOUT" title="About me">
        The developer behind the projects: how I got here, where I work today and what I&apos;m studying.
      </PageHeader>
      <AboutStory />
      <Experience />
      <Education />
      <CtaBand />
    </PageShell>
  );
}
