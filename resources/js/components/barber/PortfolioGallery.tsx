import { useState } from "react";
import { X } from "lucide-react";
import { portfolio, portfolioCategories } from "@/lib/barber-data";
import { BeforeAfterReveal } from "./BeforeAfterReveal";

export function PortfolioGallery() {
  const [filter, setFilter] = useState<string>("Alle");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const items =
    filter === "Alle" ? portfolio : portfolio.filter((p) => p.category === filter);

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {portfolioCategories.map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              filter === c
                ? "border-primary bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.id} className="reveal-on-scroll">
            {item.beforeAfter ? (
              <div className="rounded-2xl">
                <BeforeAfterReveal
                  before={item.beforeAfter.before}
                  after={item.beforeAfter.after}
                />
              </div>
            ) : (
              <button
                onClick={() => setLightbox(item.image)}
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  width={512}
                  height={682}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-background/80 to-transparent p-3 opacity-0 transition-opacity group-hover:opacity-100">
                  <div>
                    <p className="font-serif text-lg">{item.title}</p>
                    <p className="text-xs uppercase tracking-widest text-primary">
                      {item.category}
                    </p>
                  </div>
                </div>
              </button>
            )}
          </div>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[90] grid place-items-center bg-background/90 p-4 backdrop-blur"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute right-5 top-5 text-foreground"
            onClick={() => setLightbox(null)}
            aria-label="Schließen"
          >
            <X className="h-7 w-7" />
          </button>
          <img
            src={lightbox}
            alt="Vorschau"
            className="max-h-[85vh] w-auto rounded-2xl border border-border shadow-luxury"
          />
        </div>
      )}
    </div>
  );
}