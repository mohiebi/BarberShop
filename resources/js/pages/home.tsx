import { BarberLink as Link } from "@/components/barber-link";
import { Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Layout, SectionHeading } from "@/components/barber/Layout";
import { HeroTransformation } from "@/components/barber/HeroTransformation";
import { BeforeAfterReveal } from "@/components/barber/BeforeAfterReveal";
import { SignatureAnimation } from "@/components/barber/SignatureAnimation";
import { AppointmentCard } from "@/components/barber/AppointmentCard";
import { ServiceCard } from "@/components/barber/ServiceCard";
import { images, services, reviews, portfolio } from "@/lib/barber-data";

const trust = [
  "1.200+ Schnitte",
  "4,9 ★ Bewertung",
  "Persönlicher Barbier",
  "Termine in Berlin",
];

export default function Index() {
  const previewServices = services.slice(0, 4);
  const previewLooks = portfolio.filter((p) => !p.beforeAfter).slice(0, 4);

  return (
    <Layout>
      <HeroTransformation />

      {/* Trust bar */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-6 text-sm text-muted-foreground">
          {trust.map((t) => (
            <span key={t} className="uppercase tracking-widest">{t}</span>
          ))}
        </div>
      </section>

      {/* Not just a haircut */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal-on-scroll">
            <SectionHeading
              eyebrow="Nicht nur ein Haarschnitt"
              title="Ein Look, der zu dir gehört."
              subtitle="Jeder Schnitt beginnt mit einem Gespräch. Ich lese dein Gesicht, deinen Stil und deinen Alltag – und forme daraus einen Look, den du wiedererkennst."
            />
            <ul className="mt-6 space-y-3 text-muted-foreground">
              <li>— Beratung auf Augenhöhe, kein Standardprogramm.</li>
              <li>— Präzise Übergänge, saubere Linien, langlebige Form.</li>
              <li>— Persönliche Betreuung statt anonymer Salonkette.</li>
            </ul>
            <Button asChild variant="hero" className="mt-8">
              <Link to="/about">Meine Geschichte</Link>
            </Button>
          </div>
          <div className="reveal-on-scroll">
            <BeforeAfterReveal before={images.heroBefore} after={images.heroAfter} />
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading center eyebrow="Leistungen" title="Signature Services" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {previewServices.map((s) => (
            <div key={s.id} className="reveal-on-scroll">
              <ServiceCard service={s} />
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Button asChild variant="outlineGold">
            <Link to="/services">Alle Leistungen ansehen</Link>
          </Button>
        </div>
      </section>

      {/* Signature + appointment card */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div className="reveal-on-scroll">
            <SignatureAnimation />
          </div>
          <div className="flex justify-center reveal-on-scroll">
            <AppointmentCard
              service="Skin Fade"
              date="Donnerstag, 18. Juni 2026"
              time="18:30"
              reminder="WhatsApp"
              location="Barber House Mitte, Berlin"
            />
          </div>
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading center eyebrow="Lookbook" title="Ausgewählte Arbeiten" />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {previewLooks.map((p) => (
            <Link
              key={p.id}
              to="/portfolio"
              className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-border reveal-on-scroll"
            >
              <img
                src={p.image}
                alt={p.title}
                loading="lazy"
                width={512}
                height={682}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading center eyebrow="Stimmen" title="Was Kunden sagen" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((r) => (
            <div key={r.id} className="rounded-2xl border border-border bg-card p-6 reveal-on-scroll">
              <Quote className="h-6 w-6 text-primary/60" />
              <p className="mt-3 text-sm text-foreground/90">{r.text}</p>
              <div className="mt-4 flex items-center gap-1 text-primary">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{r.author} · {r.service}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-5 pb-24 text-center">
        <h2 className="font-serif text-4xl sm:text-5xl">Deine nächste Version beginnt im Stuhl.</h2>
        <Button asChild variant="hero" size="xl" className="mt-8">
          <Link to="/booking">Termin buchen</Link>
        </Button>
      </section>
    </Layout>
  );
}
