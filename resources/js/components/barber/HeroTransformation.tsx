import { BarberLink as Link } from "@/components/barber-link";
import { Button } from "@/components/ui/button";
import { FloatingTools } from "./FloatingTools";
import { images } from "@/lib/barber-data";

/** Split-screen transformation hero with load-in motion. */
export function HeroTransformation() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden">
      {/* Split-screen visuals */}
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="relative">
          <img
            src={images.heroBefore}
            alt="Vorher – ungepflegter Look"
            width={960}
            height={1280}
            className="h-full w-full object-cover grayscale"
          />
          <span className="absolute left-4 top-24 rounded-full bg-background/70 px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground backdrop-blur">
            Vorher
          </span>
        </div>
        <div className="relative">
          <img
            src={images.heroAfter}
            alt="Nachher – sauberer Fade"
            width={960}
            height={1280}
            className="h-full w-full object-cover"
          />
          <span className="absolute right-4 top-24 rounded-full bg-primary/90 px-3 py-1 text-xs uppercase tracking-widest text-primary-foreground backdrop-blur">
            Nachher
          </span>
        </div>
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/40" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--background)_0%,_transparent_60%)] opacity-80" />
      <div className="absolute inset-y-0 left-1/2 z-10 w-px -translate-x-1/2 bg-primary/60 shadow-[0_0_20px_4px_var(--gold)]" />
      <FloatingTools />

      {/* Content */}
      <div className="relative z-20 mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-5 text-center">
        <span
          className="text-xs uppercase tracking-[0.4em] text-primary"
          style={{ animation: "reveal-up 0.8s ease forwards" }}
        >
          Personal Barber Experience
        </span>
        <h1
          className="mt-4 max-w-3xl font-serif text-5xl leading-[1.05] sm:text-7xl"
          style={{ animation: "reveal-up 0.9s ease forwards 0.1s", opacity: 0 }}
        >
          Deine nächste Version <span className="gold-gradient-text">beginnt im Stuhl.</span>
        </h1>
        <p
          className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg"
          style={{ animation: "reveal-up 1s ease forwards 0.25s", opacity: 0 }}
        >
          Mehr als ein Haarschnitt. Ein Look, der zu deinem Gesicht, deinem Stil und deinem
          Alltag passt.
        </p>
        <div
          className="mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ animation: "reveal-up 1.1s ease forwards 0.4s", opacity: 0 }}
        >
          <Button asChild variant="hero" size="xl">
            <Link to="/booking">Termin buchen</Link>
          </Button>
          <Button asChild variant="outlineGold" size="xl">
            <Link to="/portfolio">Arbeiten ansehen</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}