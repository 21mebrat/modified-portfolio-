import type { MetadataRoute } from "next";

import { getPortfolioContent } from "@/content";
import { siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl ?? "";
  const content = getPortfolioContent();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl ? `${baseUrl}/` : "/",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: baseUrl ? `${baseUrl}/work` : "/work",
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const caseStudyRoutes: MetadataRoute.Sitemap = content.caseStudiesSection.caseStudies.map(
    (study) => ({
      url: baseUrl ? `${baseUrl}/work/${study.slug}` : `/work/${study.slug}`,
      changeFrequency: "monthly",
      priority: 0.9,
    })
  );

  return [...staticRoutes, ...caseStudyRoutes];
}
