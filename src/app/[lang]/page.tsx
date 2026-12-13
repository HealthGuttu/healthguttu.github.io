import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleCard } from "@/components/ArticleCard";
import { Hero } from "@/components/Hero";
import { HostShowcase, type HostVM } from "@/components/HostShowcase";
import { Icon } from "@/components/Icon";
import { InsideBody } from "@/components/InsideBody";
import { MythCards } from "@/components/MythCards";
import { Reveal, Wave } from "@/components/Reveal";
import { TopicCards } from "@/components/TopicCards";
import { VideoShowcase } from "@/components/VideoShowcase";
import { WhySection } from "@/components/WhySection";
import { getArticles, getSiteData, getVideos, siteUrl } from "@/lib/content";
import { bi, tr } from "@/lib/i18n";
import { meta } from "@/lib/seo";
import { isLang } from "@/lib/types";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { settings } = await getSiteData();
  return meta({ base: siteUrl(settings), lang, title: lang === "kn" ? "ಹೆಲ್ತ್ ಗುಟ್ಟು — ಸರಳ, ವೈಜ್ಞಾನಿಕ ಆರೋಗ್ಯ ಶಿಕ್ಷಣ" : "Health Guttu — Health Secrets Explained Simply and Scientifically", description: settings.seo.defaultDescription[lang], paths: { en: "/en", kn: "/kn" } });
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = tr(lang);
  const [{ settings, categories, hosts }, articles, videos] = await Promise.all([getSiteData(), getArticles(lang), getVideos()]);
  const otherArticles = lang === "kn" ? await getArticles("en") : [];

  const counts: Record<string, number> = {};
  articles.forEach((a) => (counts[a.category] = (counts[a.category] ?? 0) + 1));
  const hostById = new Map(hosts.map((h) => [h.id, h]));
  const catById = new Map(categories.map((c) => [c.slug, c]));

  // Hero cast: only real artwork (placeholders never appear in the hero)
  const pick = (id: string) => hostById.get(id);
  const cast = [
    { id: "mother", h: pick("amma"), src: "/hosts/mother-34.webp", left: "0%", ht: "86%", depth: 0.6, delay: 0.1, idle: "idle-2" },
    { id: "pinni", h: pick("pinni"), src: "/hosts/pinni-front.webp", left: "56%", ht: "84%", depth: 0.5, delay: 0.25, idle: "idle-3" },
    { id: "host", h: pick("host"), src: "/hosts/male-front.webp", left: "23%", ht: "100%", depth: 1, delay: 0, idle: "" },
    { id: "girl", h: pick("putti"), src: "/hosts/girl-front.webp", left: "74%", ht: "66%", depth: 1.3, delay: 0.4, idle: "idle-2" },
  ].filter((c) => c.h && !c.h.placeholder).map((c) => ({ id: c.id, src: c.src, alt: c.h!.imageAlt, left: c.left, h: c.ht, depth: c.depth, delay: c.delay, idle: c.idle, bubble: bi(c.h!.bubble, lang) }));

  const hostVMs: HostVM[] = hosts.map((h) => ({
    id: h.id, name: bi(h.name, lang), role: bi(h.role, lang), intro: bi(h.intro, lang), bubble: bi(h.bubble, lang), image: h.image, imageAlt: h.imageAlt, face: h.face, accent: h.accent, placeholder: h.placeholder || !h.image,
    topics: h.topics.map((s) => catById.get(s)).filter((c) => !!c).map((c) => ({ slug: c!.slug, name: bi(c!.name, lang) })),
  }));

  const featuredSlugs = settings.featuredArticleSlugs;
  const featured = (featuredSlugs.length ? featuredSlugs.map((s) => articles.find((a) => a.slug === s)).filter(Boolean) as typeof articles : articles.filter((a) => a.featured)).slice(0, 4);
  const lead = featured[0];
  const rest = featured.slice(1, 4);
  const popular = articles.filter((a) => a.popular && !featured.includes(a)).slice(0, 3);
  const feat = settings.featuredVideoIds.length ? [...videos].sort((a, b) => Number(settings.featuredVideoIds.includes(b.id)) - Number(settings.featuredVideoIds.includes(a.id))) : [...videos].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <>
      <Hero lang={lang} cast={cast} />
      <Wave from="#0b2a3c" to="#071e2c" />
      <HostShowcase lang={lang} hosts={hostVMs} />
      <Wave from="#071e2c" to="#fbf7ea" />

      <section id="topics" aria-labelledby="topics-title" className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-2xl">
            <p className="font-display text-xl font-bold text-teal">{t("topics.kicker")}</p>
            <h2 id="topics-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("topics.title")}</h2>
            <p className="mt-3 text-lg text-ink/80">{t("topics.sub")}</p>
          </Reveal>
          <div className="mt-10"><TopicCards lang={lang} categories={categories} hosts={hosts} counts={counts} /></div>
        </div>
      </section>

      <section id="stories" aria-labelledby="stories-title" className="bg-paper-2 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Reveal className="max-w-2xl">
              <p className="font-display text-xl font-bold text-teal">{t("stories.kicker")}</p>
              <h2 id="stories-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("stories.title")}</h2>
              <p className="mt-3 text-lg text-ink/80">{t("stories.sub")}</p>
            </Reveal>
            <Link href={`/${lang}/articles`} className="btn btn-ghost">{t("stories.all")} <Icon name="arrow" className="h-5 w-5" /></Link>
          </div>
          {lead ? (
            <div className="mt-10 grid gap-6">
              <Reveal><ArticleCard a={lead} lang={lang} category={catById.get(lead.category)} host={hostById.get(lead.host)} big priority /></Reveal>
              {rest.length > 0 && <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">{rest.map((a, i) => <Reveal key={a.id} delay={i * 0.08}><ArticleCard a={a} lang={lang} category={catById.get(a.category)} host={hostById.get(a.host)} /></Reveal>)}</div>}
              {popular.length > 0 && (
                <div className="mt-4">
                  <h3 className="mb-4 text-2xl">{t("stories.popular")}</h3>
                  <div className="grid gap-6 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">{popular.map((a) => <ArticleCard key={a.id} a={a} lang={lang} category={catById.get(a.category)} host={hostById.get(a.host)} />)}</div>
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10 rounded-[1.5rem] border-[3px] border-dashed border-ink/40 bg-white p-8 text-lg">
              <p className="font-display text-2xl font-bold">{t("stories.empty")}</p>
              {otherArticles.length > 0 && <p className="mt-2">{t("stories.empty.other")} <Link className="font-bold text-teal underline" href="/en/articles">English →</Link></p>}
            </div>
          )}
        </div>
      </section>

      <VideoShowcase lang={lang} videos={feat} youtube={settings.social.youtube} />
      <Wave from="#0a3a4a" to="#f3edda" />
      <InsideBody lang={lang} counts={counts} />
      <Wave from="#f3edda" to="#0a3a4a" />
      <MythCards lang={lang} available={articles.map((a) => a.slug)} />
      <Wave from="#0a3a4a" to="#fbf7ea" />
      <WhySection lang={lang} />
    </>
  );
}
