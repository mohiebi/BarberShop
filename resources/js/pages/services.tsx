import { useState } from "react";
import { Layout, SectionHeading } from "@/components/barber/Layout";
import { ServiceCard } from "@/components/barber/ServiceCard";
import { services, serviceCategories } from "@/lib/barber-data";

const categoryLabels: Record<string, string> = {
  Hair: "Haare",
  Beard: "Bart",
  Premium: "Premium",
  "Special Requests": "Sonderwünsche",
};

export default function ServicesPage() {
  const [filter, setFilter] = useState<string>("Alle");
  const items = filter === "Alle" ? services : services.filter((s) => s.category === filter);

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Leistungen"
          title="Präzision in jeder Kategorie"
          subtitle="Vom klassischen Schnitt bis zum Hochzeitsstyling – wähle, was zu dir passt."
        />
        <div className="mt-8 flex flex-wrap gap-2">
          {["Alle", ...serviceCategories].map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                filter === c
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {categoryLabels[c] ?? c}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <div key={s.id} className="reveal-on-scroll">
              <ServiceCard service={s} />
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}