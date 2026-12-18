import type { MetadataRoute } from "next";
import portrait from "@/assets/abdul-javaz-t-flutter-developer.jpg";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: new Date(site.lastUpdated),
      changeFrequency: "monthly",
      priority: 1,
      // Image sitemap: the portrait and the social card, so both can surface in image search.
      images: [`${site.url}${portrait.src}`, `${site.url}/opengraph-image`],
    },
  ];
}
