import { useEffect, useRef, useState } from "react";

interface Props {
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

/**
 * Reusable before/after transformation reveal.
 * Desktop: horizontal mouse movement controls reveal.
 * Mobile: scroll position controls reveal; touch & hold reveals 100%.
 */
export function BeforeAfterReveal({
  before,
  after,
  beforeLabel = "Vorher",
  afterLabel = "Nachher",
  className = "",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const holdingRef = useRef(false);

  // Desktop: mouse move
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, x)));
  };

  // Mobile: scroll-based reveal
  useEffect(() => {
    if (typeof window === "undefined") return;
    const isTouch = window.matchMedia("(hover: none)").matches;
    if (!isTouch) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (holdingRef.current) return;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const vh = window.innerHeight;
        const progress = 1 - (rect.top + rect.height / 2) / vh;
        setPos(Math.max(8, Math.min(92, progress * 100)));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onTouchStart = () => {
    holdingRef.current = true;
    setPos(100);
  };
  const onTouchEnd = () => {
    holdingRef.current = false;
  };

  return (
    <div className={className}>
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-2xl border border-border shadow-luxury sm:aspect-[3/2]"
      >
        {/* After (base) */}
        <img
          src={after}
          alt={afterLabel}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        {/* Before (clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={before}
            alt={beforeLabel}
            className="absolute inset-0 h-full w-full object-cover grayscale"
            draggable={false}
          />
        </div>

        {/* Divider */}
        <div
          className="absolute inset-y-0 z-10 w-px bg-primary shadow-[0_0_16px_3px_var(--gold)]"
          style={{ left: `${pos}%` }}
        >
          <div className="absolute top-1/2 left-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-primary bg-background/80 backdrop-blur">
            <span className="text-[10px] tracking-widest text-primary">↔</span>
          </div>
        </div>

        {/* Labels */}
        <span className="absolute left-3 top-3 z-10 rounded-full bg-background/70 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground backdrop-blur">
          {beforeLabel}
        </span>
        <span className="absolute right-3 top-3 z-10 rounded-full bg-primary/90 px-3 py-1 text-xs uppercase tracking-widest text-primary-foreground backdrop-blur">
          {afterLabel}
        </span>
      </div>

      <p className="mt-3 text-center text-sm text-muted-foreground">
        <span className="hidden sm:inline">Bewege die Maus, um die Verwandlung zu sehen.</span>
        <span className="sm:hidden">Scrolle oder halte gedrückt, um die Verwandlung zu sehen.</span>
      </p>
    </div>
  );
}