import heldInTears from "@/assets/photos/held-in-tears.jpeg";
import { series } from "@/content/events";
import { partnership } from "@/content/site";
import { PageHero } from "@/components/layout/PageHero";
import { Partnership } from "@/components/sections/Partnership";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Theragist",
  description: `${series.name} is presented in collaboration with ${series.partner}. ${partnership.summary}`,
  path: "/theragist",
});

export default function TheragistPage() {
  return (
    <>
      <PageHero
        label="Theragist"
        title={
          <>
            Adore <em className="text-champagne">×</em> Theragist
          </>
        }
        lead={`${series.name} is presented in collaboration with ${series.partner} — the professional care partner for the evening.`}
        image={heldInTears}
        imagePosition="54% 24%"
        next="var(--color-ivory-bright)"
      />
      <Partnership />
    </>
  );
}
