import type { Metadata } from "next";
import Visit from "@/components/Visit";
import SiteLayout from "@/components/SiteLayout";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata(
  "Visit Bluebird Cafe",
  "Find Bluebird Cafe near Café Coffee Day in Vadaj, Ahmedabad. See the location map and opening hours.",
  "/visit/",
);

export default function VisitPage() {
  return (
    <SiteLayout>
      <Visit />
    </SiteLayout>
  );
}
