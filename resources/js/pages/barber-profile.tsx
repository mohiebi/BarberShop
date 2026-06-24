import { BarberLink as Link } from "@/components/barber-link";
import {
  Cake,
  Clock,
  Repeat,
  Bookmark,
  History,
  Gift,
  Timer,
  Home,
  Zap,
  CalendarHeart,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { Layout, SectionHeading } from "@/components/barber/Layout";
import { AppointmentCard } from "@/components/barber/AppointmentCard";
import { LoyaltyWidget } from "@/components/barber/LoyaltyWidget";
import { BeforeAfterReveal } from "@/components/barber/BeforeAfterReveal";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  customer,
  customerHistory,
  upcomingAppointment,
  images,
  formatDateDE,
  formatPrice,
} from "@/lib/barber-data";

function daysUntilNextCut() {
  const d = new Date(upcomingAppointment.date);
  const diff = Math.ceil((d.getTime() - Date.now()) / 86400000);
  return Math.max(diff, 0);
}

export default function ProfilePage() {
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <SectionHeading eyebrow="Profil" title={`Willkommen zurück, ${customer.name.split(" ")[0]}`} />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {/* Upcoming */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-serif text-2xl">Nächster Termin</h3>
            <div className="flex flex-col items-start gap-6 sm:flex-row">
              <AppointmentCard
                service={upcomingAppointment.serviceTitle}
                date={formatDateDE(upcomingAppointment.date)}
                time={upcomingAppointment.time}
                reminder={upcomingAppointment.reminderChannel}
                location="Barber House Mitte, Berlin"
                floating={false}
              />
              <div className="grid gap-2">
                <Button variant="gold"><Repeat className="h-4 w-4" /> Gleichen Style erneut buchen</Button>
                <Button variant="outline" onClick={() => toast("Termin wird verschoben…")}>Verschieben</Button>
                <Button variant="outline" onClick={() => toast("Nachricht gesendet: „Ich bin zu spät“")}>
                  <MessageCircle className="h-4 w-4" /> „Ich bin zu spät“
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <LoyaltyWidget />
            <StatCard icon={<Timer className="h-5 w-5" />} label="Nächster Schnitt in" value={`${daysUntilNextCut()} Tagen`} />
          </div>
        </div>

        {/* Quick stats */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={<History className="h-5 w-5" />} label="Besuche gesamt" value={`${customer.visits}`} />
          <StatCard icon={<Clock className="h-5 w-5" />} label="Besuchs-Streak" value={`${customer.streak}`} />
          <StatCard icon={<Cake className="h-5 w-5" />} label="Geburtstag" value="22. Juli" />
          <StatCard icon={<Gift className="h-5 w-5" />} label="Geburtstags-Angebot" value="-20 %" />
        </div>

        {/* Saved + last look */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 flex items-center gap-2 font-serif text-2xl"><Bookmark className="h-5 w-5 text-primary" /> Gespeicherter Look</h3>
            <div className="flex items-center gap-4">
              <img src={images.lookFade} alt="Gespeicherter Look" loading="lazy" width={120} height={120} className="h-24 w-24 rounded-xl border border-border object-cover" />
              <div>
                <p className="font-serif text-xl">Mid Skin Fade</p>
                <p className="text-sm text-muted-foreground">Dein Signature-Look</p>
                <Button asChild size="sm" variant="gold" className="mt-2"><Link to="/booking" search={{ service: "s2" }}>Erneut buchen</Link></Button>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 font-serif text-2xl">Persönliche Vorher/Nachher</h3>
            <BeforeAfterReveal before={images.heroBefore} after={images.heroAfter} />
          </div>
        </div>

        {/* History */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 font-serif text-2xl">Schnitt-Verlauf</h3>
          <div className="divide-y divide-border">
            {customerHistory.map((a) => (
              <div key={a.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-foreground">{a.serviceTitle}</p>
                  <p className="text-sm text-muted-foreground">{formatDateDE(a.date)} · {a.time} Uhr</p>
                </div>
                <span className="text-primary">{formatPrice(a.price)}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            <span className="text-foreground">Notiz vom Barbier:</span> Bevorzugt kürzere Seiten, etwas Länge oben. Allergiefrei.
          </p>
        </div>

        {/* Requests */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <RequestCard icon={<Zap className="h-5 w-5" />} title="Notfalltermin" text="Du brauchst schnell einen frischen Look?" />
          <RequestCard icon={<Home className="h-5 w-5" />} title="Hausbesuch" text="Premium-Service bei dir zu Hause." />
          <RequestCard icon={<CalendarHeart className="h-5 w-5" />} title="Hochzeit / Event" text="Dein perfekter Look für den großen Tag." />
        </div>

        {/* Consent */}
        <div className="mt-10 rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 flex items-center gap-2 font-serif text-2xl"><ShieldCheck className="h-5 w-5 text-primary" /> Einwilligungen & Datenschutz</h3>
          <ConsentRow label="Termin-Erinnerungen erhalten" defaultChecked={customer.consentReminders} />
          <ConsentRow label="Marketing-Nachrichten erhalten" defaultChecked={customer.consentMarketing} />
          <p className="mt-3 text-sm text-muted-foreground">
            Ohne deine Einwilligung senden wir keine Marketing-Nachrichten. Mehr in der{" "}
            <a href="#" className="text-primary hover:underline">Datenschutzerklärung</a>.
          </p>
        </div>
      </div>
    </Layout>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-primary">{icon}</div>
      <p className="mt-3 text-2xl font-medium">{value}</p>
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function RequestCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="flex items-center gap-2 text-primary">{icon}<h4 className="font-serif text-xl text-foreground">{title}</h4></div>
      <p className="mt-2 text-sm text-muted-foreground">{text}</p>
      <Button asChild size="sm" variant="gold" className="mt-4"><Link to="/booking">Anfragen</Link></Button>
    </div>
  );
}

function ConsentRow({ label, defaultChecked }: { label: string; defaultChecked: boolean }) {
  return (
    <div className="flex items-center justify-between border-t border-border/60 py-3 first:border-t-0">
      <span className="text-foreground/90">{label}</span>
      <Switch defaultChecked={defaultChecked} onCheckedChange={(v) => toast(v ? "Einwilligung erteilt" : "Einwilligung widerrufen")} />
    </div>
  );
}