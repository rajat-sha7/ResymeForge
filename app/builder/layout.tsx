import type { Metadata } from "next";
import { pageMetadata } from "../lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Resume builder",
  description:
    "Write your resume with a live preview and an ATS score that updates as you type. Paste a job post to check keyword coverage, then export to PDF or Word.",
  path: "/builder",
});

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
