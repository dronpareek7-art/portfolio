import { useEffect } from "react";

/**
 * Pauses a CSS animation while the element is off screen, so endless animations
 * (footer marquee, rotating ring) cost nothing when nobody can see them.
 */
export default function usePauseOffscreen(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      },
      { rootMargin: "120px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}
