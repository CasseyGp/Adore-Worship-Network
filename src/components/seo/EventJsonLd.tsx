import { site } from "@/content/site";
import type { EventDetails } from "@/content/types";
import { endsAtMs } from "@/content/events";

/** schema.org Event — location only when the organisers have confirmed a venue. */
function toJsonLd(event: EventDetails) {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    startDate: event.startsAt,
    endDate: new Date(endsAtMs(event)).toISOString(),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    organizer: { "@type": "Organization", name: site.name },
    ...(event.venue
      ? {
          location: {
            "@type": "Place",
            name: event.venue,
            address: event.address
              ? {
                  "@type": "PostalAddress",
                  streetAddress: event.address.street,
                  addressLocality: `${event.address.locality}, ${event.address.city}`,
                  addressRegion: event.address.region,
                  addressCountry: event.address.country,
                }
              : event.venue,
          },
        }
      : {}),
    description: "An intimate evening of deep music, worship, reflection, and professional therapeutic support.",
  };
}

export function EventJsonLd({ events }: { events: EventDetails[] }) {
  if (events.length === 0) return null;
  const data = events.length === 1 ? toJsonLd(events[0]) : events.map(toJsonLd);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
