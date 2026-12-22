import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Absolute origin for canonical URLs and the sitemap: SITE_URL when set, otherwise the
 * project's production domain on Vercel. Undefined locally, where neither exists.
 */
export function siteOrigin(): URL | undefined {
  const raw = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  if (!raw) return undefined;
  try {
    return new URL(raw);
  } catch {
    return undefined;
  }
}

/** Per-page title, description and social card, consistent across every route. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const full = `${title} — ${site.name}`;
  const absolute = Boolean(siteOrigin());
  return {
    title,
    description,
    ...(absolute ? { alternates: { canonical: path } } : {}),
    openGraph: { title: full, description, type: "website", siteName: site.name, locale: "en_NG", ...(absolute ? { url: path } : {}) },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
