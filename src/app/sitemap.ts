import type { MetadataRoute } from "next";

import { cities } from "@/content/cities";
import { company } from "@/content/company";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = ["", "/services", "/service-areas", "/projects", "/about", "/contact"];

  return [
    ...staticRoutes.map((path) => ({
      url: `${company.url}${path}`,
      lastModified: now,
      priority: path === "" ? 1 : 0.8,
    })),
    ...services.map((s) => ({
      url: `${company.url}/services/${s.slug}`,
      lastModified: now,
      priority: 0.7,
    })),
    ...cities.map((c) => ({
      url: `${company.url}/service-areas/${c.slug}`,
      lastModified: now,
      priority: 0.6,
    })),
  ];
}
