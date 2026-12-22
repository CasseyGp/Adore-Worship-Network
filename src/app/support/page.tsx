import embrace from "@/assets/photos/embrace.jpeg";
import { PageHero } from "@/components/layout/PageHero";
import { Support } from "@/components/sections/Support";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Support the Vision",
  description:
    "Your support helps Adore Worship Movement create meaningful spaces for worship, connection, and service. Giving is entirely voluntary and separate from registration.",
  path: "/support",
});

export default function SupportPage() {
  return (
    <>
      <PageHero
        label="Support"
        title={
          <>
            Support
            <br />
            <em className="text-champagne">the vision.</em>
          </>
        }
        lead="Meaningful spaces for worship, connection, and service — made possible together. Giving is entirely voluntary."
        image={embrace}
        imagePosition="44% 32%"
        next="var(--color-navy)"
      />
      <Support />
    </>
  );
}
