import type { MetadataRoute } from "next";
import { ideas } from "@/content/ideas";
import { announcements } from "@/content/announcements";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/idei/", "/propune/", "/raporteaza/", "/probleme/", "/harta/", "/anunturi/", "/bugetare/", "/transparenta/", "/evenimente/", "/voluntariat/", "/despre/", "/ghid/", "/prezentare/", "/primarie/", "/confidentialitate/", "/cookies/", "/termeni/", "/reguli/", "/accesibilitate/"];
  return [
    ...pages.map((p) => ({ url: SITE_URL + p, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...ideas.map((i) => ({ url: `${SITE_URL}/idei/${i.id}/`, lastModified: i.date, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...announcements.map((a) => ({ url: `${SITE_URL}/anunturi/${a.id}/`, lastModified: a.date, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
