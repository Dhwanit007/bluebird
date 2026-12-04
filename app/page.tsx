import type { Metadata } from "next";
import Hero from "@/components/Hero";
import HomeLinks from "@/components/HomeLinks";
import PhotoGallery from "@/components/PhotoGallery";
import SeasonalSpotlight from "@/components/SeasonalSpotlight";
import SiteLayout from "@/components/SiteLayout";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata(
  "Coffee & Bakery in Vadaj, Ahmedabad",
  "Visit Bluebird Cafe in Vadaj, Ahmedabad for coffee, fresh bakes, daily specials, and a welcoming neighborhood cafe.",
  "/",
);

export default function Home() {
  return (
    <SiteLayout>
        <Hero />
        <SeasonalSpotlight />
        <PhotoGallery />
        <HomeLinks />
    </SiteLayout>
  );
}
