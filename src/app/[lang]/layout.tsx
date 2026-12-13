import "../globals.css";
import "@fontsource/baloo-tamma-2/latin-700.css";
import "@fontsource/baloo-tamma-2/latin-800.css";
import "@fontsource/baloo-tamma-2/kannada-700.css";
import "@fontsource/baloo-tamma-2/kannada-800.css";
import "@fontsource/noto-sans-kannada/kannada-400.css";
import "@fontsource/noto-sans-kannada/kannada-600.css";
import "@fontsource/noto-sans-kannada/kannada-700.css";
import "@fontsource/plus-jakarta-sans/latin-400.css";
import "@fontsource/plus-jakarta-sans/latin-600.css";
import "@fontsource/plus-jakarta-sans/latin-700.css";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@/components/Analytics";
import { AltPathsProvider } from "@/components/AltPaths";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { getSiteData, siteUrl } from "@/lib/content";
import { tr } from "@/lib/i18n";
import { isLang, type Lang } from "@/lib/types";

export const viewport: Viewport = { themeColor: "#0b2a3c", width: "device-width", initialScale: 1 };

export async function generateStaticParams() { return [{ lang: "en" }, { lang: "kn" }]; }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { settings } = await getSiteData();
  const base = siteUrl(settings);
  return {
    metadataBase: new URL(base),
    title: { default: lang === "kn" ? "ಹೆಲ್ತ್ ಗುಟ್ಟು · Health Guttu" : "Health Guttu — Health Secrets Explained Simply and Scientifically", template: settings.seo.titleTemplate[lang] },
    description: settings.seo.defaultDescription[lang],
    verification: settings.searchConsoleToken ? { google: settings.searchConsoleToken } : undefined,
    icons: { icon: `${base}/icon.png`, apple: `${base}/apple-icon.png` },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang = raw as Lang;
  const { settings } = await getSiteData();
  const t = tr(lang);
  const base = siteUrl(settings);
  const sameAs = Object.values(settings.social).filter(Boolean);
  return (
    <html lang={lang}>
      <body>
        <JsonLd data={[
          { "@context": "https://schema.org", "@type": "Organization", name: "Health Guttu", url: base, logo: `${base}/icon.png`, sameAs, slogan: "ಆರೋಗ್ಯದ ಗುಟ್ಟುಗಳು… ಸರಳವಾಗಿ, ವೈಜ್ಞಾನಿಕವಾಗಿ!" },
          { "@context": "https://schema.org", "@type": "WebSite", name: "Health Guttu", url: `${base}/${lang}`, inLanguage: lang === "kn" ? "kn-IN" : "en" },
        ]} />
        <MotionConfig reducedMotion="user">
          <AltPathsProvider>
            <a href="#main" className="skip-link">{t("skip")}</a>
            <Header lang={lang} />
            <main id="main">{children}</main>
            <Footer lang={lang} settings={settings} />
          </AltPathsProvider>
        </MotionConfig>
        <Analytics id={settings.ga4Id} />
      </body>
    </html>
  );
}
