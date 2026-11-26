// ✏️ Your details live here (used by Hero, Contact, Terminal, Resume and Footer)
export const profile = {
  name: "Drona Pareek",
  email: "dronpareek7@gmail.com",
  phone: "+91 99837 36942",
  phoneHref: "tel:+919983736942",
  location: "Jaipur, Rajasthan",
  github: { handle: "dronpareek7-art", url: "https://github.com/dronpareek7-art", repos: "50+" },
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

// Numbers shown on the home page (count-up animation)
export const stats = [
  { prefix: "", value: 50, suffix: "+", label: "GitHub repositories, many of them live" },
  { prefix: "", value: 500, suffix: "K+", label: "movie & TV titles searchable in Movies Hub" },
  { prefix: "", value: 100, suffix: "+", label: "Pokémon with live search and type filters" },
  { prefix: "", value: 8, suffix: "+", label: "months building production web apps" },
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
    text: "At work I've integrated a large number of APIs, including APIs for OTT (streaming) platforms, and in my own projects TMDB and PokeAPI. I handle loading, error and empty states properly and test every endpoint in Postman.",
    stack: ["REST APIs", "OTT platform APIs", "Postman", "async/await"],
  },
  {
    key: "realtime",
    title: "Real-time & Payments",
    text: "Live features with Socket.IO, and Razorpay and CCAvenue payment gateway flows implemented on the frontend in production work.",
    stack: ["Socket.IO", "Razorpay", "CCAvenue", "Payment UI"],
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
  { title: "I ship", text: "I have 50+ repositories on GitHub and many of them are live. I care about the last 10%: deployment, error states and mobile." },
  {
    title: "I build for scale and speed",
    text: "Scalable by design: modular REST APIs, pagination on every list, indexed MongoDB queries and aggregation pipelines. Optimized for users: skeleton loaders, lean state and reusable components, so apps stay fast as they grow.",
  },
  { title: "I write code others can read", text: "Consistent structure, clear naming and components another developer can pick up on day one." },
  { title: "I keep learning", text: "From HTML and CSS to the full MERN stack in under two years, with a BCA (CGPA 8.5) alongside." },
];
