import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Glow from "@/components/glow";
import JsonLd from "@/components/json-ld";
import { SITE_URL, person } from "@/lib/site";
import { siteGraph } from "@/lib/structured-data";
import "./globals.css";

const host = localFont({ src: "./host.woff2", weight: "300 800", variable: "--font", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f6f5fd",
};

/** Runs before the first paint: sets light or dark, and plays the opening once per visit. */
const beforePaint = `(function(){var r=document.documentElement;try{r.dataset.mode=localStorage.getItem("mode")||"light";if(location.hash||location.pathname!=="/"||sessionStorage.getItem("opened"))r.dataset.intro="off";sessionStorage.setItem("opened","1")}catch(e){r.dataset.mode="light"}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={host.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      </head>
      <body>
        <JsonLd data={siteGraph} />
        <Glow />
        {children}
      </body>
    </html>
  );
}
