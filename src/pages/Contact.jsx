import { useState } from "react";
import { FiCheck, FiCopy, FiMapPin, FiPhone } from "react-icons/fi";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { PageShell } from "../components/Shell.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ContactForm from "../components/ContactForm.jsx";
import { profile } from "../data/profile.js";

const Label = ({ children }) => <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-ink">{children}</p>;

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the email is still visible and selectable */
    }
  };

  return (
    <PageShell>
      <PageHeader label="CONTACT" title="Contact">
        Have a project, an opening or just a question? Send a message and I&apos;ll get back to you, usually within a day.
      </PageHeader>

      <section className="relative px-6 pb-24 sm:px-8 md:px-[4vw]">
        <div className="mx-auto grid max-w-[1100px] gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <ContactForm />

          <aside className="space-y-9">
            <div>
              <Label>Location</Label>
              <p className="mt-3 flex items-center gap-2.5 text-[15px] font-medium text-ink/85">
                <FiMapPin className="text-accent" /> {profile.location}, India
              </p>
            </div>

            <div>
              <Label>Email</Label>
              <p className="mt-3 break-all border border-dashed border-line bg-chip/50 px-3.5 py-2.5 font-mono text-[13px] text-ink">{profile.email}</p>
              <button
                type="button"
                onClick={copy}
                className="mt-3 inline-flex items-center gap-2 bg-chip px-3.5 py-2 font-mono text-[12px] font-semibold text-ink transition-colors hover:bg-accent hover:text-bg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {copied ? <><FiCheck /> Copied</> : <><FiCopy /> Copy</>}
              </button>
            </div>

            <div>
              <Label>Phone</Label>
              <a href={profile.phoneHref} className="mt-3 inline-flex items-center gap-2.5 text-[15px] font-medium text-ink/85 hover:text-accent">
                <FiPhone className="text-accent" /> {profile.phone}
              </a>
            </div>

            <div>
              <Label>Socials</Label>
              <ul className="mt-3 space-y-3 font-mono text-[13px]">
                <li>
                  <a href={profile.github.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-accent underline-offset-4 hover:underline">
                    <FaGithub /> GitHub ({profile.github.handle})
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 text-accent underline-offset-4 hover:underline">
                    <FaLinkedinIn /> LinkedIn ({profile.linkedin.handle})
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
