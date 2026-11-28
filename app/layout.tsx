import type { Metadata, Viewport } from "next";
import "./globals.css";
import Toast from './components/Toast';
import { siteFontVars } from './fonts';
import {
  SITE_URL,
  SITE_NAME,
  SITE_TITLE,
  SITE_DESCRIPTION,
  ORGANIZATION_ID,
  WEBSITE_ID,
  TEMPLATES,
  absoluteUrl,
  jsonLd,
} from './lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_TITLE, template: `%s – ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "resume builder",
    "ATS resume",
    "ATS-friendly resume",
    "resume checker",
    "ATS score",
    "resume templates",
    "free resume builder",
    "job description keyword match",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "productivity",
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#f5f4ed",
  width: "device-width",
  initialScale: 1,
};

const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": ORGANIZATION_ID },
    },
    {
      "@type": "WebApplication",
      "@id": `${SITE_URL}/#app`,
      name: SITE_NAME,
      url: absoluteUrl("/builder"),
      description: SITE_DESCRIPTION,
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Resume builder",
      operatingSystem: "Any (web browser)",
      browserRequirements: "Requires JavaScript. Works in current versions of Chrome, Edge, Firefox and Safari.",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      featureList: [
        `${TEMPLATES.length} field-specific templates: ${TEMPLATES.map((t) => t.name).join(", ")}`,
        "ATS health score with per-section fixes",
        "Job description keyword matching",
        "Custom, reorderable sections",
        "Drafts saved in the browser, no account needed",
        "PDF and Word (.docx) export",
      ],
      publisher: { "@id": ORGANIZATION_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={siteFontVars} suppressHydrationWarning>
      <body className="antialiased">
        {/* Runs before first paint: lets scroll-reveal CSS hide content only when JS is available. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-motion','')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(siteSchema)} />
        {children}
        <Toast />
      </body>
    </html>
  );
}
