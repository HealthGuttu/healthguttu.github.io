import type { Metadata } from "next";
import type { Lang } from "./types";

export const OG_IMAGE = "/brand/og.jpg";

/** Build per-language canonical + hreflang alternates. `paths` maps lang → path (without origin) for languages that exist. */
export function alternates(base: string, paths: Partial<Record<Lang, string>>, current: Lang) {
  const languages: Record<string, string> = {};
  (Object.keys(paths) as Lang[]).forEach((l) => { languages[l === "kn" ? "kn-IN" : "en"] = base + paths[l]; });
  const first = paths.en ?? paths.kn;
  if (first) languages["x-default"] = base + (paths.en ?? first);
  return { canonical: base + (paths[current] ?? first ?? "/"), languages };
}

export function meta(opts: {
  base: string; lang: Lang; title: string; description: string; paths: Partial<Record<Lang, string>>;
  type?: "website" | "article"; image?: string; publishedTime?: string; noindex?: boolean;
}): Metadata {
  const { base, lang, title, description, paths, type = "website", image = OG_IMAGE } = opts;
  const alt = alternates(base, paths, lang);
  return {
    title, description,
    alternates: alt,
    robots: opts.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title, description, url: alt.canonical, siteName: lang === "kn" ? "ಹೆಲ್ತ್ ಗುಟ್ಟು · Health Guttu" : "Health Guttu",
      locale: lang === "kn" ? "kn_IN" : "en_IN", alternateLocale: lang === "kn" ? ["en_IN"] : ["kn_IN"],
      type, images: [{ url: image.startsWith("http") ? image : base + image, width: 1200, height: 670 }],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
