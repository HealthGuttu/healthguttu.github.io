import type { MetadataRoute } from "next";
import { availableLangs, getSiteData, siteUrl } from "@/lib/content";
import { listArticles } from "@/lib/store";

export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { settings, categories } = await getSiteData();
  const base = siteUrl(settings);
  const alt = (p: string) => ({ languages: { en: `${base}/en${p}/`, "kn-IN": `${base}/kn${p}/`, "x-default": `${base}/en${p}/` } });
  const out: MetadataRoute.Sitemap = [];
  for (const p of ["", "/topics", "/articles", "/videos", "/about", "/contact", "/privacy", "/disclaimer"])
    for (const l of ["en", "kn"]) out.push({ url: `${base}/${l}${p}/`, changeFrequency: p === "" ? "weekly" : "monthly", priority: p === "" ? 1 : 0.6, alternates: alt(p) });
  for (const c of categories) for (const l of ["en", "kn"]) out.push({ url: `${base}/${l}/topics/${c.slug}/`, changeFrequency: "weekly", priority: 0.7, alternates: alt(`/topics/${c.slug}`) });
  for (const a of await listArticles()) {
    const langs = availableLangs(a);
    const languages: Record<string, string> = {};
    langs.forEach((l) => (languages[l === "kn" ? "kn-IN" : "en"] = `${base}/${l}/articles/${a.slug}/`));
    if (langs.includes("en")) languages["x-default"] = `${base}/en/articles/${a.slug}/`;
    langs.forEach((l) => out.push({ url: `${base}/${l}/articles/${a.slug}/`, lastModified: a.publishedAt || undefined, changeFrequency: "monthly", priority: 0.8, alternates: { languages } }));
  }
  return out;
}
