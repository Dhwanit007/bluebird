import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const isPreviewDeployment = process.env.VERCEL_ENV === "preview";
  const sitemapUrl = siteUrl
    ? new URL("/sitemap.xml", `${siteUrl}/`).toString()
    : undefined;

  return {
    rules: isPreviewDeployment
      ? { userAgent: "*", disallow: "/" }
      : { userAgent: "*", allow: "/" },
    ...(sitemapUrl && !isPreviewDeployment ? { sitemap: sitemapUrl } : {}),
  };
}
