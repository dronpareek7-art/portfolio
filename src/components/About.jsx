import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// ✏️ Edit your story here
const intro = [
  "I'm a full stack developer based in Jaipur. I started with HTML, CSS, JavaScript and React.js, building responsive, user-friendly interfaces with Tailwind CSS, and I now build the backend side with Node.js, Express.js and MongoDB.",
  "I've shipped several projects live on Vercel and Render, integrate REST APIs, Firebase and payment gateways, and care about clean code, reusable components and modern UI design.",
];

export default function About() {
  return (
    <section id="about" className="relative px-6 pb-8 pt-16 md:px-[4vw] md:pt-24">
      <div className="relative mx-auto max-w-[1400px]">
        <div className="h-px w-full bg-accent/30" />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-8%" }}
          className="overflow-hidden py-6 md:py-10"
        >
          <motion.h2
            variants={{ hidden: { y: "105%" }, show: { y: 0 } }}
            transition={{ duration: 1, ease }}
            style={{ fontSize: "min(13rem, calc((100vw - 3rem) / 6.6))" }}
            className="text-center font-display font-extrabold uppercase leading-[0.95] tracking-[-0.02em] text-ink"
          >
            About
          </motion.h2>
        </motion.div>

        <div className="mt-8 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-16">
          <h3 className="font-display text-[1.65rem] font-bold leading-[1.25] tracking-tight text-ink md:text-[2.1rem]">
            Building digital experiences with <span className="text-accent">precision</span> and{" "}
            <span className="text-soft">passion</span>.
          </h3>
          <div className="max-w-[38rem] space-y-5 text-[14px] font-medium leading-[1.8] text-muted md:text-[15px]">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
