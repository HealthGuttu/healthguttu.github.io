import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
import { Icon, SocialIcon } from "@/components/Icon";
import { VideoLibrary } from "@/components/VideoLibrary";
import { getArticles, getSiteData, getVideos, siteUrl } from "@/lib/content";
import { bi, tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {};
  const { settings } = await getSiteData(); const t = tr(lang);
  return meta({ base: siteUrl(settings), lang, title: t("page.videos.title"), description: t("videos.sub"), paths: { en: "/en/videos", kn: "/kn/videos" } });
}
export default async function Videos({ params }: P) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const t = tr(lang);
  const [{ settings, categories }, videos, articles] = await Promise.all([getSiteData(), getVideos(), getArticles(lang)]);
  const titles = Object.fromEntries(articles.map((a) => [a.slug, { title: a[lang].title, href: `/${lang}/articles/${a.slug}` }]));
  return (
    <>
      <JsonLd data={videos.map((v) => ({ "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.description || v.title, thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`, uploadDate: v.publishedAt || undefined, embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, ...(v.durationSec ? { duration: `PT${Math.floor(v.durationSec / 60)}M${v.durationSec % 60}S` } : {}) }))} />
      <PageHero title={t("page.videos.title")} sub={t("videos.sub")} hostImage="/hosts/girl-front.webp"><Breadcrumbs lang={lang} base={siteUrl(settings)} items={[{ name: t("nav.videos") }]} /></PageHero>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <VideoLibrary lang={lang} videos={videos} topics={categories.map((c) => ({ slug: c.slug, name: bi(c.name, lang) }))} articleTitles={titles} />
        <a href={settings.social.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-10 !bg-coral !text-white"><SocialIcon name="youtube" className="h-6 w-6" /> {t("videos.subscribe")} <Icon name="arrow" className="h-5 w-5" /></a>
      </div>
    </>
  );
}
