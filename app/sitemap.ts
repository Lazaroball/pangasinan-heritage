import type { MetadataRoute } from "next";
import { heritageSites } from "@/lib/heritage-sites-data";
import { SITE_URL } from "@/lib/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/heritage-sites", "/destinations", "/about"];
  const sitePages = heritageSites.map((site) => `/heritage-sites/${site.slug}`);
  return [...pages, ...sitePages].map((path) => ({ url: `${SITE_URL}${path}/` }));
}
