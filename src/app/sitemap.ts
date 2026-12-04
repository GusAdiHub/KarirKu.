import type { MetadataRoute } from "next";
import { templateExamples } from "../features/cv/showcase/template-gallery";
import { siteOrigin } from "../lib/public-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];

  const paths = [
    "/",
    "/templates",
    ...templateExamples.map(({ detail }) => detail),
    "/about",
    "/faq",
    "/guide",
    "/privacy",
    "/terms",
  ];

  return paths.map((path) => ({ url: new URL(path, siteOrigin).href }));
}
