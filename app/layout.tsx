import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { siteUrl } from "@/data/seo";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--f-display",
  display: "swap",
});

const body = Figtree({
  subsets: ["latin"],
  variable: "--f-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(`${siteUrl}/`) : undefined,
  title: {
    default: "Bluebird Cafe | Coffee & Bakery in Vadaj, Ahmedabad",
    template: "%s | Bluebird Cafe",
  },
  description:
    "Coffee, fresh bakes and a welcoming neighborhood spot in Vadaj, Ahmedabad.",
  openGraph: {
    title: "Bluebird Cafe | Coffee & Bakery in Vadaj, Ahmedabad",
    description:
      "Coffee, fresh bakes and a welcoming neighborhood spot in Vadaj, Ahmedabad.",
    type: "website",
    locale: "en_IN",
    siteName: "Bluebird Cafe",
    ...(siteUrl
      ? {
          url: siteUrl,
          images: [{ url: "/images/coffee-hero.jpg" }],
        }
      : {}),
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title: "Bluebird Cafe | Coffee & Bakery in Vadaj, Ahmedabad",
    description:
      "Coffee, fresh bakes and a welcoming neighborhood spot in Vadaj, Ahmedabad.",
    ...(siteUrl ? { images: ["/images/coffee-hero.jpg"] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
