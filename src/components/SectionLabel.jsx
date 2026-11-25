/** "// LABEL ———" row used above section titles */
export default function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-[11px] tracking-[0.15em] text-accent">// {children}</span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}
