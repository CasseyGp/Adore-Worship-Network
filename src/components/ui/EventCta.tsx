import { routes } from "@/content/site";
import { getEventTimeline } from "@/lib/events";
import { Arrow, ButtonLink, type ButtonVariant } from "@/components/ui/Button";

interface EventCtaProps {
  variant?: ButtonVariant;
  className?: string;
  /** Label while a gathering is open for registration. */
  label?: string;
}

/**
 * The site's main call to action. With a gathering open for registration it reserves a place;
 * between gatherings it leads to the events page instead of a closed form.
 */
export async function EventCta({ variant = "primary", className = "", label = "Reserve Your Place" }: EventCtaProps) {
  const { next } = await getEventTimeline();
  return (
    <ButtonLink href={next ? routes.register : routes.events} variant={variant} className={className}>
      {next ? label : "Explore Events"} <Arrow />
    </ButtonLink>
  );
}
