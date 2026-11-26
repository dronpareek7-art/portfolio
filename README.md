# Drona Pareek: Portfolio

React + Vite + Tailwind CSS + framer-motion + react-router-dom + react-icons

```bash
npm install
npm run dev
```

## Pages
| Route | What it is |
| --- | --- |
| `/` | Home: hero (rotating roles), numbers, services, selected work, why me, CTA |
| `/about` | Story, experience timeline, education |
| `/projects` | All projects with technology filters |
| `/projects/:slug` | Case study page for one project |
| `/skills` | Skills, tools and the roles I fit |
| `/resume` | Embedded PDF viewer, download button, at-a-glance summary |
| `/contact` | Contact form + details |
| `/play` | Two games: Tech Memory Match and Emoji Movie Quiz |

The terminal ("Ask me" button, or press `/`) answers questions about you from your real data.

## Where to edit
- **Contact details, hero roles, tagline, stats, services:** `src/data/profile.js`
- **Projects and case studies:** `src/data/projects.js` (each project gets its own page automatically). Mark a project `status: "in-progress"` or `"live"`; for the SaaS, set `roadmapDone` (days finished) to show progress on its 15-day plan. Fashion Villa only has a basic description: add its real features to `highlights`.
- **Your story:** `src/components/About.jsx`; timeline: `Experience.jsx`; education: `Education.jsx`; skills: `Skills.jsx`
- **Resume:** replace `public/resume.pdf` with your own file (the one included is a placeholder built from this site's data). Update the date in `profile.resume.updated`.
- **Terminal answers:** `src/lib/askDrona.js`
- **Quiz puzzles:** `BANK` in `src/components/games/EmojiQuiz.jsx`
- **Nav links:** `src/components/Navbar.jsx` (`routes`); footer links: `Footer.jsx` (`pages`)
- **Intro loader:** `src/components/Loader.jsx` (only plays when someone opens `/`)

## Contact form
Works in two modes:
1. **With a free Web3Forms key** (recommended): create `.env` from `.env.example`, set `VITE_WEB3FORMS_KEY`, restart `npm run dev`. Messages arrive in your inbox.
2. **Without a key:** the form opens the visitor's email app with the message pre-filled.

## Deploying
The site uses real URLs (`/projects`), so the host must send every path to `index.html`.
`vercel.json` (Vercel) and `public/_redirects` (Netlify) are already included.

## Theme
Light and dark colours are CSS variables in `src/index.css` (`:root` and `.dark`).
Components use the Tailwind tokens `bg-bg`, `text-ink`, `text-muted`, `border-line`, `text-accent`, ...
so a colour change in one place updates the whole site. The choice is saved in `localStorage`
and light is the default theme.

## Rendering notes
The page layout is a sticky hero with the content sliding over it. To keep this stable on every GPU,
the site deliberately uses **no blur filters and no `backdrop-filter`**, and the content wrapper has no
`overflow-hidden`. Glows are plain CSS gradients (see `.ambient` in `src/index.css`).
Please do not add `blur-*` or `backdrop-blur-*` classes to large or full-width elements.

## Performance notes
- Test smoothness with the production build: `npm run build && npm run preview`
  (`npm run dev` is always slower because React and framer-motion run their debug checks).
- Photos are WebP (about 20 KB each). Keep new images small and in WebP.
- Scroll and pointer handlers must not read layout (`offsetHeight`, `getBoundingClientRect`) on every event.
  Cache the value (see `Hero.jsx`, `PhotoReveal.jsx`) or batch the work with `requestAnimationFrame` (see `App.jsx`).
- Endless animations (`marquee`, `spin-slow`) pause while off screen via `src/lib/usePauseOffscreen.js`.
