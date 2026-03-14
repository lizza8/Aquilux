import "./globals.css";

import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";

import { GlassNavbar } from "@/components/ui/GlassNavbar";
import { CursorTrail } from "@/components/ui/CursorTrail";
import { MobileCTABar } from "@/components/ui/MobileCTABar";
import { UnderwaterAtmosphere } from "@/components/ui/UnderwaterAtmosphere";
import { BubbleBurst } from "@/components/ui/BubbleBurst";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

export const metadata: Metadata = {
  title: "AQUILUX — Where the ocean becomes your palace.",
  description:
    "Luxury underwater yachts and residences with immersive oceanic experiences.",
  metadataBase: new URL("https://aquilux.world")
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-deep-ocean text-surface">
        <UnderwaterAtmosphere />
        <CursorTrail />
        <BubbleBurst />
        <GlassNavbar />
        <main className="pt-24 sm:pt-28">{children}</main>
        <MobileCTABar />
      </body>
    </html>
  );
}
