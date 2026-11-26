import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiSocketdotio, SiHtml5, SiCss, SiJavascript } from "react-icons/si";

const ease = [0.22, 1, 0.36, 1];

// ✏️ Edit your experience here (newest first)
const experience = [
  {
    period: "Jun 2026 - Present",
    type: "Full time",
    role: "Web Developer",
    company: "iShivax",
    location: "Jaipur, Rajasthan",
    text: "Owning features across the stack: React.js interfaces, Node.js and Express.js APIs and MongoDB data models. I integrate a large number of APIs, including OTT platform APIs, implement Razorpay and CCAvenue payment gateways on the frontend, and ship real-time features with Socket.IO.",
    tags: [
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", Icon: SiExpress, color: "rgb(var(--ink))" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "Socket.IO", Icon: SiSocketdotio, color: "#25c2a0" },
    ],
  },
  {
    period: "Mar 2026 - Jun 2026",
    type: "Internship",
    role: "Full Stack Developer",
    company: "Full Stack Learning",
    location: "Jaipur, Rajasthan",
    text: "Went from fundamentals to shipping in three months: responsive interfaces with HTML, CSS, JavaScript and React.js, plus REST APIs with Node.js, Express.js and MongoDB, built on real project briefs from start to finish.",
    tags: [
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#D9B800" },
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 65%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  return (
    <section id="experience" className="relative px-6 pb-20 pt-6 md:px-[4vw] md:pt-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.15em] text-accent">// EXPERIENCE</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div ref={ref} className="relative mt-12 space-y-10 md:mt-16 md:space-y-16">
          {/* centre line: grey track + blue fill that follows the scroll */}
          <div className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-line lg:block" aria-hidden="true">
            <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top bg-accent" />
          </div>

          {experience.map((e, i) => {
            const left = i % 2 === 0;
            return (
              <div key={e.role + e.period} className="relative lg:grid lg:grid-cols-2 lg:gap-x-24">
                {/* node + connector */}
                <span className="absolute left-1/2 top-[36px] z-10 hidden h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-accent bg-bg lg:block" aria-hidden="true" />
                <span
                  className={`absolute top-[43px] hidden h-px w-[41px] bg-line lg:block ${left ? "right-1/2 mr-[7px]" : "left-1/2 ml-[7px]"}`}
                  aria-hidden="true"
                />

                <motion.article
                  initial={{ opacity: 0, x: left ? -48 : 48 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-12%" }}
                  transition={{ duration: 0.9, ease }}
                  className={`spot relative overflow-hidden border border-line bg-surface/60 p-6 transition-colors duration-300 hover:border-accent/50 md:p-8 ${left ? "lg:col-start-1" : "lg:col-start-2"}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-4 select-none font-display text-[7rem] font-extrabold leading-none text-ink/[0.05] ${left ? "left-3" : "right-3"}`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-chip px-3 py-1 font-mono text-[11px] font-medium text-accent">{e.period}</span>
                      <span className="font-mono text-[11px] uppercase tracking-wide text-faint">{e.type}</span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.7rem] font-bold leading-tight tracking-tight text-ink md:text-[2rem]">{e.role}</h3>
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 text-[14px]">
                      <span className="text-[17px] font-bold text-soft">{e.company}</span>
                      <span className="h-1 w-1 rounded-full bg-line" />
                      <span className="font-medium text-muted">{e.location}</span>
                    </p>
                    <p className="mt-5 max-w-[32rem] text-[14px] font-medium leading-[1.8] text-muted">{e.text}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {e.tags.map(({ name, Icon, color }) => (
                        <li key={name} className="flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 font-mono text-[11px] text-ink/70">
                          <Icon style={{ color }} className="text-[14px]" />
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              </div>
            );
          })}

          <span className="absolute -bottom-2 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-soft lg:block" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
