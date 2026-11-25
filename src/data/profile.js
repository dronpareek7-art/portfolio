// ✏️ Your details live here (used by Hero, Contact, Terminal, Resume and Footer)
export const profile = {
  name: "Drona Pareek",
  email: "dronpareek7@gmail.com",
  phone: "+91 99837 36942",
  phoneHref: "tel:+919983736942",
  location: "Jaipur, Rajasthan",
  github: { handle: "dronpareek7-art", url: "https://github.com/dronpareek7-art" },
  linkedin: { handle: "drona-pareek", url: "https://www.linkedin.com/in/drona-pareek" },

  // The hero types these one after another (keep each under ~22 characters)
  roles: [
    "MERN Stack Developer",
    "Full Stack Developer",
    "Frontend Developer",
    "Backend Developer",
    "React.js Developer",
    "Node.js Developer",
    "REST API Developer",
    "Real-time Web Developer",
  ],

  tagline: "I design and build fast, scalable web apps end to end, from React interfaces to Node.js APIs, and ship them live.",

  // Resume: put your PDF at  public/resume.pdf  (or change the path here)
  resume: {
    file: "/resume.pdf",
    downloadName: "Drona-Pareek-Resume.pdf",
    updated: "24th Nov 2026",
  },
};

// Numbers that come from the projects themselves
export const stats = [
  { prefix: "", value: 500, suffix: "K+", label: "movie & TV titles searchable in Movies Hub" },
  { prefix: "", value: 50, suffix: "+", label: "products in the e-commerce storefront" },
  { prefix: "~", value: 40, suffix: "%", label: "faster perceived load with skeleton loaders" },
  { prefix: "", value: 4, suffix: "", label: "projects live on Vercel" },
];

// What I can do (shown on Home). `stack` are small chips.
export const services = [
  {
    key: "frontend",
    title: "Frontend Development",
    text: "Responsive, accessible interfaces in React.js and Tailwind CSS: reusable components, Context API state and animation that feels smooth instead of heavy.",
    stack: ["React.js", "Tailwind CSS", "JavaScript", "HTML & CSS"],
  },
  {
    key: "backend",
    title: "Backend Development",
    text: "Clean REST APIs with Node.js and Express.js, MongoDB and Mongoose data models, Firebase authentication and Cloudinary for media.",
    stack: ["Node.js", "Express.js", "MongoDB", "Mongoose"],
  },
  {
    key: "fullstack",
    title: "MERN Stack Delivery",
    text: "I take a feature from database to UI and out to production, deployed on Vercel and Render, so nothing gets lost between frontend and backend.",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    key: "api",
    title: "API Integration",
    text: "Connecting apps to external REST APIs such as TMDB and PokeAPI, handling loading and error states properly and testing every endpoint in Postman.",
    stack: ["REST APIs", "Postman", "async/await"],
  },
  {
    key: "realtime",
    title: "Real-time & Payments",
    text: "Live features with Socket.IO, and payment flows with Razorpay and CCAvenue integrated into production work.",
    stack: ["Socket.IO", "Razorpay", "CCAvenue"],
  },
  {
    key: "cms",
    title: "WordPress & CMS",
    text: "When a client needs a site they can edit themselves, I build it in WordPress without giving up speed or clean design.",
    stack: ["WordPress", "Responsive UI"],
  },
];

// Short reasons to work with me (shown on Home)
export const principles = [
  { title: "I ship", text: "Every project listed here is live. I care about the last 10%: deployment, error states, mobile." },
  { title: "I think about speed", text: "Skeleton loaders, lean state and reusable components. The store feels about 40% faster on first load." },
  { title: "I write code others can read", text: "Consistent structure, clear naming and components another developer can pick up on day one." },
  { title: "I keep learning", text: "From HTML and CSS to the full MERN stack in under two years, with a BCA (CGPA 8.5) alongside." },
];
