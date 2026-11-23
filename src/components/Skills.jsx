import { motion } from "framer-motion";
import { SiReact, SiExpress, SiNodedotjs, SiMongodb, SiMongoose, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiGit, SiGithub, SiSocketdotio, SiWordpress, SiFirebase, SiPostman, SiVercel, SiRender, SiCloudinary } from "react-icons/si";
import { TbApi } from "react-icons/tb";

const ease = [0.22, 1, 0.36, 1];

// ✏️ Add / remove skills here
const groups = [
  {
    title: "Frontend & CMS",
    note: "Fast, responsive interfaces",
    items: [
      { name: "ReactJS", Icon: SiReact, color: "#61DAFB" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F0C800" },
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "WordPress", Icon: SiWordpress, color: "#21759B" },
    ],
  },
  {
    title: "Backend",
    note: "APIs and real-time features",
    items: [
      { name: "NodeJS", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "ExpressJS", Icon: SiExpress, color: "rgb(var(--ink))" },
      { name: "REST APIs", Icon: TbApi, color: "rgb(var(--accent))" },
      { name: "Socket.IO", Icon: SiSocketdotio, color: "#25c2a0" },
    ],
  },
  {
    title: "Database & Media",
    note: "Data modelling and storage",
    items: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", Icon: SiMongoose, color: "#C0392B" },
      { name: "Cloudinary", Icon: SiCloudinary, color: "#3448C5" },
    ],
  },
  {
    title: "Deploy & Version Control",
    note: "Ship, collaborate, maintain",
    items: [
      { name: "Vercel", Icon: SiVercel, color: "rgb(var(--ink))" },
      { name: "Render", Icon: SiRender, color: "#46E3B7" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "rgb(var(--ink))" },
    ],
  },
];

const tools = [
  { name: "Postman", note: "API testing", Icon: SiPostman, color: "#FF6C37" },
  { name: "Firebase", note: "Auth, database and hosting", Icon: SiFirebase, color: "#F5A100" },
];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const item = { hidden: { opacity: 0, y: 26 }, show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } } };

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 pb-16 pt-8 md:px-[4vw]">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.15em] text-accent">// SKILLS</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="mt-12 text-center">
          <h2 className="font-display text-[2.6rem] font-extrabold tracking-tight text-ink md:text-6xl">My Skills</h2>
          <p className="mx-auto mt-4 max-w-md text-[14px] font-medium leading-relaxed text-muted">
            The MERN stack, real-time features and the tooling I use to ship them.
          </p>
        </div>

        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10%" }}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {groups.map((g) => (
            <motion.div
              key={g.title}
              variants={item}
              className="spot border border-line bg-surface/60 p-6 backdrop-blur-sm transition-colors duration-300 hover:border-accent/40"
            >
              <h3 className="font-display text-xl font-bold tracking-tight text-ink">{g.title}</h3>
              <p className="mt-1 text-[13px] font-medium text-soft">{g.note}</p>
              <ul className="mt-6 space-y-3.5">
                {g.items.map(({ name, Icon, color }) => (
                  <li key={name} className="group flex items-center gap-3.5">
                    <Icon style={{ color }} className="text-[26px] transition-transform duration-300 group-hover:scale-110" />
                    <span className="text-[14px] font-semibold text-ink/80">{name}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 border-t border-line pt-12">
          <h3 className="text-center font-display text-2xl font-bold tracking-tight text-ink md:text-3xl">Tools &amp; Software</h3>
          <motion.ul
            variants={list}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10%" }}
            className="mx-auto mt-10 grid max-w-[44rem] gap-5 sm:grid-cols-2"
          >
            {tools.map(({ name, note, Icon, color }) => (
              <motion.li
                key={name}
                variants={item}
                className="spot flex items-center gap-5 border border-line bg-surface/70 px-6 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_14px_30px_rgba(28,43,68,0.08)]"
              >
                <Icon style={{ color }} className="text-[34px]" />
                <div>
                  <p className="font-display text-[16px] font-bold tracking-tight text-ink">{name}</p>
                  <p className="text-[12px] font-medium text-muted">{note}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
