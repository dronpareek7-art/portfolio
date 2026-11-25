// ✏️ Add / edit projects here. Each one gets its own page at /projects/<slug>
export const projects = [
  {
    slug: "movies-hub",
    title: "Movies Hub",
    category: "Web app",
    summary:
      "A movie and TV discovery platform on the TMDB API. Search runs in real time across 500K+ titles, Firebase Authentication keeps every user's watchlist, and each movie, show and actor has its own page.",
    liveUrl: "https://movies-hub-black-phi.vercel.app",
    githubUrl: "",
    tags: ["React.js", "TMDB API", "Firebase", "Context API"],
    role: "Designed and built end to end: UI, state management, API integration and deployment on Vercel.",
    highlights: [
      "Real-time fetching across 500K+ movie and TV records from the TMDB API",
      "Firebase Authentication with persistent watchlists per user",
      "Context API state shared across 10+ components",
      "Dynamic routes for movie, TV and actor pages",
    ],
    skills: ["API integration", "Authentication", "State management", "Routing"],
  },
  {
    slug: "budget-calculator",
    title: "Budget Calculator",
    category: "Web app",
    summary:
      "A personal finance tracker that turns monthly income and expenses into live pie and bar charts. State updates in real time and the layout works as well on a phone as on a desktop.",
    liveUrl: "https://budget-calculator-drab-seven.vercel.app/",
    githubUrl: "",
    tags: ["React.js", "Chart.js", "Responsive UI"],
    role: "Designed and built end to end: UI, chart logic and deployment on Vercel.",
    highlights: [
      "Track monthly income and expenses with real-time state updates",
      "Interactive pie and bar charts built with Chart.js",
      "Fully usable on mobile and desktop",
    ],
    skills: ["Data visualisation", "State management", "Responsive design"],
  },
  {
    slug: "e-commerce-store",
    title: "E-commerce Store",
    category: "Web app",
    summary:
      "A storefront with 50+ products and a smooth cart experience, fed by live data from an external REST API. Skeleton loaders cut perceived load time by about 40%, so the store feels quick on first load.",
    liveUrl: "https://e-commerce-react-hrh7.vercel.app/",
    githubUrl: "",
    tags: ["React.js", "REST API", "Reusable components"],
    role: "Designed and built end to end: component library, cart logic, API integration and deployment on Vercel.",
    highlights: [
      "50+ products loaded live from an external REST API",
      "Cart management with smooth interactions",
      "Skeleton loaders that cut perceived load time by about 40%",
      "Reusable components used across the whole storefront",
    ],
    skills: ["REST APIs", "Performance", "Component design", "Cart logic"],
  },
  {
    slug: "pokemon-world",
    title: "Pokémon World",
    category: "Web app",
    summary:
      "An explorer for 100+ Pokémon on the PokeAPI with real-time search, type filters and flip cards that reveal stats and abilities. Written in vanilla JavaScript with async/await and no framework.",
    liveUrl: "https://pokemon-world-alpha.vercel.app/",
    githubUrl: "",
    tags: ["JavaScript", "PokeAPI", "DOM"],
    role: "Designed and built end to end in vanilla JavaScript, deployed on Vercel.",
    highlights: [
      "Real-time search and type filters across 100+ Pokémon",
      "Flip cards that reveal stats and abilities",
      "Async/await data fetching with no framework",
    ],
    skills: ["Vanilla JavaScript", "DOM manipulation", "API integration"],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
