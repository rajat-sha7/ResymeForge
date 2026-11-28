import type { Metadata } from "next";

/** Render target for PDF export. Holds user data from the URL, so it must never be indexed. */
export const metadata: Metadata = {
  title: "Resume preview",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function PublicPreviewLayout({ children }: { children: React.ReactNode }) {
  return children;
}
