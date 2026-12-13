import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
import { getSiteData, siteUrl } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";
import { Body } from "./body";

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {};
  const { settings } = await getSiteData(); const t = tr(lang);
  return meta({ base: siteUrl(settings), lang, title: t("about.title"), description: t("about.title") + " — Health Guttu", paths: { en: "/en/about", kn: "/kn/about" } });
}
export default async function Page({ params }: P) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const t = tr(lang); const { settings } = await getSiteData();
  return (<>
    <PageHero title={t("about.title")}><Breadcrumbs lang={lang} base={siteUrl(settings)} items={[{ name: t("about.title") }]} /></PageHero>
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6"><div className="prose-hg"><Body lang={lang} settings={settings} /></div></div>
  </>);
}
