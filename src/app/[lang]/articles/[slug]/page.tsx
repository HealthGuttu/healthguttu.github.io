import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { SetAltPaths } from "@/components/AltPaths";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/PageHero";
import { ShareButtons } from "@/components/ShareButtons";
import { VideoGrid } from "@/components/VideoGrid";
import { availableLangs, getArticle, getArticles, getSiteData, getVideos, readingMinutes, renderMarkdown, siteUrl } from "@/lib/content";
import { fmtDate } from "@/lib/format";
import { bi, tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { listArticles } from "@/lib/store";
import { isLang, type Lang } from "@/lib/types";
import { TONE } from "@/lib/ui";

type P = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  const out: { lang: string; slug: string }[] = [];
  for (const a of await listArticles()) for (const l of availableLangs(a)) out.push({ lang: l, slug: a.slug });
  return out;
}
export const dynamicParams = false;

async function paths(slug: string) {
  const raw = (await listArticles()).find((x) => x.slug === slug);
  const langs = raw ? availableLangs(raw) : [];
  const p: Partial<Record<Lang, string>> = {};
  langs.forEach((l) => (p[l] = `/${l}/articles/${slug}`));
  return p;
}

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params; if (!isLang(lang)) return {};
  const a = await getArticle(lang, slug); if (!a) return {};
  const { settings } = await getSiteData();
  const L = a[lang];
  return meta({ base: siteUrl(settings), lang, title: L.metaTitle || L.title, description: L.metaDescription || L.excerpt, paths: await paths(slug), type: "article", publishedTime: a.publishedAt, image: a.image || undefined });
}

export default async function ArticlePage({ params }: P) {
  const { lang, slug } = await params; if (!isLang(lang)) notFound();
  const a = await getArticle(lang, slug); if (!a) notFound();
  const t = tr(lang);
  const [{ settings, categories, hosts }, all, videos, alt] = await Promise.all([getSiteData(), getArticles(lang), getVideos(), paths(slug)]);
  const base = siteUrl(settings);
  const L = a[lang];
  const cat = categories.find((c) => c.slug === a.category);
  const host = hosts.find((h) => h.id === a.host);
  const tone = TONE[cat?.color ?? "teal"] ?? TONE.teal;
  const { html, toc } = renderMarkdown(L.body);
  const mins = readingMinutes(L.body, lang);
  const related = a.relatedArticleSlugs.length ? a.relatedArticleSlugs.map((s) => all.find((x) => x.slug === s)).filter(Boolean) as typeof all : all.filter((x) => x.id !== a.id && x.category === a.category).slice(0, 3);
  const rv = videos.filter((v) => a.relatedVideoIds.includes(v.id) || v.relatedArticleSlugs.includes(a.slug));
  const url = `${base}/${lang}/articles/${a.slug}`;
  const showReview = a.reviewer.verified && a.reviewer.name;
  const other: Lang = lang === "en" ? "kn" : "en";
  const refs = a.references.filter((r) => r.title);

  return (
    <>
      <SetAltPaths paths={{ [other]: alt[other] ?? null }} />
      <JsonLd data={[
        { "@context": "https://schema.org", "@type": "Article", headline: L.title, description: L.excerpt, inLanguage: lang === "kn" ? "kn-IN" : "en", datePublished: a.publishedAt, dateModified: (showReview && a.lastReviewedAt) || a.publishedAt, mainEntityOfPage: url, image: a.image ? [a.image.startsWith("http") ? a.image : base + a.image] : [`${base}/brand/og.jpg`], author: { "@type": "Organization", name: a.authorName || "Health Guttu" }, publisher: { "@type": "Organization", name: "Health Guttu", logo: { "@type": "ImageObject", url: `${base}/icon.png` } }, ...(refs.length ? { citation: refs.filter((r) => r.url).map((r) => r.url) } : {}), ...(showReview ? { reviewedBy: { "@type": "Person", name: a.reviewer.name }, lastReviewed: a.lastReviewedAt || undefined } : {}) },
        ...rv.map((v) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.description || v.title, thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, uploadDate: v.publishedAt, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}` })),
      ]} />

      <header className={`relative overflow-hidden border-b-[3px] border-ink ${tone.bg} ${tone.fg}`}>
        <div className="mx-auto grid max-w-7xl items-end gap-6 px-4 pt-8 sm:px-6 md:grid-cols-[1fr_auto]">
          <div className="pb-10 md:pb-14">
            <div className="rounded-xl bg-white/90 px-3 py-1.5 text-ink inline-block"><Breadcrumbs lang={lang} base={base} items={[{ name: t("nav.articles"), href: `/${lang}/articles` }, ...(cat ? [{ name: bi(cat.name, lang), href: `/${lang}/topics/${cat.slug}` }] : []), { name: L.title }]} /></div>
            <h1 className="mt-5 max-w-4xl text-[clamp(2rem,4.6vw,3.8rem)]">{L.title}</h1>
            <p className="mt-4 max-w-3xl text-lg opacity-95">{L.excerpt}</p>
            <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold">
              <span>{t("art.by")} {a.authorName || "Health Guttu"}</span><span aria-hidden>•</span>
              <span>{t("art.published")} <time dateTime={a.publishedAt}>{fmtDate(a.publishedAt, lang)}</time></span><span aria-hidden>•</span>
              <span>{mins} {t("stories.read")}</span>
            </p>
          </div>
          {a.image ? <Image src={a.image} alt="" width={360} height={360} priority className="mb-6 hidden aspect-square w-56 rounded-3xl border-[3px] border-ink object-cover md:block" /> : host?.image ? <Image src={host.image} alt="" width={300} height={600} priority className="idle hidden h-[300px] w-auto object-contain md:block" /> : null}
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)_240px] lg:gap-12 lg:py-14">
        {/* TOC */}
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label={t("art.toc")}>
          {toc.length > 0 && (
            <nav className="rounded-2xl border-[3px] border-ink bg-white p-5 shadow-[5px_5px_0_var(--color-ink)]">
              <h2 className="font-display text-xl">{t("art.toc")}</h2>
              <ol className="mt-3 grid gap-1.5 text-[.98rem]">{toc.map((i) => <li key={i.id} className={i.level === 3 ? "pl-4" : ""}><a href={`#${i.id}`} className="font-semibold text-ink/80 underline-offset-4 hover:text-teal hover:underline">{i.text}</a></li>)}</ol>
            </nav>
          )}
        </aside>

        <article className="min-w-0">
          <div className="mb-6 flex flex-wrap gap-2 text-sm font-bold">
            <span className={`rounded-full border-2 border-ink px-3 py-1 ${a.evidenceLevel === "established" ? "bg-leaf/40" : "bg-sun/50"}`}>{t(`art.evidence.${a.evidenceLevel}`)}</span>
            {showReview ? <span className="rounded-full border-2 border-ink bg-mint px-3 py-1">{t("art.reviewer")}: {a.reviewer.name}{a.reviewer.credential ? `, ${a.reviewer.credential}` : ""}{a.lastReviewedAt ? ` · ${t("art.reviewed")}: ${fmtDate(a.lastReviewedAt, lang)}` : ""}</span> : <span className="rounded-full border-2 border-ink/40 bg-white px-3 py-1 text-ink/70">{t("art.notreviewed")}</span>}
            {!alt[other] && <span className="rounded-full border-2 border-ink/40 bg-white px-3 py-1 text-ink/70">{other === "kn" ? t("art.lang.none") : ""}</span>}
            {alt[other] && <Link href={alt[other]!} hrefLang={other} lang={other} className="rounded-full border-2 border-ink bg-white px-3 py-1 hover:bg-mint">{t("art.lang.other")} {other === "kn" ? "ಕನ್ನಡ" : "English"} →</Link>}
          </div>
          <div className="prose-hg" dangerouslySetInnerHTML={{ __html: html }} />

          <div className="mt-10 rounded-2xl border-[3px] border-ink bg-sun/25 p-5" role="note">
            <p className="flex items-center gap-2 font-display text-xl font-bold"><Icon name="shield" className="h-6 w-6" /> {t("art.warning")}</p>
            <p className="mt-1">{settings.disclaimer[lang] || t("disclaimer")}</p>
          </div>

          {refs.length > 0 && (
            <section className="mt-10" aria-labelledby="refs"><h2 id="refs" className="text-3xl">{t("art.refs")}</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-6">{refs.map((r, i) => <li key={i}>{r.url ? <a className="font-semibold text-teal underline underline-offset-4" href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a> : <span className="font-semibold">{r.title}</span>}{r.publisher && <span className="text-ink/70"> — {r.publisher}{r.year ? `, ${r.year}` : ""}</span>}</li>)}</ol>
            </section>
          )}

          {rv.length > 0 && <section className="mt-12" aria-labelledby="rv"><h2 id="rv" className="mb-5 text-3xl">{t("art.relatedvideos")}</h2><VideoGrid lang={lang} videos={rv} /></section>}
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <ShareButtons url={url} title={L.title} label={t("art.share")} copy={t("art.copy")} copied={t("art.copied")} />
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t-[3px] border-ink bg-paper-2 py-14" aria-labelledby="rel"><div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 id="rel" className="mb-6 text-3xl">{t("art.related")}</h2>
          <div className="grid gap-6 md:grid-cols-3">{related.map((r) => <ArticleCard key={r.id} a={r} lang={lang} category={categories.find((c) => c.slug === r.category)} host={hosts.find((h) => h.id === r.host)} />)}</div>
        </div></section>
      )}
    </>
  );
}
