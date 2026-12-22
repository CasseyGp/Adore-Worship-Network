"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { routes } from "@/content/site";

/** The site used to be one page; links shared as /#register etc. now open the matching page. */
const legacy: Record<string, string> = {
  "#about": routes.about,
  "#experience": routes.experience,
  "#partnership": routes.theragist,
  "#serve": routes.outreach,
  "#support": routes.support,
  "#faq": routes.faq,
  "#event": routes.events,
  "#register": routes.register,
};

export function LegacyHashRedirect() {
  const router = useRouter();
  useEffect(() => {
    const to = legacy[window.location.hash];
    if (to) router.replace(to);
  }, [router]);
  return null;
}
