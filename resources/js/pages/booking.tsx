import { usePage } from "@inertiajs/react";
import { Layout, SectionHeading } from "@/components/barber/Layout";
import { BookingFlow } from "@/components/barber/BookingFlow";

export default function BookingPage() {
  const { url } = usePage();
  const service = new URLSearchParams(url.split("?")[1] ?? "").get("service") ?? undefined;
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Buchung"
          title="Termin buchen"
          subtitle="Den Standort legt Amin auf Basis seines Wochenplans fest – du wählst nur Service, Datum und Zeit."
        />
        <div className="mt-10">
          <BookingFlow initialServiceId={service} />
        </div>
      </div>
    </Layout>
  );
}
