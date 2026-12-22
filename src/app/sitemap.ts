import type { MetadataRoute } from "next";
import { routes } from "@/content/site";
import { siteOrigin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin() ?? new URL("http://localhost:3000");
  return Object.values(routes).map((path) => ({
    url: new URL(path, origin).toString(),
    changeFrequency: "weekly",
    priority: path === routes.home ? 1 : path === routes.register ? 0.9 : 0.7,
  }));
}
