"use client";
import { useMemo, useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang, Video } from "@/lib/types";
import { Icon } from "./Icon";
import { VideoCard, VideoModal } from "./VideoPlayer";

export function VideoLibrary({ lang, videos, topics, articleTitles }: { lang: Lang; videos: Video[]; topics: { slug: string; name: string }[]; articleTitles: Record<string, { title: string; href: string }> }) {
  const t = tr(lang);
  const [q, setQ] = useState(""); const [type, setType] = useState("all"); const [vl, setVl] = useState("all"); const [topic, setTopic] = useState("all");
  const [playing, setPlaying] = useState<Video | null>(null);
  const list = useMemo(() => videos.filter((v) =>
    (type === "all" || v.type === type) && (vl === "all" || v.language === vl) && (topic === "all" || v.category === topic) &&
    (!q.trim() || `${v.title} ${v.description}`.toLowerCase().includes(q.trim().toLowerCase()))), [videos, q, type, vl, topic]);
  const sel = "rounded-xl border-[3px] border-ink bg-white px-3 py-2 font-semibold";
  const featured = videos.filter((v) => v.featured).slice(0, 4);
  return (
    <>
      {featured.length > 0 && q === "" && type === "all" && vl === "all" && topic === "all" && (
        <section aria-labelledby="fv" className="mb-12"><h2 id="fv" className="mb-5 text-3xl">{t("stories.featured")}</h2>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{featured.map((v) => <li key={v.id}><VideoCard v={v} lang={lang} onPlay={setPlaying} /></li>)}</ul></section>
      )}
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-8 grid gap-3 rounded-2xl border-[3px] border-ink bg-white p-4 shadow-[5px_5px_0_var(--color-ink)] md:grid-cols-[2fr_1fr_1fr_1fr]">
        <label className="relative block"><span className="sr-only">{t("videos.search")}</span><Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/60" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t("videos.search")} className={`${sel} w-full pl-10`} /></label>
        <label><span className="sr-only">{t("videos.filter.type")}</span><select className={`${sel} w-full`} value={type} onChange={(e) => setType(e.target.value)}><option value="all">{t("videos.filter.type")}: {t("videos.filter.all")}</option><option value="short">{t("videos.shorts")}</option><option value="long">{t("videos.long")}</option></select></label>
        <label><span className="sr-only">{t("videos.filter.lang")}</span><select className={`${sel} w-full`} value={vl} onChange={(e) => setVl(e.target.value)}><option value="all">{t("videos.filter.lang")}: {t("videos.filter.all")}</option><option value="kn">{t("videos.kn")}</option><option value="en">{t("videos.en")}</option></select></label>
        <label><span className="sr-only">{t("videos.filter.topic")}</span><select className={`${sel} w-full`} value={topic} onChange={(e) => setTopic(e.target.value)}><option value="all">{t("videos.filter.topic")}: {t("videos.filter.all")}</option>{topics.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}</select></label>
      </form>
      <p className="sr-only" aria-live="polite">{list.length} results</p>
      {list.length ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((v) => (
            <li key={v.id}><VideoCard v={v} lang={lang} onPlay={setPlaying} />
              {v.relatedArticleSlugs.map((s) => articleTitles[s]).filter(Boolean).slice(0, 1).map((r) => <a key={r.href} href={r.href} className="mt-2 block text-sm font-bold text-teal underline underline-offset-4">📖 {r.title}</a>)}
            </li>
          ))}
        </ul>
      ) : <p className="rounded-2xl border-[3px] border-dashed border-ink/40 bg-white p-8 text-lg">{videos.length ? t("videos.noresults") : t("videos.empty")}</p>}
      <p className="mt-8 text-sm text-ink/60">{t("videos.privacy")}</p>
      <VideoModal v={playing} lang={lang} onClose={() => setPlaying(null)} />
    </>
  );
}
