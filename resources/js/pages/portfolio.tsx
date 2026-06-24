import { Layout, SectionHeading } from "@/components/barber/Layout";
import { PortfolioGallery } from "@/components/barber/PortfolioGallery";

export default function PortfolioPage() {
  return (
    <Layout>
      <div className="mx-auto max-w-7xl px-5 py-16 sm:py-20">
        <SectionHeading
          eyebrow="Lookbook"
          title="Arbeiten, die für sich sprechen"
          subtitle="Filtere nach Stil oder erlebe die Verwandlung direkt im Bild."
        />
        <div className="mt-10">
          <PortfolioGallery />
        </div>
      </div>
    </Layout>
  );
}