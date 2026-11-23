import { motion, useTransform } from "framer-motion";

// DP monogram: two monoline letters drawn as layered strokes (tan edge + coloured band)
// Right letter first, and its path starts at the top right, so the loader draws from there.
const PATHS = ["M93 12A15 15 0 0 1 93 42H72V62M72 12H93", "M40 12A24 24 0 0 1 40 60H12V12Z"];
const STATIC_PATHS = ["M12 12H40A24 24 0 0 1 40 60H12Z", "M72 62V12H93A15 15 0 0 1 93 42H72"];

const common = { fill: "none", strokeLinejoin: "round", strokeLinecap: "round" };

/** Loader version: `progress` is a framer MotionValue 0..1 (outline draws, band goes dark -> grey -> blue). */
function ProgressLogo({ progress, className, edge }) {
  const outline = useTransform(progress, [0, 0.62], [0, 1]);
  const bandLen = useTransform(progress, [0.06, 0.7], [0, 1]);
  const bandColor = useTransform(
    progress,
    [0, 0.3, 0.42, 0.8, 0.95],
    ["#171717", "#171717", "#7f8b9b", "#7f8b9b", "#2f5083"]
  );
  return (
    <svg viewBox="0 0 116 74" role="img" aria-label="Drona Pareek logo" className={className} {...common}>
      {PATHS.map((d, i) => (
        <motion.path key={`e${i}`} d={d} stroke={edge} strokeWidth={12} style={{ pathLength: outline }} />
      ))}
      {PATHS.map((d, i) => (
        <motion.path key={`b${i}`} d={d} strokeWidth={9} style={{ pathLength: bandLen, stroke: bandColor }} />
      ))}
    </svg>
  );
}

export default function Logo({ className = "", progress, edge = "#c4a27f", band = "#9aa7ba" }) {
  if (progress) return <ProgressLogo progress={progress} className={className} edge={edge} />;
  const layers = [
    { w: 12, c: edge, o: 1 },
    { w: 8.5, c: band, o: 1 },
    { w: 1.2, c: edge, o: 0.85 },
  ];
  return (
    <svg viewBox="0 0 116 74" role="img" aria-label="Drona Pareek logo" className={className} {...common}>
      {layers.map((l) =>
        STATIC_PATHS.map((d, pi) => (
          <path key={`${l.w}-${pi}`} d={d} stroke={l.c} strokeWidth={l.w} opacity={l.o} />
        ))
      )}
    </svg>
  );
}
