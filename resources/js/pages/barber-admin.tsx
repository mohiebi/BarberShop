import { useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Cell,
} from "recharts";
import {
  Calendar,
  Check,
  X,
  UserX,
  Send,
  Star,
  Upload,
  Euro,
  Users,
  Megaphone,
  Download,
  ShieldCheck,
  MapPin,
  Plus,
  TrendingUp,
  Ban,
} from "lucide-react";
import { toast } from "sonner";
import { Layout, SectionHeading } from "@/components/barber/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  adminAppointments,
  services,
  locations,
  topCustomers,
  revenueByMonth,
  topServices,
  formatPrice,
  formatDateDE,
} from "@/lib/barber-data";

const tabs = ["Übersicht", "Termine", "Services", "Zeitplan & Ort", "Statistiken", "Kunden & Datenschutz"] as const;
const weekdays = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];

export default function AdminPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Übersicht");

  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <SectionHeading eyebrow="Admin" title="Barber Dashboard" subtitle="Dein Geschäft im Griff – Termine, Plan, Umsatz und Automatisierung." />

        <div className="mt-8 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                tab === t ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {tab === "Übersicht" && <Overview />}
          {tab === "Termine" && <Appointments />}
          {tab === "Services" && <ServicesAdmin />}
          {tab === "Zeitplan & Ort" && <ScheduleAdmin />}
          {tab === "Statistiken" && <Stats />}
          {tab === "Kunden & Datenschutz" && <CustomersAdmin />}
        </div>
      </div>
    </Layout>
  );
}

function Kpi({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-2 text-primary">{icon}<span className="text-sm text-muted-foreground">{label}</span></div>
      <p className="mt-2 text-2xl font-medium">{value}</p>
    </div>
  );
}

function Overview() {
  const today = adminAppointments.slice(0, 3);
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi icon={<Calendar className="h-5 w-5" />} label="Termine heute" value="3" />
        <Kpi icon={<Euro className="h-5 w-5" />} label="Umsatz (Monat)" value={formatPrice(3950)} />
        <Kpi icon={<TrendingUp className="h-5 w-5" />} label="Auslastung" value="86 %" />
        <Kpi icon={<Ban className="h-5 w-5" />} label="Freie Slots heute" value="2" />
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 font-serif text-2xl">Heutige Termine</h3>
        <div className="divide-y divide-border">
          {today.map((a) => (
            <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="text-foreground">{a.time} · {a.customerName}</p>
                <p className="text-sm text-muted-foreground">{a.serviceTitle}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="gold" onClick={() => toast.success("Als abgeschlossen markiert")}><Check className="h-4 w-4" /> Erledigt</Button>
                <Button size="sm" variant="outline" onClick={() => toast("No-Show markiert")}><UserX className="h-4 w-4" /> No-Show</Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ActionTile icon={<Send className="h-5 w-5" />} label="Nachricht senden" />
        <ActionTile icon={<Star className="h-5 w-5" />} label="Bewertung anfragen" />
        <ActionTile icon={<Upload className="h-5 w-5" />} label="Vorher/Nachher hochladen" />
        <ActionTile icon={<Megaphone className="h-5 w-5" />} label="Aktion senden" />
      </div>
    </div>
  );
}

function ActionTile({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button onClick={() => toast.success(`${label} (Demo)`)} className="rounded-2xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50">
      <div className="text-primary">{icon}</div>
      <p className="mt-3 text-sm">{label}</p>
    </button>
  );
}

function Appointments() {
  return (
    <div className="space-y-4">
      {adminAppointments.map((a) => (
        <div key={a.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
          <div>
            <p className="font-serif text-lg">{a.customerName}</p>
            <p className="text-sm text-muted-foreground">{a.serviceTitle} · {formatDateDE(a.date)} · {a.time} Uhr</p>
            <p className="text-xs text-muted-foreground">{a.phone} · Erinnerung: {a.reminderChannel}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {a.status === "pending" ? (
              <>
                <Button size="sm" variant="gold" onClick={() => toast.success("Anfrage angenommen")}><Check className="h-4 w-4" /> Annehmen</Button>
                <Button size="sm" variant="outline" onClick={() => toast("Anfrage abgelehnt")}><X className="h-4 w-4" /> Ablehnen</Button>
              </>
            ) : (
              <>
                <Button size="sm" variant="gold" onClick={() => toast.success("Abgeschlossen")}><Check className="h-4 w-4" /> Erledigt</Button>
                <Button size="sm" variant="outline" onClick={() => toast("No-Show")}><UserX className="h-4 w-4" /> No-Show</Button>
              </>
            )}
            <span className="self-center rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">{a.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function ServicesAdmin() {
  return (
    <div className="space-y-4">
      <Button variant="hero" onClick={() => toast.success("Neuer Service (Demo)")}><Plus className="h-4 w-4" /> Service hinzufügen</Button>
      <div className="grid gap-4 sm:grid-cols-2">
        {services.map((s) => (
          <div key={s.id} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <p className="font-serif text-lg">{s.title}</p>
              <span className="text-xs text-muted-foreground">{s.category}</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              <label className="text-sm text-muted-foreground">Preis €</label>
              <Input defaultValue={s.price} type="number" className="h-9 w-24" />
              <label className="text-sm text-muted-foreground">Min</label>
              <Input defaultValue={s.durationMin} type="number" className="h-9 w-24" />
            </div>
            <Button size="sm" variant="gold" className="mt-3" onClick={() => toast.success("Gespeichert")}>Speichern</Button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScheduleAdmin() {
  const [plan, setPlan] = useState<Record<number, string>>(
    Object.fromEntries(weekdays.map((_, i) => [i, i < 4 ? "l1" : "l2"])),
  );
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-primary/20 bg-card p-5 text-sm text-muted-foreground">
        <span className="flex items-center gap-2 text-foreground"><MapPin className="h-4 w-4 text-primary" /> Standort-Logik</span>
        <p className="mt-1">Du legst pro Tag den Arbeitsort fest. Kunden sehen den Standort nur als Bestätigung nach der Zeitwahl – sie können ihn nicht auswählen oder ändern.</p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 font-serif text-2xl">Wochenplan & zugewiesener Ort</h3>
        <div className="space-y-3">
          {weekdays.map((day, i) => (
            <div key={day} className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 py-3 first:border-t-0">
              <span className="w-28 text-foreground">{day}</span>
              <div className="flex flex-wrap gap-2">
                {locations.map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() => setPlan((p) => ({ ...p, [i]: loc.id }))}
                    className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                      plan[i] === loc.id ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {loc.name}
                  </button>
                ))}
                <Button size="sm" variant="outline" onClick={() => toast("Zeitblock gesperrt")}><Ban className="h-4 w-4" /> Sperren</Button>
              </div>
            </div>
          ))}
        </div>
        <Button variant="hero" className="mt-5" onClick={() => toast.success("Wochenplan gespeichert")}>Plan speichern</Button>
      </div>
    </div>
  );
}

function Stats() {
  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 font-serif text-2xl">Umsatz pro Monat</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByMonth}>
              <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} />
              <YAxis stroke="var(--muted-foreground)" fontSize={12} />
              <Tooltip
                contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, color: "var(--foreground)" }}
                formatter={(value) => formatPrice(Number(value ?? 0))}
              />
              <Bar dataKey="revenue" radius={[6, 6, 0, 0]} fill="var(--gold)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 font-serif text-2xl">Top-Services</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topServices} layout="vertical">
                <XAxis type="number" stroke="var(--muted-foreground)" fontSize={12} />
                <YAxis type="category" dataKey="name" width={130} stroke="var(--muted-foreground)" fontSize={12} />
                <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                  {topServices.map((_, i) => (
                    <Cell key={i} fill="var(--gold)" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="mb-4 flex items-center gap-2 font-serif text-2xl"><Users className="h-5 w-5 text-primary" /> Top-Kunden</h3>
          <div className="divide-y divide-border">
            {topCustomers.map((c) => (
              <div key={c.name} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-foreground">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.visits} Besuche</p>
                </div>
                <span className="text-primary">{formatPrice(c.spent)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomersAdmin() {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Button variant="hero" onClick={() => toast.success("Export gestartet (CSV)")}><Download className="h-4 w-4" /> Kunden exportieren</Button>
        <Button variant="gold" onClick={() => toast.success("Aktion gesendet")}><Megaphone className="h-4 w-4" /> Promotion senden</Button>
      </div>
      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 flex items-center gap-2 font-serif text-2xl"><ShieldCheck className="h-5 w-5 text-primary" /> Einwilligungs- & Datenschutz-Verwaltung</h3>
        <ConsentSetting label="Marketing nur mit Einwilligung senden" defaultChecked />
        <ConsentSetting label="Erinnerungen automatisch versenden" defaultChecked />
        <ConsentSetting label="Datenexport auf Anfrage ermöglichen" defaultChecked />
        <p className="mt-3 text-sm text-muted-foreground">
          Es werden keine Marketing-Nachrichten ohne dokumentierte Einwilligung des Kunden versendet (ConsentLog).
        </p>
      </div>
      <div className="rounded-2xl border border-border bg-card p-6">
        <h3 className="mb-4 font-serif text-2xl">Kundennotiz hinzufügen</h3>
        <div className="flex flex-wrap gap-3">
          <Input placeholder="Notiz zu einem Kunden…" className="max-w-md" />
          <Button variant="gold" onClick={() => toast.success("Notiz gespeichert")}>Speichern</Button>
        </div>
      </div>
    </div>
  );
}

function ConsentSetting({ label, defaultChecked }: { label: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between border-t border-border/60 py-3 first:border-t-0">
      <span className="text-foreground/90">{label}</span>
      <Switch defaultChecked={defaultChecked} onCheckedChange={(v) => toast(v ? "Aktiviert" : "Deaktiviert")} />
    </div>
  );
}
