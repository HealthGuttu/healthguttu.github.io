import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Breadcrumbs, PageHero } from "@/components/PageHero";
import { getSiteData, siteUrl } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";

type P = { params: Promise<{ lang: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params; if (!isLang(lang)) return {};
  const { settings } = await getSiteData();
  return meta({ base: siteUrl(settings), lang, title: tr(lang)("contact.title"), description: tr(lang)("contact.note"), paths: { en: "/en/contact", kn: "/kn/contact" } });
}
export default async function Contact({ params }: P) {
  const { lang } = await params; if (!isLang(lang)) notFound();
  const t = tr(lang); const { settings } = await getSiteData();
  return (<>
    <PageHero title={t("contact.title")} sub={t("contact.note")} hostImage="/hosts/pinni-34.webp"><Breadcrumbs lang={lang} base={siteUrl(settings)} items={[{ name: t("contact.title") }]} /></PageHero>
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6"><ContactForm lang={lang} endpoint={settings.contactFormEndpoint || ""} email={settings.contactEmail || ""} social={settings.social} /></div>
  </>);
}
