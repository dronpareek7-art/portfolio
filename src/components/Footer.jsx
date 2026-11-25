import { useRef } from "react";
import { Link } from "react-router-dom";
import usePauseOffscreen from "../lib/usePauseOffscreen.js";
import { FaLinkedin, FaGithub, FaPhone } from "react-icons/fa6";
import { SiGmail, SiReact, SiJavascript, SiNodedotjs, SiExpress, SiMongodb, SiTailwindcss, SiFirebase, SiWordpress } from "react-icons/si";
import { profile } from "../data/profile.js";

const stack = [
  { name: "React.js", Icon: SiReact, color: "#61DAFB" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  { name: "Express", Icon: SiExpress, color: "#cfcfcf" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "Firebase", Icon: SiFirebase, color: "#F5A100" },
  { name: "WordPress", Icon: SiWordpress, color: "#3a9bd1" },
];

const pages = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Resume", to: "/resume" },
  { label: "Play", to: "/play" },
  { label: "Contact", to: "/contact" },
];

const socials = [
  { label: "LinkedIn", href: profile.linkedin.url, Icon: FaLinkedin, color: "#3b8be0", external: true },
  { label: "GitHub", href: profile.github.url, Icon: FaGithub, color: "#f1f1f1", external: true },
  { label: "Email", href: `mailto:${profile.email}`, Icon: SiGmail, color: "#EA4335" },
  { label: "Phone", href: profile.phoneHref, Icon: FaPhone, color: "#4b8cf5" },
];

export default function Footer() {
  const marqueeRef = useRef(null);
  usePauseOffscreen(marqueeRef);

  const row = (suffix) =>
    stack.map(({ name, Icon, color }) => (
      <li key={name + suffix} className="flex shrink-0 items-center gap-4 pr-5 sm:gap-8 sm:pr-8 md:gap-12 md:pr-12">
        <span className="font-display text-[1.6rem] font-extrabold uppercase tracking-tight text-neutral-600 sm:text-[2.4rem] md:text-6xl">{name}</span>
        <Icon style={{ color }} className="text-[1.5rem] sm:text-[2.2rem] md:text-5xl" aria-hidden="true" />
      </li>
    ));

  return (
    <footer className="relative bg-[#1a1a1a] pb-12 pt-14 text-white sm:pt-20 dark:border-t dark:border-line dark:bg-[#04060b] md:pt-28">
      <div className="overflow-hidden" aria-hidden="true">
        <ul ref={marqueeRef} className="marquee flex w-max">
          {row("a")}
          {row("b")}
        </ul>
      </div>

      <nav aria-label="Footer" className="mt-14 md:mt-20">
        <ul className="mx-auto flex max-w-3xl flex-wrap justify-center gap-x-7 gap-y-3 px-6">
          {pages.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                className="font-display text-[15px] font-semibold text-neutral-300 transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="mt-10 flex justify-center gap-7">
        {socials.map(({ label, href, Icon, color, external }) => (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="block text-[26px] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Icon style={{ color }} />
            </a>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-12 h-px w-40 bg-white/15" />
      <p className="mt-8 text-center font-mono text-[12px] text-neutral-400">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
      <p className="mt-3 text-center font-mono text-[11px] text-neutral-600">{profile.location}</p>
    </footer>
  );
}
