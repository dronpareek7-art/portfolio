import { Link } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";

export default function NotFound() {
  return (
    <PageShell>
      <PageHeader
        label="404"
        title="Page not found"
        actions={
          <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-semibold text-bg transition-colors duration-300 hover:bg-accent">
            <FiArrowLeft /> Back to home
          </Link>
        }
      >
        That page doesn&apos;t exist (or it moved). Try the menu, or press / to open the terminal and type <code className="font-mono text-ink">ls</code>.
      </PageHeader>
      <div className="h-40" />
    </PageShell>
  );
}
