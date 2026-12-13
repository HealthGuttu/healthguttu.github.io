"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang, Video } from "@/lib/types";
import { Icon, SocialIcon } from "./Icon";
import { VideoCard, VideoModal } from "./VideoPlayer";

type Tab = "all" | "short" | "long" | "kn" | "en";

export function VideoShowcase({ lang, videos, youtube }: { lang: Lang; videos: Video[]; youtube: string }) {
  const t = tr(lang);
  const [tab, setTab] = useState<Tab>("all");
  const [playing, setPlaying] = useState<Video | null>(null);
  const tabs: [Tab, string][] = [["all", t("videos.filter.all")], ["short", t("videos.shorts")], ["long", t("videos.long")], ["kn", t("videos.kn")], ["en", t("videos.en")]];
  const list = videos.filter((v) => tab === "all" || (tab === "short" && v.type === "short") || (tab === "long" && v.type === "long") || (tab === "kn" && (v.language === "kn" || v.language === "unset")) || (tab === "en" && (v.language === "en" || v.language === "unset"))).slice(0, 8);
  return (
    <section id="videos" aria-labelledby="videos-title" className="relative overflow-hidden bg-deep py-16 text-white md:py-24">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border-[3px] border-turq/30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-display text-xl font-bold text-turq">{t("videos.kicker")}</p>
            <h2 id="videos-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("videos.title")}</h2>
            <p className="mt-3 text-lg text-white/75">{t("videos.sub")}</p>
          </div>
          <a href={youtube || "https://youtube.com/@healthguttu"} target="_blank" rel="noopener noreferrer" className="btn btn-primary !bg-coral !text-white"><SocialIcon name="youtube" className="h-6 w-6" /> {t("videos.subscribe")}</a>
        </div>

        {videos.length > 0 ? (
          <>
            <div role="tablist" aria-label={t("nav.videos")} className="mt-8 flex flex-wrap gap-2">
              {tabs.map(([k, label]) => (
                <button key={k} role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className={`rounded-full border-[3px] px-4 py-1.5 font-display text-lg font-bold transition ${tab === k ? "border-turq bg-turq text-navy" : "border-white/30 hover:border-white"}`}>{label}</button>
              ))}
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {list.map((v) => <li key={v.id}><VideoCard v={v} lang={lang} onPlay={setPlaying} /></li>)}
              {list.length === 0 && <li className="col-span-full text-white/70">{t("videos.noresults")}</li>}
            </ul>
            <Link href={`/${lang}/videos`} className="btn btn-ghost mt-10">{t("videos.all")} <Icon name="arrow" className="h-5 w-5" /></Link>
          </>
        ) : (
          /* No fabricated videos: until real ones are added, this is an honest channel card. */
          <div className="mt-10 grid items-center gap-8 overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-paper p-4 text-ink shadow-[8px_8px_0_var(--color-turq)] md:grid-cols-[1.3fr_1fr] md:p-6">
            <Image src="/brand/channel-banner.jpg" alt="Health Guttu YouTube channel banner" width={900} height={503} className="w-full rounded-2xl border-[3px] border-ink" />
            <div>
              <p className="text-lg">{t("videos.empty")}</p>
              <a href={youtube || "https://youtube.com/@healthguttu"} target="_blank" rel="noopener noreferrer" className="btn btn-dark mt-5"><SocialIcon name="youtube" className="h-6 w-6" /> {t("videos.visit")}</a>
            </div>
          </div>
        )}
      </div>
      <VideoModal v={playing} lang={lang} onClose={() => setPlaying(null)} />
    </section>
  );
}
