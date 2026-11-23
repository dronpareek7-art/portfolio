# Drona Pareek: Portfolio

React + Vite + Tailwind CSS + framer-motion + react-icons

```bash
npm install
npm run dev
```

## Where to edit
- Contact details / social links: `src/data/profile.js`
- Nav links and counts: `src/components/Navbar.jsx` (`links`)
- Intro loader: `src/components/Loader.jsx`; hero intro (letter reveal, typed role): `src/components/Hero.jsx`
- Photo + colour "scratch" effect: `src/components/PhotoReveal.jsx` (`BRUSH`, `FADE`, `INTRO_*`)
- Section content: `About`, `Experience`, `Projects`, `Skills`, `Education`, `Contact`

## Theme
Light and dark colours are CSS variables in `src/index.css` (`:root` and `.dark`).
Components use the Tailwind tokens `bg-bg`, `text-ink`, `text-muted`, `border-line`, `text-accent`, ...
so a colour change in one place updates the whole site. The choice is saved in `localStorage`
and the first visit follows the OS setting.
