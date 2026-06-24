import { Award, Flame } from "lucide-react";
import { customer } from "@/lib/barber-data";

/** Loyalty points + visit streak widget. */
export function LoyaltyWidget() {
  const nextRewardAt = 400;
  const pct = Math.min(100, (customer.loyaltyPoints / nextRewardAt) * 100);
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-luxury">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-primary" />
          <h3 className="font-serif text-xl">Treuepunkte</h3>
        </div>
        <span className="flex items-center gap-1 text-sm text-primary">
          <Flame className="h-4 w-4" /> {customer.streak}er Streak
        </span>
      </div>
      <p className="mt-4 text-3xl font-medium text-primary">{customer.loyaltyPoints}</p>
      <p className="text-sm text-muted-foreground">
        Noch {nextRewardAt - customer.loyaltyPoints} Punkte bis zur nächsten Belohnung
      </p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}