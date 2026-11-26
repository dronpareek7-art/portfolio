import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";

/**
 * The terminal's brain. No cloud AI: it matches commands and keywords against the
 * real portfolio data. Returns { lines, action }.
 *   line   = "text"  |  { text, to }  (internal link)  |  { text, href }  (external link)  | { text, tone }
 *   action = { type: "navigate", to } | { type: "theme" } | { type: "clear" } | { type: "close" }
 */

const PAGES = [
  ["home", "/", "Hero and highlights"],
  ["about", "/about", "My story, experience and education"],
  ["projects", "/projects", "Everything I have built"],
  ["skills", "/skills", "Tech stack and tools"],
  ["resume", "/resume", "Read or download my CV"],
  ["play", "/play", "Games, because why not"],
  ["contact", "/contact", "Get in touch"],
];

export const QUICK_COMMANDS = ["help", "ls", "projects", "about", "skills", "experience", "resume", "contact", "play", "theme"];
export const SUGGESTIONS = [
  "What are your skills?",
  "Tell me about your experience",
  "Which projects have you built?",
  "Are you available for work?",
  "How can I contact you?",
];

const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9+.#\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const link = (text, to) => ({ text, to });
const ext = (text, href) => ({ text, href });
const dim = (text) => ({ text, tone: "dim" });
const ok = (text) => ({ text, tone: "ok" });

/* ---------- answers ---------- */

const A = {
  help: () => [
    "Ask me anything about Drona in plain English, or use a command:",
    "",
    ok("about        who I am"),
    ok("skills       my tech stack"),
    ok("projects     what I have built"),
    ok("experience   where I have worked"),
    ok("education    where I study"),
    ok("resume       open my CV"),
    ok("contact      how to reach me"),
    ok("play         open the games"),
    ok("ls           list all pages"),
    ok("cd <page>    go to a page, e.g. cd projects"),
    ok("theme        switch light / dark"),
    ok("clear        clear the screen"),
    "",
    dim("Tip: use ArrowUp for previous commands and Tab to autocomplete."),
  ],

  ls: () => [
    ...PAGES.map(([name, to, note]) => link(`${(name + "/").padEnd(10)} ${note}`, to)),
    "",
    dim("Click a line, or type: cd <page>"),
  ],

  about: () => [
    `I'm ${profile.name}, a full stack developer from ${profile.location}.`,
    "I build web apps end to end with React.js, Node.js, Express.js and MongoDB, and I currently work as a Web Developer at iShivax.",
    "I have 50+ repositories on GitHub, I'm finishing a BCA (CGPA 8.5), and I care about clean code, scalable APIs and fast interfaces.",
    link("Read my full story →", "/about"),
  ],

  skills: () => [
    "Frontend   React.js, JavaScript, HTML, CSS, Tailwind CSS, WordPress",
    "Backend    Node.js, Express.js, REST APIs, Socket.IO",
    "Database   MongoDB, Mongoose, Firebase, Cloudinary",
    "Tools      Git, GitHub, Postman, Vercel, Render",
    "",
    "Roles I fit: MERN Stack, Full Stack, Frontend, Backend and REST API developer.",
    link("Open the skills page →", "/skills"),
  ],

  projects: () => [
    "Featured projects (50+ repositories on GitHub in total):",
    "",
    ...projects.map((p) => link(`▸ ${p.title}${p.status === "in-progress" ? " (in progress)" : ""}: ${p.tags.slice(0, 4).join(", ")}`, `/projects/${p.slug}`)),
    "",
    link("See all projects →", "/projects"),
    ext("Browse all repositories on GitHub →", profile.github.url),
  ],

  current: () => projectAnswer("project-management-saas"),

  github: () => [
    `I have ${profile.github.repos} repositories on GitHub, and many of them are live.`,
    "The best ones are on the projects page.",
    ext(`github.com/${profile.github.handle} →`, profile.github.url),
    link("Featured projects →", "/projects"),
  ],

  apis: () => [
    "At work I've integrated a large number of APIs, including APIs for OTT (streaming) platforms.",
    "In my own projects: TMDB (Movies Hub) and PokeAPI (Pokémon World). I handle loading, error and empty states and test endpoints in Postman.",
  ],

  experience: () => [
    "Web Developer, iShivax (Jun 2026 - present, full time)",
    "  Frontend and backend features with React.js, Node.js, Express.js and MongoDB. Lots of API integrations (including OTT platform APIs), Razorpay and CCAvenue payment gateways on the frontend, and real-time features with Socket.IO.",
    "",
    "Full Stack Developer, Full Stack Learning (Mar 2026 - Jun 2026, internship)",
    "  Built responsive interfaces and REST APIs on real project briefs.",
    link("Full timeline →", "/about"),
  ],

  education: () => [
    "BCA (Bachelor of Computer Application), KKC PG College, Churu",
    "  Jul 2024 - Jul 2027, CGPA 8.5, currently in semester 5 of 6.",
    "Full Stack Web Development training, Full Stack Learning (Aug 2025 - Jun 2026).",
  ],

  contact: () => [
    `Email     ${profile.email}`,
    `Phone     ${profile.phone}`,
    ext(`LinkedIn  ${profile.linkedin.handle}`, profile.linkedin.url),
    ext(`GitHub    ${profile.github.handle}`, profile.github.url),
    "",
    link("Or use the contact form →", "/contact"),
  ],

  hire: () => [
    "Yes. I'm open to new projects and collaborations.",
    "The quickest way is an email or the contact form, tell me a bit about the project and I'll get back to you.",
    link("Contact form →", "/contact"),
    link("Download my resume →", "/resume"),
  ],

  location: () => [
    `I'm based in ${profile.location}, India.`,
    "For remote or on-site opportunities, drop me a message and we can work it out.",
    link("Contact →", "/contact"),
  ],

  resume: () => [
    "My resume is one click away.",
    link("Open the resume page →", "/resume"),
    ext("Download PDF →", profile.resume.file),
  ],

  play: () => ["There are two games on the Play page: a tech memory match and an emoji movie quiz.", link("Play now →", "/play")],

  why: () => [
    "A few honest reasons:",
    "▸ 50+ GitHub repositories, and many of them are live, not just screenshots.",
    "▸ I build for scale and speed: modular APIs, pagination, optimized frontends.",
    "▸ I own features end to end, from MongoDB to the UI.",
    "▸ I write readable, reusable code, and I keep learning fast.",
    link("See the proof →", "/projects"),
  ],

  frontend: () => [
    "Frontend is where I started. React.js, JavaScript, Tailwind CSS and responsive layouts, with reusable components and Context API for state.",
    "Examples: Movies Hub, Fashion Villa and this portfolio.",
    link("Projects →", "/projects"),
  ],

  backend: () => [
    "On the backend I use Node.js and Express.js to build REST APIs, MongoDB with Mongoose for data, Firebase for auth and Cloudinary for media.",
    "At iShivax I also work with a lot of API integrations and Socket.IO real-time features.",
  ],

  database: () => ["MongoDB with Mongoose is my main database. I also use Firebase (auth and Firestore) and Cloudinary for media storage."],

  realtime: () => ["I've built real-time features with Socket.IO at iShivax, and real-time search and state updates in my React projects."],

  payments: () => ["At iShivax I've implemented Razorpay and CCAvenue payment gateway flows on the frontend (the payment UI and checkout side)."],

  deploy: () => ["I deploy frontends on Vercel and backends on Render, and use Git and GitHub for version control."],

  mern: () => [
    "MERN = MongoDB, Express.js, React.js and Node.js. It's my main stack, and I've used all four in production at iShivax.",
    link("Skills →", "/skills"),
  ],

  theme: () => ["Switching theme..."],

  whoareyou: () => [
    "I'm a small assistant that lives in Drona's portfolio. No cloud AI, I answer from his real profile data.",
    "If I don't know something, the contact form is the fastest way to ask him directly.",
  ],

  hello: () => ["Hey! Ask me about my skills, projects, experience or availability. Type 'help' to see everything I can do."],
  thanks: () => ["Anytime! If you'd like to talk to the real Drona, the contact form is open."],
  joke: () => [
    pick([
      "Why do programmers prefer dark mode? Because light attracts bugs.",
      "A SQL query walks into a bar, walks up to two tables and asks: 'Can I join you?'",
      "There are 10 kinds of people: those who understand binary and those who don't.",
      "I would tell you a UDP joke, but you might not get it.",
    ]),
  ],

  personal: () => [
    "That one's best answered by the real Drona. Send him a message and he'll gladly talk.",
    link("Contact →", "/contact"),
  ],
};

function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/* ---------- free-text intents ---------- */

const INTENTS = [
  { id: "hello", keys: ["hi", "hello", "hey", "namaste", "hola", "yo"], weight: 1 },
  { id: "thanks", keys: ["thanks", "thank you", "thx", "shukriya", "dhanyavad"], weight: 2 },
  { id: "whoareyou", keys: ["who are you", "what are you", "are you ai", "are you a bot", "chatgpt", "bot"], weight: 3 },
  { id: "about", keys: ["about", "yourself", "introduce", "introduction", "who is drona", "who is he", "tell me about", "bio", "story", "background"], weight: 2 },
  { id: "skills", keys: ["skill", "skills", "tech stack", "stack", "technologies", "technology", "tools", "expertise", "good at", "proficient"], weight: 2 },
  { id: "frontend", keys: ["frontend", "front end", "front-end", "react", "reactjs", "react.js", "tailwind", "css", "html", "ui", "javascript", "js"], weight: 2 },
  { id: "backend", keys: ["backend", "back end", "back-end", "node", "nodejs", "node.js", "express", "expressjs", "api", "rest", "server"], weight: 2 },
  { id: "database", keys: ["database", "db", "mongodb", "mongo", "mongoose", "firebase", "firestore", "cloudinary", "sql", "nosql"], weight: 2 },
  { id: "realtime", keys: ["socket", "socket.io", "real time", "realtime", "real-time", "websocket", "live updates", "live chat"], weight: 3 },
  { id: "apis", keys: ["apis", "ott", "api integration", "integrate", "integrated", "integration", "third party", "streaming"], weight: 3 },
  { id: "github", keys: ["repos", "repo", "repositories", "repository", "how many projects", "how many repos", "50"], weight: 4 },
  { id: "current", keys: ["currently", "right now", "working on", "building", "in progress", "current project", "next project", "latest project", "new project"], weight: 3 },
  { id: "payments", keys: ["payment", "payments", "razorpay", "ccavenue", "gateway"], weight: 3 },
  { id: "deploy", keys: ["deploy", "deployment", "vercel", "render", "hosting", "git", "github", "version control"], weight: 2 },
  { id: "mern", keys: ["mern", "full stack", "fullstack", "full-stack"], weight: 3 },
  { id: "projects", keys: ["project", "projects", "built", "build", "work samples", "portfolio", "made", "created", "apps"], weight: 2 },
  { id: "experience", keys: ["experience", "job", "jobs", "company", "ishivax", "worked", "working", "career", "intern", "internship", "employment", "current role", "role"], weight: 2 },
  { id: "education", keys: ["education", "college", "degree", "bca", "study", "studies", "university", "cgpa", "grades", "marks", "qualification", "semester", "student"], weight: 2 },
  { id: "contact", keys: ["contact", "email", "mail", "phone", "number", "call", "linkedin", "github", "reach", "message", "connect", "whatsapp", "social"], weight: 2 },
  { id: "hire", keys: ["hire", "hiring", "available", "availability", "freelance", "open to", "work with you", "work together", "collaborate", "collaboration", "opportunity", "opportunities", "vacancy", "job offer", "recruit", "recruiter"], weight: 3 },
  { id: "location", keys: ["where", "location", "based", "city", "jaipur", "rajasthan", "india", "relocate", "remote", "live in"], weight: 2 },
  { id: "resume", keys: ["resume", "cv", "curriculum", "download"], weight: 3 },
  { id: "play", keys: ["game", "games", "play", "fun", "bored", "quiz", "memory"], weight: 2 },
  { id: "why", keys: ["why hire", "why should", "strengths", "strength", "best", "unique", "special", "different", "stand out", "choose you", "pick you"], weight: 3 },
  { id: "joke", keys: ["joke", "funny", "laugh", "humor", "humour"], weight: 3 },
  { id: "personal", keys: ["salary", "age", "old", "married", "girlfriend", "hobby", "hobbies", "family", "religion", "address", "ctc", "expected", "notice period", "birthday"], weight: 3 },
];

const PROJECT_KEYS = {
  "project-management-saas": ["saas", "project management", "task manager", "task management", "kanban", "workspace", "workspaces", "jira", "trello"],
  "movies-hub": ["movies hub", "movie hub", "moviehub", "movies", "tmdb"],
  "fashion-villa": ["fashion", "villa", "fashion villa", "clothing", "ecommerce", "e-commerce", "store", "shop"],
  "pokemon-world": ["pokemon", "pokeapi", "pokedex"],
};

function projectAnswer(slug) {
  const p = projects.find((x) => x.slug === slug);
  const out = [`${p.title}${p.status === "in-progress" ? " (in progress)" : ""}: ${p.summary}`, "", ...p.highlights.map((h) => `▸ ${h}`), "", link("Open the case study →", `/projects/${p.slug}`)];
  if (p.liveUrl) out.push(ext("Live demo →", p.liveUrl));
  if (p.githubUrl) out.push(ext("Source code →", p.githubUrl));
  return out;
}

const has = (padded, key) => padded.includes(` ${key} `);

function intentFor(text) {
  const padded = ` ${norm(text)} `;

  // a specific project beats everything else
  for (const [slug, keys] of Object.entries(PROJECT_KEYS)) {
    if (keys.some((k) => has(padded, k))) return { project: slug };
  }

  let best = null;
  let bestScore = 0;
  for (const it of INTENTS) {
    let score = 0;
    for (const k of it.keys) if (has(padded, k)) score += (k.includes(" ") ? 2 : 1) * it.weight;
    if (score > bestScore) {
      best = it.id;
      bestScore = score;
    }
  }
  return best ? { id: best } : null;
}

/* ---------- entry point ---------- */

export function run(raw) {
  const input = raw.trim();
  if (!input) return { lines: [] };
  const [cmdRaw, ...rest] = input.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();
  const arg = norm(rest.join(" "));

  switch (cmd) {
    case "help":
    case "?":
      return { lines: A.help() };
    case "ls":
    case "dir":
      return { lines: A.ls() };
    case "clear":
    case "cls":
      return { lines: [], action: { type: "clear" } };
    case "exit":
    case "quit":
    case "close":
      return { lines: ["Closing the terminal..."], action: { type: "close" } };
    case "theme":
    case "dark":
    case "light":
      return { lines: A.theme(), action: { type: "theme" } };
    case "whoami":
      return { lines: ["visitor. Welcome! I'm Drona's portfolio terminal. Ask me anything about him."] };
    case "pwd":
      return { lines: ["/home/drona/portfolio"] };
    case "date":
      return { lines: [new Date().toString()] };
    case "echo":
      return { lines: [rest.join(" ")] };
    case "sudo":
      return { lines: ["Nice try. Recruiters only get read access here. :)"] };
    case "cd":
    case "open":
    case "goto":
    case "go": {
      const target = arg.replace(/\/$/, "");
      if (!target) return { lines: ["Usage: cd <page>   (try: ls)"] };
      const page = PAGES.find(([name]) => name === target || `/${name}` === target);
      if (page) return { lines: [ok(`Opening ${page[1]} ...`)], action: { type: "navigate", to: page[1] } };
      const proj = projects.find((p) => p.slug === target.replace(/\s+/g, "-") || norm(p.title) === target);
      if (proj) return { lines: [ok(`Opening /projects/${proj.slug} ...`)], action: { type: "navigate", to: `/projects/${proj.slug}` } };
      return { lines: [`cd: ${target}: no such page. Type 'ls' to see all pages.`] };
    }
    default:
      break;
  }

  // a bare page name behaves like a command
  if (A[cmd] && !rest.length && ["about", "skills", "projects", "experience", "education", "contact", "resume", "play"].includes(cmd)) {
    return { lines: A[cmd]() };
  }

  const hit = intentFor(input);
  if (!hit) {
    return {
      lines: [
        "Hmm, I couldn't find that in my notes.",
        "Try one of these:",
        ...SUGGESTIONS.map((s) => dim(`  ▸ ${s}`)),
        "",
        "Or ask Drona directly:",
        link("Contact form →", "/contact"),
      ],
    };
  }
  if (hit.project) return { lines: projectAnswer(hit.project) };
  return { lines: A[hit.id]() };
}
