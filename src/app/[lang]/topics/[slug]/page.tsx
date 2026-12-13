import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
import { VideoGrid } from "@/components/VideoGrid";
import { getArticles, getSiteData, getVideos, siteUrl } from "@/lib/content";
import { bi, tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";

type P = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  const { categories } = await getSiteData();
  return categories.flatMap((c) => ["en", "kn"].map((lang) => ({ lang, slug: c.slug })));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, slug } = await params; if (!isLang(lang)) return {};
  const { settings, categories } = await getSiteData(); const c = categories.find((x) => x.slug === slug); if (!c) return {};
  return meta({ base: siteUrl(settings), lang, title: bi(c.name, lang), description: bi(c.description, lang), paths: { en: `/en/topics/${slug}`, kn: `/kn/topics/${slug}` } });
}
export default async function Topic({ params }: P) {
  const { lang, slug } = await params; if (!isLang(lang)) notFound();
  const t = tr(lang);
  const [{ settings, categories, hosts }, articles, videos] = await Promise.all([getSiteData(), getArticles(lang), getVideos()]);
  const c = categories.find((x) => x.slug === slug); if (!c) notFound();
  const list = articles.filter((a) => a.category === slug);
  const vids = videos.filter((v) => v.category === slug && (v.language === lang || v.language === "unset"));
  const host = hosts.find((h) => h.id === c.host);
  return (
    <>
      <PageHero title={bi(c.name, lang)} sub={bi(c.description, lang)} hostImage={host?.image}>
        <Breadcrumbs lang={lang} base={siteUrl(settings)} items={[{ name: t("nav.topics"), href: `/${lang}/topics` }, { name: bi(c.name, lang) }]} />
      </PageHero>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {list.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map((a) => <ArticleCard key={a.id} a={a} lang={lang} category={c} host={hosts.find((h) => h.id === a.host)} />)}</div> : <p className="rounded-2xl border-[3px] border-dashed border-ink/40 bg-white p-8 text-lg">{t("topic.noarticles")}</p>}
        {vids.length > 0 && <section className="mt-14" aria-labelledby="tv"><h2 id="tv" className="mb-6 text-3xl">{t("nav.videos")}</h2><VideoGrid lang={lang} videos={vids} /></section>}
        <nav className="mt-14" aria-label={t("topic.all")}>
          <h2 className="mb-4 text-2xl">{t("topic.all")}</h2>
          <ul className="flex flex-wrap gap-2">{categories.map((x) => <li key={x.id}><Link href={`/${lang}/topics/${x.slug}`} aria-current={x.slug === slug ? "page" : undefined} className={`inline-block rounded-full border-[3px] border-ink px-4 py-1.5 font-display text-lg font-bold ${x.slug === slug ? "bg-ink text-white" : "bg-white hover:bg-mint"}`}>{bi(x.name, lang)}</Link></li>)}</ul>
        </nav>
      </div>
    </>
  );
}
