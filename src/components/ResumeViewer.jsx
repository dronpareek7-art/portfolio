import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiDownload, FiExternalLink, FiFileText } from "react-icons/fi";
import { profile } from "../data/profile.js";

const { file, downloadName } = profile.resume;

/** Embeds the PDF on larger screens, offers open/download on phones (phones cannot show PDFs inline) */
export default function ResumeViewer() {
  // checking | ok | missing. A dev server answers unknown files with index.html, so check the type too.
  const [state, setState] = useState("checking");

  useEffect(() => {
    let alive = true;
    fetch(file, { method: "HEAD" })
      .then((r) => alive && setState(r.ok && (r.headers.get("content-type") || "").includes("pdf") ? "ok" : "missing"))
      .catch(() => alive && setState("missing"));
    return () => {
      alive = false;
    };
  }, []);

  if (state === "missing") {
    return (
      <div className="border border-dashed border-line bg-surface/60 p-10 text-center">
        <FiFileText className="mx-auto text-4xl text-faint" />
        <p className="mt-4 font-display text-xl font-bold text-ink">The resume PDF isn&apos;t available right now</p>
        <p className="mx-auto mt-2 max-w-md text-[14px] font-medium leading-[1.8] text-muted">
          Please <Link to="/contact" className="text-accent underline-offset-4 hover:underline">get in touch</Link> and I&apos;ll send it over.
        </p>
        <p className="mx-auto mt-5 max-w-md font-mono text-[11px] text-faint">Developer note: put your file at public/resume.pdf</p>
      </div>
    );
  }

  return (
    <>
      {/* tablets and desktops */}
      <div className="hidden overflow-hidden border border-line bg-surface/60 md:block">
        {state === "ok" ? (
          <iframe title="Resume (PDF)" src={`${file}#view=FitH`} className="block h-[min(82vh,960px)] w-full bg-white" />
        ) : (
          <div className="grid h-[min(82vh,960px)] place-items-center text-[13px] text-faint">Loading resume...</div>
        )}
      </div>

      {/* phones */}
      <div className="border border-line bg-surface/60 p-8 text-center md:hidden">
        <FiFileText className="mx-auto text-5xl text-accent" />
        <p className="mt-4 font-display text-xl font-bold text-ink">View my resume</p>
        <p className="mx-auto mt-2 max-w-xs text-[13px] font-medium leading-[1.7] text-muted">Phones can&apos;t preview PDFs inside a page, so open it in your PDF viewer.</p>
        <div className="mt-6 flex flex-col gap-3">
          <a href={file} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-ink px-5 py-3.5 font-mono text-[13px] font-semibold text-bg">
            <FiExternalLink /> Open resume
          </a>
          <a href={file} download={downloadName} className="flex items-center justify-center gap-2 border border-line px-5 py-3.5 font-mono text-[13px] font-semibold text-ink">
            <FiDownload /> Download PDF
          </a>
        </div>
      </div>
    </>
  );
}
