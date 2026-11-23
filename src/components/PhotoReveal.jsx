import { useEffect, useRef } from "react";
import grayPhoto from "../assets/drona-gray.png";
import colorPhoto from "../assets/drona-color.png";

const SCALE = 2; // canvas resolution multiplier (sharper edges)
const BRUSH = 58; // brush radius in photo pixels
const FADE = 0.03; // how fast colour fades back to gray (higher = faster)
const IDLE_FRAMES = 150; // stop animating this many frames after the last stroke

// Intro hint: one automatic scratch across the face after the page loads
// (points are fractions of the photo width/height)
const INTRO_DELAY = 2600; // ms, after the photo has risen into place
const INTRO_MS = 1200;
const INTRO_PATH = [
  [0.3, 0.3],
  [0.68, 0.3],
  [0.68, 0.4],
  [0.3, 0.41],
  [0.3, 0.5],
  [0.68, 0.51],
  [0.62, 0.6],
  [0.38, 0.6],
];

/**
 * Gray photo underneath, colour photo on a canvas above it.
 * Moving the cursor "scratches" colour into the photo along a soft trail,
 * which fades back to gray after a moment.
 */
export default function PhotoReveal() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d");
    const img = new Image();

    let W = 0;
    let H = 0;
    let raf = 0;
    let last = null;
    let ready = false;
    let running = false;
    let idle = 0;

    const render = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, 0, 0, W, H);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = "source-over";
    };

    const tick = () => {
      // fade older strokes a little every frame
      mctx.globalCompositeOperation = "destination-out";
      mctx.fillStyle = `rgba(0,0,0,${FADE})`;
      mctx.fillRect(0, 0, W, H);
      mctx.globalCompositeOperation = "source-over";

      idle += 1;
      if (idle > IDLE_FRAMES) {
        mctx.clearRect(0, 0, W, H);
        ctx.clearRect(0, 0, W, H);
        running = false;
        return;
      }
      render();
      raf = requestAnimationFrame(tick);
    };

    const stamp = (x, y) => {
      const r = BRUSH * SCALE;
      const g = mctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(0,0,0,0.5)");
      g.addColorStop(0.55, "rgba(0,0,0,0.3)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      mctx.fillStyle = g;
      mctx.beginPath();
      mctx.arc(x, y, r, 0, Math.PI * 2);
      mctx.fill();
    };

    const paint = (x, y) => {
      idle = 0;
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / (BRUSH * SCALE * 0.25)));
        for (let i = 1; i <= steps; i += 1) {
          stamp(last.x + (dx * i) / steps, last.y + (dy * i) / steps);
        }
      } else {
        stamp(x, y);
      }
      last = { x, y };
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e) => {
      if (!ready) return;
      const r = wrap.getBoundingClientRect();
      paint(((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H);
    };
    const onLeave = () => {
      last = null;
    };

    img.onload = () => {
      W = img.naturalWidth * SCALE;
      H = img.naturalHeight * SCALE;
      canvas.width = W;
      canvas.height = H;
      mask.width = W;
      mask.height = H;
      ready = true;
    };
    img.src = colorPhoto;

    // one-time intro stroke over the face
    let introTimer = 0;
    let introRaf = 0;
    const runIntro = () => {
      if (!ready) {
        introTimer = setTimeout(runIntro, 200);
        return;
      }
      const pts = INTRO_PATH.map(([fx, fy]) => [fx * W, fy * H]);
      const seg = [];
      let total = 0;
      for (let i = 1; i < pts.length; i += 1) {
        const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        seg.push(d);
        total += d;
      }
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / INTRO_MS);
        let dist = t * total;
        let i = 0;
        while (i < seg.length - 1 && dist > seg[i]) {
          dist -= seg[i];
          i += 1;
        }
        const k = seg[i] ? dist / seg[i] : 1;
        paint(
          pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k,
          pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k
        );
        if (t < 1) introRaf = requestAnimationFrame(step);
        else last = null;
      };
      last = null;
      introRaf = requestAnimationFrame(step);
    };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion) introTimer = setTimeout(runIntro, INTRO_DELAY);

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerdown", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      clearTimeout(introTimer);
      cancelAnimationFrame(introRaf);
      cancelAnimationFrame(raf);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerdown", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-auto relative aspect-[395/420] h-full shrink-0 touch-pan-y select-none"
    >
      <img
        src={grayPhoto}
        alt="Drona Pareek"
        draggable={false}
        className="absolute inset-0 h-full w-full"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
