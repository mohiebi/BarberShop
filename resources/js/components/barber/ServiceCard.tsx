import { useState } from "react";
import * as Icons from "lucide-react";
import { BarberLink as Link } from "@/components/barber-link";
import { Button } from "@/components/ui/button";
import { formatPrice, type Service } from "@/lib/barber-data";

/** Interactive service card with hover depth (desktop) + tap reveal (mobile). */
export function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false);
  const Icon =
    (Icons as unknown as Record<string, Icons.LucideIcon>)[service.icon] ?? Icons.Scissors;

  return (
    <div
      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-gold"
      onClick={() => setOpen((v) => !v)}
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
      {service.badge && (
        <span className="absolute right-4 top-4 rounded-full bg-primary/15 px-2.5 py-1 text-[10px] uppercase tracking-widest text-primary">
          {service.badge}
        </span>
      )}
      <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
        <Icon className="h-6 w-6" />
      </div>

      <h3 className="mt-4 font-serif text-2xl">{service.title}</h3>
      <p
        className={`mt-2 text-sm text-muted-foreground transition-all duration-300 sm:max-h-40 sm:opacity-100 ${
          open ? "max-h-40 opacity-100" : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        {service.description}
      </p>

      <div className="mt-5 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-medium text-primary">{formatPrice(service.price)}</span>
          <span className="text-xs text-muted-foreground">· {service.durationMin} Min</span>
        </div>
        <Button asChild size="sm" variant="gold" onClick={(e) => e.stopPropagation()}>
          <Link to="/booking" search={{ service: service.id }}>
            Buchen
          </Link>
        </Button>
      </div>
    </div>
  );
}