import { routes } from "@/content/site";
import { PageHero } from "@/components/layout/PageHero";
import { Arrow, ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHero
      label="Not found"
      title={
        <>
          This page has
          <br />
          <em className="text-champagne">moved on.</em>
        </>
      }
      lead="The page you were looking for isn’t here — but the invitation still stands."
      next="var(--color-midnight)"
    >
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={routes.home}>
          Back to home <Arrow />
        </ButtonLink>
        <ButtonLink href={routes.register} variant="ghost-dark">
          Reserve Your Place
        </ButtonLink>
      </div>
    </PageHero>
  );
}
