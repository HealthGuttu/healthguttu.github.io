import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
import { TopicCards } from "@/components/TopicCards";
import { getArticles, getSiteData, siteUrl } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {};
  const { settings } = await getSiteData(); const t = tr(lang);
  return meta({ base: siteUrl(settings), lang, title: t("page.topics.title"), description: t("topics.sub"), paths: { en: "/en/topics", kn: "/kn/topics" } });
}
export default async function Topics({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const t = tr(lang);
  const [{ settings, categories, hosts }, articles] = await Promise.all([getSiteData(), getArticles(lang)]);
  const counts: Record<string, number> = {}; articles.forEach((a) => (counts[a.category] = (counts[a.category] ?? 0) + 1));
  return (
    <>
      <PageHero title={t("page.topics.title")} sub={t("topics.sub")} hostImage="/hosts/male-anatomy.webp"><Breadcrumbs lang={lang} base={siteUrl(settings)} items={[{ name: t("nav.topics") }]} /></PageHero>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6"><TopicCards lang={lang} categories={categories} hosts={hosts} counts={counts} /></div>
    </>
  );
}
