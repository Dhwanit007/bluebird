import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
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
  title: "Bluebird | Coffee bar & bakery on Mill Street",
  description:
    "Small-batch coffee and same-morning bakes. See the menu, opening hours and how to find us.",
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
