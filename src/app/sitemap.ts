import { MetadataRoute } from "next";

import { meta } from "@/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/shell"].map((path) => ({
    url: `${meta.domain}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path ? 0.5 : 1,
  }));
}
