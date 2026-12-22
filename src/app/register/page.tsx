import type { Metadata } from "next";
import residence from "@/assets/photos/residence-dusk.jpg";
import { series } from "@/content/events";
import { routes } from "@/content/site";
import { PageHero } from "@/components/layout/PageHero";
import { EventRegistration } from "@/components/sections/EventRegistration";
import { EventJsonLd } from "@/components/seo/EventJsonLd";
import { Arrow, ButtonLink } from "@/components/ui/Button";
import { getEventTimeline, timeText } from "@/lib/events";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const { next } = await getEventTimeline();
  return pageMetadata({
    title: "Register",
    description: next
      ? `Reserve your place for ${next.title} — ${next.dateLabel}, ${timeText(next)}${next.venue ? `, ${next.venue}` : ""}.`
      : `Registration for the next ${series.name} gathering opens here as soon as the date is announced.`,
    path: routes.register,
  });
}

export default async function RegisterPage() {
  const { next } = await getEventTimeline();

  // Between gatherings: no form to fill, just where to go next.
  if (!next) {
    return (
      <PageHero
        label="Register"
        title={
          <>
            Registration
            <br />
            <em className="text-champagne">opens soon.</em>
          </>
        }
        lead={`There’s no ${series.name} gathering open for registration right now. The next date will be announced on the events page — join Adore as a member to hear about it first.`}
        image={residence}
        imagePosition="50% 42%"
        next="var(--color-midnight)"
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={routes.events}>
            Explore Events <Arrow />
          </ButtonLink>
          <ButtonLink href={routes.outreach} variant="ghost-dark">
            Join as a Member
          </ButtonLink>
        </div>
      </PageHero>
    );
  }

  return (
    <>
      <PageHero
        label="Register"
        title={
          <>
            Reserve
            <br />
            <em className="text-champagne">your place.</em>
          </>
        }
        lead={
          <>
            {next.title} · <time dateTime={next.startsAt}>{next.dateLabel}</time>, {timeText(next)}
            {next.venue ? ` · ${next.venue}` : ""}
          </>
        }
        image={residence}
        imagePosition="50% 42%"
        next="var(--color-midnight)"
      />
      <EventRegistration event={next} />
      <EventJsonLd events={[next]} />
    </>
  );
}
