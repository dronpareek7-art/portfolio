// ✏️ Add / edit projects here. Each one gets its own page at /projects/<slug>
//
// status:  "in-progress" | "live"   (live projects show a "Live demo" button when liveUrl is set)
// Optional rich sections for the case-study page: featureGroups, stackGroups, approach, roadmap
// roadmapDone: how many roadmap days are finished (leave it out to hide progress markers)
export const projects = [
  {
    slug: "project-management-saas",
    title: "Project Management SaaS",
    category: "Full stack SaaS",
    status: "in-progress",
    cardSummary:
      "A multi-workspace project and task management platform I'm building end to end on the MERN stack: role-based access, invitations, Kanban board, comments, file attachments, real-time notifications and a tested, deployed backend.",
    summary:
      "A multi-tenant project and task management platform in the spirit of Jira and Trello. Teams create workspaces, invite members with Admin, Manager or Member roles, organise work into projects and tasks, and collaborate on a drag-and-drop Kanban board with comments, file attachments, activity logs and real-time notifications. I'm building it on the MERN stack with security and data isolation designed in from day one.",
    liveUrl: "",
    githubUrl: "",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.IO", "JWT"],
    role: "Solo developer. I'm designing the data model, REST API, role-based access control and real-time layer, building the React interface, and deploying it to production.",
    highlights: [
      "Multi-workspace architecture where every API checks workspace membership and permissions on the backend, so one team can never see another team's data",
      "Role-based access control (Admin, Manager, Member) enforced by middleware, including protection against removing or demoting the last Admin",
      "Secure authentication with bcrypt-hashed passwords and JWT stored in HTTP-only cookies",
      "Invitation system with hashed, expiring tokens, duplicate prevention and revoke support",
      "Search, filters, sorting and pagination on list APIs, plus dashboard statistics from MongoDB aggregation pipelines",
      "Real-time notifications over authenticated Socket.IO rooms",
    ],
    skills: ["System design", "RBAC & security", "REST API design", "Real-time systems", "Testing"],
    approach: "API first. Every feature starts as a backend endpoint, gets tested in Postman, then gets its React interface. Working code is pushed to GitHub every day.",
    featureGroups: [
      { title: "Auth & security", items: ["Register, login, session check and logout", "JWT in HTTP-only cookies, bcrypt password hashing", "Login rate limiting, Helmet and strict CORS", "Request validation on every endpoint"] },
      { title: "Workspaces & roles", items: ["Multiple workspaces per user with a workspace switcher", "Member management with Admin, Manager and Member roles", "Permission checks in backend middleware, not just hidden buttons", "Last-Admin safeguards"] },
      { title: "Invitations", items: ["Invite teammates by email with a chosen role", "Secure token stored only as a hash", "Expiry, accept and revoke flows", "Duplicate pending invites prevented"] },
      { title: "Projects & tasks", items: ["Full CRUD for projects and tasks", "Assignment limited to workspace members", "Status, priority, labels and due dates", "Search, filter, sort and paginate"] },
      { title: "Collaboration", items: ["Drag-and-drop Kanban board with @dnd-kit", "Task comments with edit and delete", "File attachments (Multer + ImageKit/Cloudinary)", "Workspace activity feed"] },
      { title: "Real-time & insights", items: ["Notifications with unread counts", "Live updates through Socket.IO rooms", "Room access verified against membership", "Dashboard analytics via aggregation pipelines"] },
    ],
    stackGroups: [
      { title: "Frontend", items: ["React", "Vite", "Tailwind CSS", "@dnd-kit", "Socket.IO client"] },
      { title: "Backend", items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "bcrypt", "Multer", "Socket.IO"] },
      { title: "Quality & tooling", items: ["Jest", "Supertest", "Postman", "Git & GitHub"] },
      { title: "Deployment", items: ["Render", "Vercel", "MongoDB Atlas"] },
    ],
   
  },

  {
    slug: "movies-hub",
    title: "Movies Hub",
    category: "Web app",
    status: "live",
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
    slug: "fashion-villa",
    title: "Fashion Villa",
    category: "E-commerce",
    status: "live",
    summary:
      "A fashion e-commerce web app built with React and Vite and deployed live on Vercel. The complete source code is public on GitHub.",
    liveUrl: "https://fashion-villa-ecommerce.vercel.app",
    githubUrl: "",
    tags: ["React.js", "Vite", "E-commerce"],
    role: "Built and deployed end to end with React and Vite.",
    // ✏️ Add the real features here (products, cart, filters, checkout...) so recruiters see what it does
    highlights: [
      "Built with React and Vite",
      "Live on Vercel, ready to open and try",
      "Full source code available on GitHub",
    ],
    skills: ["React.js", "E-commerce UI", "Deployment"],
  },

  {
    slug: "pokemon-world",
    title: "Pokémon World",
    category: "Web app",
    status: "live",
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
