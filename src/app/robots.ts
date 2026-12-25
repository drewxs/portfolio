import { MetadataRoute } from "next";

import { meta } from "@/data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${meta.domain}/sitemap.xml`,
  };
}
