import { useEffect, useRef } from "react";

/**
 * A thin gold "razor blade" line that travels vertically with scroll progress.
 * Subtle, fixed to the viewport edge.
 */
export function ScrollingBladeLine() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        if (ref.current) {
          ref.current.style.top = `${p * 100}%`;
          ref.current.style.opacity = p > 0.01 && p < 0.99 ? "1" : "0.2";
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 z-40 hidden lg:block"
      style={{ top: 0 }}
    >
      <div
        ref={ref}
        className="absolute left-0 -translate-y-1/2 transition-opacity duration-300"
      >
        <div className="h-px w-16 bg-gradient-to-r from-primary via-primary/60 to-transparent shadow-[0_0_12px_2px_var(--gold)]" />
      </div>
    </div>
  );
}