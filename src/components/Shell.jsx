/** Faint vertical grid lines behind page content */
const Grid = () => (
  <div className="pointer-events-none absolute inset-x-0 bottom-0 top-10 hidden md:flex" aria-hidden="true">
    {Array.from({ length: 7 }).map((_, i) => (
      <div key={i} className="h-full flex-1 border-l border-ink/[0.06]" />
    ))}
  </div>
);

/** Content that slides up over the pinned hero (Home page) */
export function SlideOver({ children }) {
  return (
    <div className="ambient relative z-10 rounded-t-[1.75rem] border-t border-ink/10 bg-bg shadow-[0_-24px_60px_rgba(22,22,22,0.14)] dark:shadow-[0_-30px_90px_rgba(111,155,255,0.14)] md:rounded-t-[2.5rem]">
      <Grid />
      {children}
    </div>
  );
}

/** Background for every normal inner page */
export function PageShell({ children }) {
  return (
    <div className="ambient relative min-h-screen bg-bg">
      <Grid />
      {children}
    </div>
  );
}
