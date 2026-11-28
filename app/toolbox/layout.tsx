import type { Metadata } from "next";
import { pageMetadata } from "../lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Toolbox",
  description:
    "All your saved resumes in one place. Create, rename, duplicate or delete them and see each one's ATS score.",
  path: "/toolbox",
});

export default function ToolboxLayout({ children }: { children: React.ReactNode }) {
  return children;
}
