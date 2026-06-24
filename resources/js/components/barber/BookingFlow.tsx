import { useMemo, useState } from "react";
import {
  MapPin,
  ExternalLink,
  Check,
  ChevronRight,
  ChevronLeft,
  CalendarDays,
  Clock,
  MessageCircle,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  services,
  reminderChannels,
  getAvailabilityForDate,
  getLocationForDate,
  formatPrice,
  formatDateDE,
  type ReminderChannel,
  type Service,
} from "@/lib/barber-data";
import { AppointmentCard } from "./AppointmentCard";

const steps = ["Service", "Datum & Zeit", "Deine Daten", "Bestätigung"] as const;

function nextDays(count: number) {
  const out: Date[] = [];
  const today = new Date();
  for (let i = 1; i <= count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    out.push(d);
  }
  return out;
}

export function BookingFlow({ initialServiceId }: { initialServiceId?: string }) {
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState<string | undefined>(initialServiceId);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [reminder, setReminder] = useState<ReminderChannel>("WhatsApp");
  const [policy, setPolicy] = useState(false);
  const [consent, setConsent] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  const days = useMemo(() => nextDays(10), []);
  const service: Service | undefined = services.find((s) => s.id === serviceId);
  const slots = date ? getAvailabilityForDate(date) : [];
  const location = date ? getLocationForDate(date) : null;

  const canNext =
    (step === 0 && !!serviceId) ||
    (step === 1 && !!date && !!time) ||
    (step === 2 && name.trim() && phone.trim() && policy && consent);

  function confirm() {
    setConfirmed(true);
    toast.success("Termin bestätigt", {
      description: "Du erhältst eine automatische Bestätigung.",
    });
  }

  if (confirmed && service && date && time && location) {
    return (
      <BookingConfirmation
        service={service.title}
        dateLabel={formatDateDE(date.toISOString())}
        time={time}
        locationName={`${location.name}, ${location.street}, ${location.city}`}
        mapsUrl={location.mapsUrl}
        reminder={reminder}
      />
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
      <div>
        {/* Stepper */}
        <div className="mb-8 flex flex-wrap items-center gap-2 text-sm">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span
                className={`grid h-7 w-7 place-items-center rounded-full text-xs ${
                  i <= step
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </span>
              <span className={i === step ? "text-foreground" : "text-muted-foreground"}>{s}</span>
              {i < steps.length - 1 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
            </div>
          ))}
        </div>

        {/* Step 0 — service */}
        {step === 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => setServiceId(s.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  serviceId === s.id
                    ? "border-primary bg-primary/10 shadow-gold"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-lg">{s.title}</span>
                  <span className="text-primary">{formatPrice(s.price)}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                <span className="mt-2 inline-block text-xs text-muted-foreground">
                  {s.durationMin} Min
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Step 1 — date & time */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 flex items-center gap-2 font-serif text-xl">
                <CalendarDays className="h-5 w-5 text-primary" /> Datum wählen
              </h3>
              <div className="flex flex-wrap gap-2">
                {days.map((d) => {
                  const sel = date?.toDateString() === d.toDateString();
                  return (
                    <button
                      key={d.toISOString()}
                      onClick={() => {
                        setDate(d);
                        setTime(null);
                      }}
                      className={`min-w-[64px] rounded-xl border px-3 py-2 text-center text-sm transition-all ${
                        sel
                          ? "border-primary bg-primary/15 text-primary"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="block text-xs text-muted-foreground">
                        {d.toLocaleDateString("de-DE", { weekday: "short" })}
                      </span>
                      <span className="block text-base">{d.getDate()}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {date && (
              <div>
                <h3 className="mb-3 flex items-center gap-2 font-serif text-xl">
                  <Clock className="h-5 w-5 text-primary" /> Verfügbare Zeiten
                </h3>
                <div className="flex flex-wrap gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot.time}
                      disabled={!slot.available}
                      onClick={() => setTime(slot.time)}
                      className={`rounded-lg border px-4 py-2 text-sm transition-all ${
                        time === slot.time
                          ? "border-primary bg-primary/15 text-primary"
                          : slot.available
                            ? "border-border hover:border-primary/50"
                            : "cursor-not-allowed border-border/40 text-muted-foreground/40 line-through"
                      }`}
                    >
                      {slot.time}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Read-only location card (NO selection allowed) */}
            {date && time && location && (
              <div className="rounded-xl border border-primary/20 bg-card p-5">
                <div className="flex items-center gap-2 text-primary">
                  <MapPin className="h-5 w-5" />
                  <h4 className="font-serif text-lg text-foreground">Ort für diesen Termin</h4>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Dieser Standort wird vom Barbier basierend auf seinem Wochenplan festgelegt.
                </p>
                <p className="mt-3 text-foreground">
                  Amin arbeitet zu diesem Zeitpunkt bei:{" "}
                  <span className="text-primary">
                    {location.name}, {location.street}, {location.city}
                  </span>
                </p>
                <a
                  href={location.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                >
                  Auf Google Maps ansehen <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Step 2 — details */}
        {step === 2 && (
          <div className="max-w-lg space-y-5">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Dein Name" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="phone">Telefonnummer</Label>
              <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+49 …" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="note">Notiz (optional)</Label>
              <Textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Wünsche, Stilrichtung …" className="mt-1.5" />
            </div>

            <div>
              <Label>Erinnerung per</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {reminderChannels.map((c) => (
                  <button
                    key={c}
                    onClick={() => setReminder(c)}
                    className={`rounded-lg border px-4 py-2 text-sm transition-all ${
                      reminder === c
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-border p-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2 text-foreground">
                <Info className="h-4 w-4 text-primary" /> Anzahlung (optional)
              </span>
              <p className="mt-1">
                Eine Anzahlung sichert deinen Termin. Zahlungsabwicklung folgt – Platzhalter.
              </p>
            </div>

            <label className="flex items-start gap-3 text-sm">
              <Checkbox checked={policy} onCheckedChange={(v) => setPolicy(!!v)} className="mt-0.5" />
              <span className="text-muted-foreground">
                Ich akzeptiere die <a href="#" className="text-primary hover:underline">Stornierungsbedingungen</a> (kostenlose Stornierung bis 24 Std. vorher).
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm">
              <Checkbox checked={consent} onCheckedChange={(v) => setConsent(!!v)} className="mt-0.5" />
              <span className="text-muted-foreground">
                Ich willige ein, Termin-Erinnerungen und Nachrichten zu erhalten. Mehr in der{" "}
                <a href="#" className="text-primary hover:underline">Datenschutzerklärung</a>.
              </span>
            </label>
          </div>
        )}

        {/* Nav buttons */}
        <div className="mt-8 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
          >
            <ChevronLeft className="h-4 w-4" /> Zurück
          </Button>
          {step < 2 ? (
            <Button variant="hero" disabled={!canNext} onClick={() => setStep((s) => s + 1)}>
              Weiter <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="hero" disabled={!canNext} onClick={confirm}>
              <MessageCircle className="h-4 w-4" /> Termin bestätigen
            </Button>
          )}
        </div>
      </div>

      {/* Live appointment preview */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <AppointmentCard
          service={service?.title ?? "Service wählen"}
          date={date ? formatDateDE(date.toISOString()) : "Datum wählen"}
          time={time ?? "—"}
          status={canNext && step === 2 ? "Bereit" : "Entwurf"}
          reminder={reminder}
          location={location ? `${location.name}, ${location.city}` : "Wird vom Barbier festgelegt"}
        />
      </aside>
    </div>
  );
}

function BookingConfirmation({
  service,
  dateLabel,
  time,
  locationName,
  mapsUrl,
  reminder,
}: {
  service: string;
  dateLabel: string;
  time: string;
  locationName: string;
  mapsUrl: string;
  reminder: ReminderChannel;
}) {
  return (
    <div className="mx-auto max-w-xl text-center">
      <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-primary/15 text-primary">
        <Check className="h-8 w-8" />
      </div>
      <h2 className="font-serif text-4xl">Termin bestätigt</h2>
      <p className="mt-2 text-muted-foreground">
        Eine automatische Bestätigung wurde an dich gesendet.
      </p>

      <div className="mt-8 space-y-3 rounded-2xl border border-border bg-card p-6 text-left">
        <Detail label="Service" value={service} />
        <Detail label="Datum" value={dateLabel} />
        <Detail label="Uhrzeit" value={`${time} Uhr`} />
        <Detail label="Ort (vom Barbier festgelegt)" value={locationName} />
        <Detail label="Erinnerung" value={reminder} />
        <Detail label="Stornierungsbedingungen" value="Akzeptiert" />
      </div>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Button variant="gold">Termin verschieben</Button>
        <Button variant="outline">Termin stornieren</Button>
        <Button asChild variant="hero">
          <a href="https://wa.me/49151" target="_blank" rel="noreferrer">
            <MessageCircle className="h-4 w-4" /> Über WhatsApp öffnen
          </a>
        </Button>
      </div>
      <a
        href={mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex items-center gap-1 text-sm text-primary hover:underline"
      >
        Auf Google Maps ansehen <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-t border-border/60 pt-3 first:border-t-0 first:pt-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-right text-foreground">{value}</span>
    </div>
  );
}