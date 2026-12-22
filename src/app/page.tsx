import { Hero } from "@/components/hero/Hero";
import { EventSpotlight } from "@/components/sections/EventSpotlight";
import { Explore } from "@/components/sections/Explore";
import { EventJsonLd } from "@/components/seo/EventJsonLd";
import { LegacyHashRedirect } from "@/components/seo/LegacyHashRedirect";
import { getEventTimeline } from "@/lib/events";

export default async function Home() {
  const { upcoming } = await getEventTimeline();
  return (
    <>
      <Hero />
      <EventSpotlight />
      <Explore />
      <EventJsonLd events={upcoming} />
      <LegacyHashRedirect />
    </>
  );
}
