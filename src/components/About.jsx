import { motion } from "framer-motion";
import { FiBriefcase, FiMapPin, FiBookOpen, FiSend } from "react-icons/fi";
import { ease } from "../lib/motion.js";

// ✏️ Edit your story here
const story = [
  "I'm Drona, a full stack developer from Jaipur who likes turning ideas into products people actually use. I started with HTML, CSS and JavaScript, fell for React.js, and now build features end to end with Node.js, Express.js and MongoDB.",
  "At iShivax I build React.js interfaces, integrate a large number of APIs (including OTT platform APIs), implement Razorpay and CCAvenue payment gateways on the frontend and ship real-time features with Socket.IO. Before that, a Full Stack Learning internship taught me to take a brief from idea to a deployed product.",
  "I build with scale in mind and optimize what users actually feel: modular APIs, pagination, skeleton loaders, reusable components and code that another developer can pick up on day one. I have 50+ repositories on GitHub, and right now I'm building a full Project Management SaaS on the MERN stack.",
];

const facts = [
  { Icon: FiMapPin, label: "Based in", value: "Jaipur, Rajasthan" },
  { Icon: FiBriefcase, label: "Currently", value: "Web Developer at iShivax" },
  { Icon: FiBookOpen, label: "Studying", value: "BCA, CGPA 8.5 (2027)" },
  { Icon: FiSend, label: "Open to", value: "New projects & collaborations" },
];

export default function About() {
  return (
    <section className="relative px-6 pb-12 pt-4 md:px-[4vw]">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-2 md:gap-16">
          <h2 className="font-display text-[1.65rem] font-bold leading-[1.25] tracking-tight text-ink md:text-[2.1rem]">
            Building digital experiences with <span className="text-accent">precision</span> and{" "}
            <span className="text-soft">passion</span>.
          </h2>
          <div className="max-w-[38rem] space-y-5 text-[14px] font-medium leading-[1.85] text-muted md:text-[15px]">
            {story.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ Icon, label, value }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.7, ease, delay: i * 0.07 }}
              className="spot border border-line bg-surface/60 p-5"
            >
              <Icon className="text-lg text-accent" />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.15em] text-faint">{label}</p>
              <p className="mt-1 text-[15px] font-bold text-ink">{value}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
