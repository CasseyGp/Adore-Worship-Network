import { getEventTimeline } from "@/lib/events";
import { EventCard } from "@/components/events/EventCard";

/**
 * "The next gathering" — the event, presented on its own immediately after the hero.
 * Between gatherings it shows the most recent one, marked as past, and leads to the events page.
 * The card lifts over the hero's lower edge; the section behind it is the ivory of the vision
 * section that follows, so the card reads as the hinge between night and day.
 */
export async function EventSpotlight() {
  const { next, featured: event } = await getEventTimeline();
  if (!event) return null;
  return (
    <section id="event" aria-labelledby="event-title" className="relative z-10 bg-ivory">
      {/* Night continues behind the top half of the card. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-midnight" />
      <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-24 bg-linear-to-b from-midnight/20 to-transparent" />

      <div className="wrap relative -mt-20 sm:-mt-24 lg:-mt-32">
        <EventCard event={event} status={next ? "open" : "held"} titleId="event-title" className="reveal" />
      </div>
    </section>
  );
}
