import type { ReactNode } from "react";
import { BarberLink as Link } from "@/components/barber-link";
import { CalendarPlus } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ScrollingBladeLine } from "./ScrollingBladeLine";
import { BarberPoleLoader } from "./BarberPoleLoader";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export function Layout({ children }: { children: ReactNode }) {
  useScrollReveal();
  return (
    <div className="relative min-h-screen bg-grain">
      <BarberPoleLoader />
      <ScrollingBladeLine />
      <Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
      {/* Floating Book Now button — mobile only */}
      <Link
        to="/booking"
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-gold md:hidden"
      >
        <CalendarPlus className="h-4 w-4" /> Termin buchen
      </Link>
    </div>
  );
}

/** Standard page section heading. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className="text-xs uppercase tracking-[0.3em] text-primary">{eyebrow}</span>
      )}
      <h2 className="mt-2 font-serif text-4xl sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
