import { MetadataRoute } from "next";

import { meta } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: meta.domain,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
