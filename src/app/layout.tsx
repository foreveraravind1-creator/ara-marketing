import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import UtmCapture from "@/components/marketing/UtmCapture";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://armarketing.vercel.app"
).replace(/\/+$/, "");

const SITE_TITLE = "1st-Dollar | Denial Worklist Copilot for US RCM Pods";
const SITE_DESCRIPTION =
  "Zero EHR integration. Zero AI token tax. Collapse 835s, unpaid spreadsheets, and text-layer EOB PDFs into a supervisor-ready 20-column US RCM Excel worklist.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "1st-Dollar",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/ar_hero_bg.png",
        width: 1024,
        height: 1024,
        alt: "1st-Dollar (SKU A) deterministic US healthcare RCM denial worklist copilot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/ar_hero_bg.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <UtmCapture />
        <Analytics />
      </body>
    </html>
  );
}
