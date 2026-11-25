import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import Terminal from "../components/Terminal.jsx";
import { TerminalProvider } from "../lib/terminal.jsx";
import { ease } from "../lib/motion.js";

const TITLES = {
  "/": "Drona Pareek | MERN Stack Developer",
  "/about": "About | Drona Pareek",
  "/projects": "Projects | Drona Pareek",
  "/skills": "Skills | Drona Pareek",
  "/resume": "Resume | Drona Pareek",
  "/contact": "Contact | Drona Pareek",
  "/play": "Play | Drona Pareek",
};

export default function Layout() {
  const { pathname } = useLocation();

  // every page starts at the top, and gets its own tab title
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const base = `/${pathname.split("/")[1] ?? ""}`;
    document.title = TITLES[pathname] ?? (pathname.startsWith("/projects/") ? "Project | Drona Pareek" : TITLES[base] ?? "Drona Pareek");
  }, [pathname]);

  return (
    <TerminalProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-bg"
      >
        Skip to content
      </a>
      <Navbar />
      <motion.main
        key={pathname}
        id="main"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <Terminal />
    </TerminalProvider>
  );
}
