import Navbar from "../../components/Navbar";
import Hero from "./components/Hero";
import EventsSection from "./components/EventsSection";
import TeamsSection from "./components/TeamsSection";
import GallerySection from "./components/GallerySection";
import BrandsSection from "./components/BrandsSection";
import ProductsSection, { AdSlot } from "./components/ProductsSection";
import Footer from "../../components/Footer";
import CTASection from "./components/CTASection";
import { useHomeSection } from "../../lib/homeContent";

export default function LandingPage() {
  const hero = useHomeSection("hero");
  const events = useHomeSection("events");
  const squads = useHomeSection("squads");
  const gallery = useHomeSection("gallery");
  const brands = useHomeSection("brands");
  const cta = useHomeSection("cta");

  return (
    <div className="min-h-screen bg-zinc-50">
      {hero.visible && (
        <Hero
          title={hero.content.title}
          subtitle={hero.content.subtitle}
          image={hero.content.image || undefined}   // empty = keep Hero's built-in image
        />
      )}

      {events.visible && (
        <EventsSection
          eyebrow={events.content.eyebrow}
          title={events.content.title}
          highlight={events.content.highlight}
          subtitle={events.content.subtitle}
          linkLabel={events.content.linkLabel}
          linkUrl={events.content.linkUrl}
          limit={events.content.count}
        />
      )}

      {squads.visible && (
        <TeamsSection
          eyebrow={squads.content.eyebrow}
          title={squads.content.title}
          highlight={squads.content.highlight}
          subtitle={squads.content.subtitle}
          linkLabel={squads.content.linkLabel}
          linkUrl={squads.content.linkUrl}
          limit={squads.content.count}
        />
      )}

      {gallery.visible && (
        <GallerySection
          eyebrow={gallery.content.eyebrow}
          title={gallery.content.title}
          highlight={gallery.content.highlight}
          subtitle={gallery.content.subtitle}
          linkLabel={gallery.content.linkLabel}
          linkUrl={gallery.content.linkUrl}
          images={gallery.content.images.length ? gallery.content.images : undefined}  // [{ image, caption }]
        />
      )}

      {brands.visible && <BrandsSection items={brands.content.items} />}  {/* [{ name, logo }] */}

      <ProductsSection />

      {cta.visible && (
        <CTASection
          title={cta.content.title}
          highlight={cta.content.highlight}
          primaryLabel={cta.content.primaryLabel}
          primaryUrl={cta.content.primaryUrl}
          secondaryLabel={cta.content.secondaryLabel}
          secondaryUrl={cta.content.secondaryUrl}
        />
      )}

      <AdSlot />
    </div>
  );
}