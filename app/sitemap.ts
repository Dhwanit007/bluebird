import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/seo";

export const dynamic = "force-static";

const routes = ["/", "/menu/", "/our-story/", "/visit/"];

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  return routes.map((route) => ({
    url: new URL(route, `${siteUrl}/`).toString(),
  }));
}
