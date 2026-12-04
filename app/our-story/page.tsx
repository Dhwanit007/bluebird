import type { Metadata } from "next";
import Story from "@/components/Story";
import PhotoGallery from "@/components/PhotoGallery";
import SiteLayout from "@/components/SiteLayout";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata(
  "Our Story",
  "Get to know Bluebird Cafe, a neighborhood coffee bar and bakery in Vadaj, Ahmedabad.",
  "/our-story/",
);

export default function StoryPage() {
  return (
    <SiteLayout>
      <Story />
      <PhotoGallery />
    </SiteLayout>
  );
}
