import { insights } from "../insights/data";
import { SITE_NAME, SITE_DESCRIPTION, TEMPLATES, absoluteUrl } from "./site";

const decode = (s: string) =>
  s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");

/** Minimal HTML → Markdown for the article bodies in insights/data.ts (h2/h3, p, lists, strong/em, blockquote, br). */
export function htmlToMarkdown(html: string): string {
  let md = html.replace(/\r/g, "");
  md = md.replace(/<ol>([\s\S]*?)<\/ol>/g, (_, inner: string) => {
    let n = 0;
    return "\n" + inner.replace(/<li>([\s\S]*?)<\/li>/g, (_m, li: string) => `${++n}. ${li.trim()}\n`) + "\n";
  });
  md = md.replace(/<ul>([\s\S]*?)<\/ul>/g, (_, inner: string) => "\n" + inner.replace(/<li>([\s\S]*?)<\/li>/g, (_m, li: string) => `- ${li.trim()}\n`) + "\n");
  md = md
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, "\n## $1\n\n")
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, "\n### $1\n\n")
    .replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, "\n> $1\n\n")
    .replace(/<br\s*\/?>/g, "\n")
    .replace(/<\/?strong>/g, "**")
    .replace(/<\/?em>/g, "_")
    .replace(/<p>([\s\S]*?)<\/p>/g, "$1\n\n")
    .replace(/<[^>]+>/g, "");
  return decode(md)
    .split("\n")
    .map((l) => l.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/^((?:- |\d+\. ).*)\n\n(?=- |\d+\. )/gm, "$1\n")
    .trim();
}

const byDate = [...insights].sort((a, b) => b.date.localeCompare(a.date));

const intro = `# ${SITE_NAME}

> ${SITE_DESCRIPTION}

${SITE_NAME} is a free, browser-based resume builder. There is no account or sign-up. Drafts are saved in the browser's local storage on the user's device. Word (.docx) export is generated entirely in the browser; PDF export sends the resume to the server once so a headless browser can render it, then returns the file.

## Product

- [Resume builder](${absoluteUrl("/builder")}): Editor with live preview, ATS health score, job-description keyword matching, custom and reorderable sections, undo, and PDF / Word export.
- [Toolbox](${absoluteUrl("/toolbox")}): Manage saved resumes: create, rename, duplicate, delete, and see each one's ATS score.
- [About](${absoluteUrl("/about")}): Why the product exists, the rules it follows, and where resume data goes.

## Templates

Open any template directly with \`${absoluteUrl("/builder")}?template=<id>\`.

${TEMPLATES.map((t) => `- [${t.name}](${absoluteUrl(`/builder?template=${t.id}`)}): ${t.body}`).join("\n")}

## Key facts

- Price: free. No paid tier.
- Account: none required.
- Templates: ${TEMPLATES.length}, all single-column real text with no tables or images, so ATS parsers can read them.
- ATS score: each deduction explains what caused it and which section to change.
- Export formats: PDF and Word (.docx).
`;

export function buildLlmsTxt(): string {
  return `${intro}
## Insights (guides)

${byDate.map((p) => `- [${p.title}](${absoluteUrl(`/insights/${p.slug}`)}): ${p.excerpt}`).join("\n")}

## Optional

- [Full text of all guides](${absoluteUrl("/llms-full.txt")}): Every Insights article as Markdown in one file.
- [Sitemap](${absoluteUrl("/sitemap.xml")})
`;
}

export function buildLlmsFullTxt(): string {
  const articles = byDate
    .map(
      (p) => `---

# ${p.title}

URL: ${absoluteUrl(`/insights/${p.slug}`)}
Published: ${p.date}
Category: ${p.category}
Tags: ${p.tags.join(", ")}

> ${p.excerpt}

${htmlToMarkdown(p.content)}
`,
    )
    .join("\n");
  return `${intro}
## Insights (full text)

${articles}`;
}
