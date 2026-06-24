import { Layout, SectionHeading } from "@/components/barber/Layout";
import { SignatureAnimation } from "@/components/barber/SignatureAnimation";
import { BotPreview } from "@/components/barber/BotPreview";
import { AIPlaceholderCard } from "@/components/barber/AIPlaceholderCard";
import { images } from "@/lib/barber-data";

const philosophy = [
  { title: "Wie alles begann", text: "Mit einer Maschine im Kinderzimmer und Schnitten für Freunde. Aus Leidenschaft wurde Handwerk – und aus dem Handwerk eine persönliche Marke." },
  { title: "Meine Spezialität", text: "Saubere Skin Fades und präzise Bartkonturen. Übergänge, die nahtlos sind, und Linien, die sitzen." },
  { title: "Meine Stilphilosophie", text: "Ein Schnitt soll zu deinem Leben passen – nicht zu einem Trend. Form, die du selbst stylen kannst, jeden Tag." },
  { title: "Was meine Schnitte anders macht", text: "Zeit, Beratung und Detailbesessenheit. Kein Fließband, sondern echte persönliche Betreuung." },
];

const botFlows = [
  {
    title: "Booking Bot",
    channel: "WhatsApp",
    bubbles: [
      { from: "user" as const, text: "Hey, hast du Donnerstag Abend frei?" },
      { from: "bot" as const, text: "Ja! 18:30 oder 19:30 sind frei. Womit darf ich dich verwöhnen?" },
      { from: "user" as const, text: "Skin Fade, 18:30" },
      { from: "bot" as const, text: "Top – Termin reserviert. Ich bestätige gleich die Details." },
    ],
  },
  {
    title: "Reminder Bot",
    channel: "Telegram",
    bubbles: [
      { from: "bot" as const, text: "Dein Termin ist morgen um 18:30 Uhr. Antworte mit 1 zum Bestätigen oder 2 zum Verschieben." },
      { from: "user" as const, text: "1" },
      { from: "bot" as const, text: "Perfekt, bis morgen! 💈" },
    ],
  },
  {
    title: "Aftercare Bot",
    channel: "WhatsApp",
    bubbles: [
      { from: "bot" as const, text: "Damit dein Fade frisch bleibt, empfehlen wir den nächsten Termin in 2–3 Wochen." },
      { from: "bot" as const, text: "Soll ich dir direkt einen Slot reservieren?" },
    ],
  },
  {
    title: "Loyalty Bot",
    channel: "Telegram",
    bubbles: [
      { from: "bot" as const, text: "Du hast 4 Besuche gesammelt. Noch ein Besuch und du bekommst eine Belohnung." },
    ],
  },
];

const aiFeatures = [
  { title: "KI-Stilberater", description: "Analysiert Gesichtsform und Vorlieben und schlägt passende Looks vor.", preview: "Empfehlung: Mid Skin Fade mit strukturiertem Oberkopf – passt zu deiner ovalen Gesichtsform." },
  { title: "KI-Bewertungsersteller", description: "Hilft Kunden, in Sekunden eine ehrliche Bewertung zu formulieren.", preview: "„Sauberster Fade in Berlin – Amin nimmt sich Zeit und trifft den Look perfekt.“" },
  { title: "KI-Inhaltsassistent", description: "Erstellt Social-Media-Captions und Posts aus deinen Arbeiten.", preview: "Caption: „Fresh fade, fresh mindset. Termine diese Woche offen. 💈“" },
  { title: "Wöchentlicher KI-Geschäftsbericht", description: "Fasst Umsatz, Auslastung und Top-Services automatisch zusammen.", preview: "Diese Woche: +12 % Umsatz, 86 % Auslastung, Top-Service: Skin Fade." },
];

export default function AboutPage() {
  return (
    <Layout>
      <section className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal-on-scroll">
            <SectionHeading
              eyebrow="Über mich"
              title="Der Barbier hinter dem Stuhl"
              subtitle="Ich bin Amin – persönlicher Barbier in Berlin. Für mich ist jeder Schnitt eine persönliche Sache."
            />
          </div>
          <img
            src={images.barberPortrait}
            alt="Amin Rahimi bei der Arbeit"
            loading="lazy"
            width={1024}
            height={1024}
            className="aspect-square w-full rounded-2xl border border-border object-cover shadow-luxury reveal-on-scroll"
          />
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {philosophy.map((p) => (
            <div key={p.title} className="rounded-2xl border border-border bg-card p-7 reveal-on-scroll">
              <h3 className="font-serif text-2xl text-primary">{p.title}</h3>
              <p className="mt-2 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 reveal-on-scroll">
          <SignatureAnimation />
        </div>
      </section>

      {/* Bot simulation */}
      <section className="border-y border-border bg-card/40">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <SectionHeading
            center
            eyebrow="Automatisierung"
            title="WhatsApp & Telegram Bots"
            subtitle="Buchung, Erinnerung, Aftercare und Treue – vollautomatisch, persönlich im Ton."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {botFlows.map((b) => (
              <div key={b.title} className="reveal-on-scroll">
                <BotPreview {...b} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI placeholders */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading
          center
          eyebrow="In Entwicklung"
          title="KI-Features (Demnächst)"
          subtitle="Polierte Vorschauen auf kommende intelligente Funktionen."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {aiFeatures.map((f) => (
            <div key={f.title} className="reveal-on-scroll">
              <AIPlaceholderCard {...f} />
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}