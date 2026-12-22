import hands from "@/assets/photos/hands-joined.jpeg";
import { outreachArms } from "@/content/outreach";
import { PageHero } from "@/components/layout/PageHero";
import { Serve } from "@/components/sections/Serve";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Outreach",
  description: `Member registration and outreach deployment. Every member of Adore Worship Movement is invited to plug into at least one of ${outreachArms.length} outreach arms.`,
  path: "/outreach",
});

export default function OutreachPage() {
  return (
    <>
      <PageHero
        label="Outreach"
        title={
          <>
            Serve with
            <br />
            <em className="text-champagne">Adore.</em>
          </>
        }
        lead="Every member of Adore Worship Movement is invited to actively plug into at least one outreach initiative."
        image={hands}
        imagePosition="70% 40%"
        next="var(--color-sand)"
      />
      <Serve />
    </>
  );
}
