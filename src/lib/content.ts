import "server-only";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { getSettings, listArticles, listCategories, listHosts, listVideos } from "./store";
import type { Article, Lang, Video } from "./types";

export const isVisible = (a: Article, lang: Lang, now = Date.now()) =>
  a.status === "published" && a[lang].ready && !!a[lang].title && !!a[lang].body && (!a.publishAt || Date.parse(a.publishAt) <= now);

export async function getArticles(lang: Lang): Promise<Article[]> {
  const all = await listArticles();
  return all.filter((a) => isVisible(a, lang)).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getArticle(lang: Lang, slug: string) {
  return (await getArticles(lang)).find((a) => a.slug === slug) ?? null;
}

/** Which languages does this article exist in (for hreflang / switcher)? */
export const availableLangs = (a: Article): Lang[] => (["en", "kn"] as Lang[]).filter((l) => isVisible(a, l));

export const readingMinutes = (md: string, lang: Lang) => {
  const words = md.trim().split(/\s+/).filter(Boolean).length;
  const wpm = lang === "kn" ? 150 : 210;
  return Math.max(1, Math.round(words / wpm));
};

export interface TocItem { id: string; text: string; level: 2 | 3 }

const slugify = (t: string) =>
  t.toLowerCase().normalize("NFKD").replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-").slice(0, 60) || "section";

/** Markdown → sanitized HTML with stable heading ids + a table of contents. */
export function renderMarkdown(md: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Set<string>();
  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const text = tokens.map((t: any) => t.raw ?? t.text ?? "").join("").replace(/[*_`]/g, "");
    let id = slugify(text);
    while (used.has(id)) id += "-2";
    used.add(id);
    if (depth === 2 || depth === 3) toc.push({ id, text, level: depth as 2 | 3 });
    return `<h${depth} id="${id}">${marked.Parser.parseInline(tokens)}</h${depth}>`;
  };
  const raw = marked.parse(md, { renderer, async: false, gfm: true }) as string;
  const html = sanitizeHtml(raw, {
    allowedTags: ["h2", "h3", "h4", "p", "ul", "ol", "li", "a", "strong", "em", "blockquote", "br", "hr", "code", "img", "table", "thead", "tbody", "tr", "th", "td"],
    allowedAttributes: { a: ["href", "title", "rel", "target"], img: ["src", "alt", "width", "height", "loading"], h2: ["id"], h3: ["id"], h4: ["id"] },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: { img: (tag, attribs) => ({ tagName: "img", attribs: { ...attribs, ...(attribs.src?.startsWith("/") && !attribs.src.startsWith("//") ? { src: BASE_PATH + attribs.src } : {}) } }), a: (tag, attribs) => ({ tagName: "a", attribs: { ...attribs, rel: "noopener noreferrer", ...(attribs.href?.startsWith("http") ? { target: "_blank" } : {}) } }) },
  });
  return { html, toc };
}

export async function getVideos(): Promise<Video[]> {
  return (await listVideos()).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export async function getSiteData() {
  const [settings, categories, hosts] = await Promise.all([getSettings(), listCategories(), listHosts()]);
  return { settings, categories, hosts };
}

export { fmtDate } from "./format";

export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/$/, "");
/** Full public address of the site INCLUDING the GitHub Pages sub-folder (if any), no trailing slash. */
export const siteUrl = (s?: { siteUrl?: string }) => ((process.env.NEXT_PUBLIC_SITE_URL || s?.siteUrl || "http://localhost:3000").replace(/\/$/, "") + BASE_PATH);
