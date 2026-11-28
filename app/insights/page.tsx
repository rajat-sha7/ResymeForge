import type { Metadata } from "next";
import { pageMetadata, absoluteUrl, jsonLd, ORGANIZATION_ID, WEBSITE_ID } from "../lib/site";
import { insights } from "./data";
import Header from "../homepage/Header";
import Footer from "../homepage/Footer";
import { CTABand } from "../homepage/ui";
import InsightsBrowser from "./InsightsBrowser";

export const metadata: Metadata = pageMetadata({
  title: "Insights",
  description:
    "Guides on resume writing, applicant tracking systems, and the job search.",
  path: "/insights",
});

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Blog",
      "@id": `${absoluteUrl("/insights")}#blog`,
      name: "ResumeForge Insights",
      description: "Guides on resume writing, applicant tracking systems, and the job search.",
      url: absoluteUrl("/insights"),
      inLanguage: "en-US",
      publisher: { "@id": ORGANIZATION_ID },
      isPartOf: { "@id": WEBSITE_ID },
      blogPost: [...insights]
        .sort((a, b) => b.date.localeCompare(a.date))
        .map((p) => ({
          "@type": "BlogPosting",
          "@id": `${absoluteUrl(`/insights/${p.slug}`)}#article`,
          headline: p.title,
          description: p.excerpt,
          url: absoluteUrl(`/insights/${p.slug}`),
          datePublished: p.date,
        })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Insights", item: absoluteUrl("/insights") },
      ],
    },
  ],
};

export default function InsightsPage() {
  return (
    <main className="home-sans min-h-screen bg-[#f5f4ed] text-[#151b26] overflow-x-clip">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      <Header />
      <InsightsBrowser />
      <CTABand
        title="Put it into practice"
        body="Open the builder, pick a template, and watch the ATS score change as you apply what you've read."
      />
      <Footer />
    </main>
  );
}
