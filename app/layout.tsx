import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Inter_Tight } from "next/font/google";
import { AvailabilityTab } from "@/components/layout/AvailabilityTab";
import { MobileContactPill } from "@/components/layout/MobileContactPill";
import { Header } from "@/components/layout/Header";
import { site } from "@/data/site";

import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  weight: "800",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  weight: ["500", "700"],
  subsets: ["latin"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    siteName: site.name,
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${interTight.variable} ${plexMono.variable} antialiased motion-safe:scroll-smooth`}
    >
      {/* Extensions such as ColorZilla add attributes to <body> before React
          loads; this silences that one element's mismatch warning only. */}
      <body
        suppressHydrationWarning
        className="bg-dark-surface font-body text-bone selection:bg-accent selection:text-bone overflow-x-hidden"
      >
        <Header />
        <AvailabilityTab />
        {children}
        <MobileContactPill />
      </body>
    </html>
  );
}
