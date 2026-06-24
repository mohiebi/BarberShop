import { useEffect, useState } from "react";

/**
 * Branded barber-pole inspired loading screen shown briefly on first load.
 */
export function BarberPoleLoader() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t1 = setTimeout(() => setHidden(true), 1400);
    const t2 = setTimeout(() => setMounted(false), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-500 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="relative h-44 w-10 overflow-hidden rounded-full border border-border shadow-gold">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, var(--gold) 0 14px, oklch(0.2 0.008 60) 14px 28px, var(--bordeaux) 28px 42px, oklch(0.2 0.008 60) 42px 56px)",
            backgroundSize: "100% 64px",
            animation: "barber-stripes 0.9s linear infinite",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-3 bg-secondary" />
        <div className="absolute inset-x-0 bottom-0 h-3 bg-secondary" />
      </div>
      <p className="mt-6 font-serif text-xl tracking-wide text-gold">
        Personal Barber Experience
      </p>
      <p className="mt-1 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Amin Rahimi
      </p>
    </div>
  );
}