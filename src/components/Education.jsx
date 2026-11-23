import { motion } from "framer-motion";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiGit } from "react-icons/si";
import { TbApi } from "react-icons/tb";

const ease = [0.22, 1, 0.36, 1];

// ✏️ Edit your education here
const SEMESTER = 5; // current semester
const TOTAL_SEMESTERS = 6;

const degree = {
  period: "Jul 2024 - Jul 2027",
  title: "Bachelor of Computer Application (BCA)",
  school: "KKC PG College, Churu",
  grade: "8.5",
  focus: "Computer Applications, Programming Fundamentals, Database Management and Software Development.",
};

const training = {
  period: "Aug 2025 - Jun 2026",
  title: "Full Stack Web Development",
  school: "Full Stack Learning",
  text: "Hands-on training that ended in a 3-month internship: built and deployed real-world projects covering frontend, backend, authentication, database management and API integration.",
  points: ["Real-world project development", "Git & GitHub collaboration", "API integration & backend development"],
  tags: [
    { name: "React.js", Icon: SiReact, color: "#61DAFB" },
    { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    { name: "Express.js", Icon: SiExpress, color: "rgb(var(--ink))" },
    { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
    { name: "REST APIs", Icon: TbApi, color: "rgb(var(--accent))" },
    { name: "Git", Icon: SiGit, color: "#F05032" },
  ],
};

const Label = ({ children }) => (
  <div className="flex items-center gap-4">
    <span className="font-mono text-[11px] tracking-[0.15em] text-accent">{children}</span>
    <span className="h-px flex-1 bg-line" />
  </div>
);

const Card = ({ delay = 0, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 36 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ duration: 0.85, ease, delay }}
    className="spot mt-6 border border-line bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40 md:p-8"
  >
    {children}
  </motion.div>
);

const Pill = ({ children }) => (
  <span className="rounded-full bg-chip px-3 py-1 font-mono text-[11px] font-medium text-accent">{children}</span>
);

export default function Education() {
  return (
    <section id="education" className="relative px-6 pb-28 pt-8 md:px-[4vw]">
      <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-2 lg:gap-24">
        {/* Degree */}
        <div>
          <Label>// EDUCATION</Label>
          <Card>
            <div className="flex flex-wrap items-center gap-3">
              <Pill>{degree.period}</Pill>
              <span className="font-mono text-[11px] uppercase tracking-wide text-faint">Pursuing</span>
            </div>
            <h3 className="mt-5 font-display text-[1.5rem] font-bold leading-tight tracking-tight text-ink md:text-[1.8rem]">
              {degree.title}
            </h3>
            <p className="mt-2 text-[15px] font-semibold text-soft">{degree.school}</p>
            <p className="mt-5 max-w-[30rem] text-[14px] font-medium leading-[1.8] text-muted">{degree.focus}</p>

            <div className="mt-7 grid grid-cols-2 gap-4 border-t border-line pt-6">
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight text-ink">{degree.grade}</p>
                <p className="mt-1 font-mono text-[11px] text-faint">CGPA</p>
              </div>
              <div>
                <p className="font-display text-3xl font-extrabold tracking-tight text-ink">2027</p>
                <p className="mt-1 font-mono text-[11px] text-faint">Graduating</p>
              </div>
            </div>

            <div className="mt-6" role="img" aria-label={`Semester ${SEMESTER} of ${TOTAL_SEMESTERS}`}>
              <div className="flex gap-1.5">
                {Array.from({ length: TOTAL_SEMESTERS }).map((_, i) => (
                  <motion.span
                    key={i}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: 0.3 + i * 0.08 }}
                    className={`h-1.5 flex-1 origin-left rounded-full ${i < SEMESTER ? "bg-accent" : "bg-line"}`}
                  />
                ))}
              </div>
              <p className="mt-2 font-mono text-[11px] text-faint">
                Semester {SEMESTER} of {TOTAL_SEMESTERS}
              </p>
            </div>
          </Card>
        </div>

        {/* Training */}
        <div>
          <Label>// TRAINING</Label>
          <Card delay={0.12}>
            <div className="flex flex-wrap items-center gap-3">
              <Pill>{training.period}</Pill>
              <span className="font-mono text-[11px] uppercase tracking-wide text-faint">Completed</span>
            </div>
            <h3 className="mt-5 font-display text-[1.5rem] font-bold leading-tight tracking-tight text-ink md:text-[1.8rem]">
              {training.title}
            </h3>
            <p className="mt-2 text-[15px] font-semibold text-soft">{training.school}</p>
            <p className="mt-5 max-w-[32rem] text-[14px] font-medium leading-[1.8] text-muted">{training.text}</p>
            <ul className="mt-5 space-y-2">
              {training.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[14px] font-medium text-ink/80">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {p}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
              {training.tags.map(({ name, Icon, color }) => (
                <li key={name} className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-[11px] text-ink/70">
                  <Icon style={{ color }} className="text-[14px]" />
                  {name}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  );
}
