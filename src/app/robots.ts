import type { MetadataRoute } from "next";
import { siteOrigin } from "../lib/public-metadata";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteOrigin ? new URL("/sitemap.xml", siteOrigin).href : undefined,
  };
}
