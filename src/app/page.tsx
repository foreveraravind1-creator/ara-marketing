import React from 'react';
import Link from 'next/link';
import './marketing.css';

import TopNav from '@/components/marketing/TopNav';
import Hero from '@/components/marketing/Hero';
import TrustBadges from '@/components/marketing/TrustBadges';
import Features from '@/components/marketing/Features';
import Ecosystem from '@/components/marketing/Ecosystem';
import Security from '@/components/marketing/Security';
import LiveSystemGallery from '@/components/marketing/LiveSystemGallery';
import Pricing from '@/components/marketing/Pricing';
import FAQ from '@/components/marketing/FAQ';
import LeadModal from '@/components/marketing/LeadModal';
import { FAQ_ITEMS } from '@/lib/faq-data';

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://armarketing.vercel.app"
).replace(/\/+$/, "");

const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@1st-dollar.com";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "1st-Dollar",
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressCountry: "IN",
      },
      // Replace the LinkedIn placeholder URL below when your company page is live
      sameAs: [
        "https://github.com/foreveraravind1-creator",
        "https://www.linkedin.com/company/1st-dollar",
      ],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${SITE_URL}/#software`,
      name: "1st-Dollar (SKU A)",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
      description:
        "Zero EHR integration, zero AI token tax denial worklist copilot for India-based US healthcare RCM pods. Collapses X12 835 EDI, Kareo-style CSV/XLSX/XLS spreadsheets, and text-layer EOB PDFs into one SOP-driven worklist with primary CARC routing, configurable $1,000 CO-45 threshold, exact-cent math reconciliation, timely filing checks, supervisor HITL, and a 20-column biller Excel export.",
      offers: [
        {
          "@type": "Offer",
          name: "Free De-Identified Sample Run",
          price: "0",
          priceCurrency: "USD",
          description:
            "Send 5–10 de-identified text-layer PDFs, 835s, or unpaid spreadsheets and inspect the 20-column Excel output.",
        },
        {
          "@type": "Offer",
          name: "60-Day Pilot",
          price: "1500",
          priceCurrency: "USD",
          description:
            "1 practice/pod, supported 835 + spreadsheet + text-layer PDF formats, supervisor HITL, baseline tracking, and zero AI token or per-claim surcharges.",
        },
        {
          "@type": "Offer",
          name: "Founding Partner",
          price: "650",
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "650",
            priceCurrency: "USD",
            unitText: "MONTH",
          },
          description:
            "Locked-in flat monthly rate per practice/pod after the 60-day pilot. Cloud-hosted SaaS with zero AI tax (private/on-prem deployment available for enterprise pods).",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function MarketingPage() {
  return (
    <div className="marketing-page bg-white text-[#0F172A]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <TopNav />
      <main>
        <Hero />
        <TrustBadges />
        <Features />
        <Ecosystem />
        <Security />
        <LiveSystemGallery />
        <Pricing />
        <FAQ />
      </main>

      <LeadModal />

      <footer className="border-t border-[#E2E8F0] bg-[#F5F7FA] py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            <div className="text-sm font-semibold text-[#0F172A]">
              1st-Dollar (SKU A)
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Chennai, India • Deterministic denial worklist copilot for US healthcare RCM pods.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="whitespace-nowrap hover:text-[#0F172A]"
            >
              {CONTACT_EMAIL}
            </a>
            <Link href="/llms.txt" className="whitespace-nowrap hover:text-[#0F172A]">
              llms.txt
            </Link>
            <Link href="/sitemap.xml" className="whitespace-nowrap hover:text-[#0F172A]">
              sitemap.xml
            </Link>
            <span className="whitespace-nowrap">© 2026 1st-Dollar. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
