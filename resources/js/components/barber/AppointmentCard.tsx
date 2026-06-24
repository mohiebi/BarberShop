import { CalendarDays, Clock, MapPin, BellRing, CheckCircle2, Scissors } from "lucide-react";
import { barber } from "@/lib/barber-data";

interface Props {
  service: string;
  date: string;
  time: string;
  status?: string;
  reminder?: string;
  location?: string;
  floating?: boolean;
}

/** Premium animated reservation preview card. */
export function AppointmentCard({
  service,
  date,
  time,
  status = "Bestätigt",
  reminder = "WhatsApp",
  location = "Wird vom Barbier festgelegt",
  floating = true,
}: Props) {
  return (
    <div
      className={`relative w-full max-w-sm rounded-2xl border border-primary/20 bg-card/80 p-6 shadow-gold backdrop-blur ${
        floating ? "animate-float-slow" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Terminvorschau
        </span>
        <span className="flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-1 text-xs text-primary">
          <CheckCircle2 className="h-3.5 w-3.5" /> {status}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/15 text-primary">
          <Scissors className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="truncate font-serif text-xl">{service}</p>
          <p className="text-sm text-muted-foreground">{barber.name}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-sm">
        <Row icon={<CalendarDays className="h-4 w-4 text-primary" />} label={date} />
        <Row icon={<Clock className="h-4 w-4 text-primary" />} label={`${time} Uhr`} />
        <Row icon={<MapPin className="h-4 w-4 text-primary" />} label={location} />
        <Row
          icon={<BellRing className="h-4 w-4 text-primary" />}
          label={`Erinnerung via ${reminder}`}
        />
      </div>
    </div>
  );
}

function Row({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 border-t border-border/60 pt-3 first:border-t-0 first:pt-0">
      {icon}
      <span className="text-foreground/90">{label}</span>
    </div>
  );
}