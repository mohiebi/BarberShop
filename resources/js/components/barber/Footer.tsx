import { BarberLink as Link } from "@/components/barber-link";
import { Scissors, Instagram, MessageCircle, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="rounded-2xl border border-primary/20 bg-card p-8 text-center shadow-gold">
          <h2 className="font-serif text-3xl">Bereit für deine nächste Version?</h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            Sichere dir deinen Termin – persönlich, präzise, premium.
          </p>
          <Button asChild variant="hero" size="xl" className="mt-6">
            <Link to="/booking">Termin buchen</Link>
          </Button>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <Scissors className="h-5 w-5 text-primary" />
              <span className="font-serif text-lg">Personal Barber Experience</span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              Deine nächste Version beginnt im Stuhl.
            </p>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-primary">Navigation</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><Link to="/about" className="hover:text-primary">Über mich</Link></li>
              <li><Link to="/services" className="hover:text-primary">Leistungen</Link></li>
              <li><Link to="/portfolio" className="hover:text-primary">Lookbook</Link></li>
              <li><Link to="/booking" className="hover:text-primary">Buchen</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-primary">Kontakt</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +49 151 23456789</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@aminrahimi.de</li>
              <li className="flex items-center gap-2"><MessageCircle className="h-4 w-4" /> WhatsApp / Telegram</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-widest text-primary">Social & Rechtliches</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2"><Instagram className="h-4 w-4" /> @aminrahimi.cuts</li>
              <li><a href="#" className="hover:text-primary">Datenschutz</a></li>
              <li><a href="#" className="hover:text-primary">Impressum</a></li>
              <li><a href="#" className="hover:text-primary">AGB</a></li>
            </ul>
          </div>
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Amin Rahimi · Personal Barber Experience. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}