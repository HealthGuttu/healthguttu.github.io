import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleFilter } from "@/components/ArticleFilter";
import { ArticleCard } from "@/components/ArticleCard";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
import { getArticles, getSiteData, siteUrl } from "@/lib/content";
import { bi, tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";

type P = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {};
  const { settings } = await getSiteData(); const t = tr(lang);
  return meta({ base: siteUrl(settings), lang, title: t("page.articles.title"), description: t("page.articles.sub"), paths: { en: "/en/articles", kn: "/kn/articles" } });
}
export default async function Articles({ params }: P) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const t = tr(lang);
  const [{ settings, categories, hosts }, all, en] = await Promise.all([getSiteData(), getArticles(lang), getArticles("en")]);
  return (
    <>
      <PageHero title={t("page.articles.title")} sub={t("page.articles.sub")} hostImage="/hosts/mother-front.webp"><Breadcrumbs lang={lang} base={siteUrl(settings)} items={[{ name: t("nav.articles") }]} /></PageHero>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <ArticleFilter
          label={t("nav.topics")} allLabel={t("videos.filter.all")}
          chips={categories.map((c) => ({ slug: c.slug, name: bi(c.name, lang) }))}
          items={all.map((a, i) => ({ category: a.category, node: <ArticleCard key={a.id} a={a} lang={lang} priority={i < 2} category={categories.find((c) => c.slug === a.category)} host={hosts.find((h) => h.id === a.host)} /> }))}
          empty={<div className="rounded-2xl border-[3px] border-dashed border-ink/40 bg-white p-8 text-lg"><p className="font-display text-2xl font-bold">{t("stories.empty")}</p>{lang === "kn" && en.length > 0 && <p className="mt-2">{t("stories.empty.other")} <Link href="/en/articles" className="font-bold text-teal underline">English →</Link></p>}</div>}
        />
      </div>
    </>
  );
}
