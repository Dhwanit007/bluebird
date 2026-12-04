import type { Metadata } from "next";
import Menu from "@/components/Menu";
import SiteLayout from "@/components/SiteLayout";
import { createPageMetadata } from "@/data/seo";

export const metadata: Metadata = createPageMetadata(
  "Cafe Menu",
  "Browse Bluebird Cafe's coffee and bakery menu in Vadaj, Ahmedabad. Search drinks and fresh bakes by name or category.",
  "/menu/",
);

export default function MenuPage() {
  return (
    <SiteLayout>
      <Menu />
    </SiteLayout>
  );
}
