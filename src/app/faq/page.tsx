import { series } from "@/content/events";
import { PageHero } from "@/components/layout/PageHero";
import { Faq } from "@/components/sections/Faq";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "FAQ",
  description: `Questions before you come to ${series.name}: date, venue, registration, giving, the Theragist partnership, and how to contact the team.`,
  path: "/faq",
});

export default function FaqPage() {
  return (
    <>
      <PageHero
        label="FAQ"
        title={
          <>
            Everything you need
            <br />
            <em className="text-champagne">before you come.</em>
          </>
        }
        lead={`Dates, venue, registration and giving for ${series.name} — and how to reach the team.`}
        next="var(--color-ivory)"
      />
      <Faq />
    </>
  );
}
