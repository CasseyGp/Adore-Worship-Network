import worship from "@/assets/photos/worship-hero.jpeg";
import { series } from "@/content/events";
import { routes } from "@/content/site";
import { EventsListing } from "@/components/events/EventsListing";
import { PageHero } from "@/components/layout/PageHero";
import { EventJsonLd } from "@/components/seo/EventJsonLd";
import { getEventTimeline } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Events",
  description: `Upcoming and past ${series.name} gatherings by Adore Worship Movement — intimate evenings of deep music, worship, reflection, and therapeutic support with ${series.partner}.`,
  path: routes.events,
});

export default async function EventsPage() {
  const { upcoming, past } = await getEventTimeline();
  return (
    <>
      <PageHero
        label="Events"
        title={
          <>
            Gatherings, past
            <br />
            <em className="text-champagne">and still to come.</em>
          </>
        }
        lead={`Every ${series.name} evening — what’s next, and where we’ve gathered so far.`}
        image={worship}
        imagePosition="46% 36%"
        next="var(--color-ivory)"
      />
      <EventsListing upcoming={upcoming} past={past} />
      <EventJsonLd events={[...upcoming, ...past]} />
    </>
  );
}
