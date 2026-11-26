import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/hero/Hero";
import { EventSpotlight } from "@/components/sections/EventSpotlight";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Partnership } from "@/components/sections/Partnership";
import { EventRegistration } from "@/components/sections/EventRegistration";
import { Serve } from "@/components/sections/Serve";
import { Support } from "@/components/sections/Support";
import { Faq } from "@/components/sections/Faq";
import { event, site } from "@/content/site";

/** schema.org Event — location only when the organisers have confirmed a venue. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: event.title,
  startDate: event.startsAt,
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

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <EventSpotlight />
        <About />
        <Experience />
        <Partnership />
        <EventRegistration />
        <Serve />
        <Support />
        <Faq />
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
