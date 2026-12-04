import type { Metadata } from "next";
import { site } from "@/data/site";

function resolveSiteUrl() {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredUrl) {
    const normalizedUrl = /^https?:\/\//i.test(configuredUrl)
      ? configuredUrl
      : `https://${configuredUrl}`;
    return new URL(normalizedUrl).origin;
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  return vercelUrl ? new URL(`https://${vercelUrl}`).origin : undefined;
}

export const siteUrl = resolveSiteUrl();

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const url = siteUrl ? new URL(path, `${siteUrl}/`).toString() : undefined;
  const socialImage = siteUrl
    ? [{ url: new URL("/images/coffee-hero.jpg", `${siteUrl}/`).toString() }]
    : undefined;
  const fullTitle = `${title} | ${site.name} Cafe`;

  return {
    title: path === "/" ? fullTitle : title,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "en_IN",
      siteName: `${site.name} Cafe`,
      ...(url ? { url } : {}),
      ...(socialImage ? { images: socialImage } : {}),
    },
    twitter: {
      card: socialImage ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(socialImage ? { images: socialImage.map((image) => image.url) } : {}),
    },
  };
}
