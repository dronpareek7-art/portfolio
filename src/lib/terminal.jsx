import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const TerminalContext = createContext({ isOpen: false, open: () => {}, close: () => {}, ask: () => {}, seed: "" });

export function TerminalProvider({ children }) {
  const [isOpen, setOpen] = useState(false);
  const [seed, setSeed] = useState("");

  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  // open the terminal and run a question straight away
  const ask = useCallback((q) => {
    setSeed(q);
    setOpen(true);
  }, []);
  const clearSeed = useCallback(() => setSeed(""), []);

  // "/" opens the terminal (unless you are typing somewhere)
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement;
      const typing = el && (/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName) || el.isContentEditable);
      if (typing) return;
      e.preventDefault();
      setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(() => ({ isOpen, open, close, ask, seed, clearSeed }), [isOpen, open, close, ask, seed, clearSeed]);
  return <TerminalContext.Provider value={value}>{children}</TerminalContext.Provider>;
}

export const useTerminal = () => useContext(TerminalContext);
