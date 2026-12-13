"use client";
import { useEffect, useRef, useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang, Video } from "@/lib/types";
import { Icon } from "./Icon";

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export function VideoCard({ v, lang, onPlay, compact = false }: { v: Video; lang: Lang; onPlay: (v: Video) => void; compact?: boolean }) {
  const t = tr(lang);
  return (
    <button type="button" onClick={() => onPlay(v)} aria-label={`${t("videos.play")}: ${v.title}`} className="group relative block w-full overflow-hidden rounded-[1.25rem] border-[3px] border-ink bg-ink text-left shadow-[5px_5px_0_var(--color-ink)] transition hover:-translate-y-1">
      <div className={`relative w-full overflow-hidden ${v.type === "short" && !compact ? "aspect-[9/12]" : "aspect-video"}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={thumb(v.id)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute inset-0 grid place-items-center bg-ink/20 transition group-hover:bg-ink/5">
          <span className="grid h-14 w-14 place-items-center rounded-full border-[3px] border-ink bg-turq text-navy shadow-[3px_3px_0_var(--color-ink)] transition group-hover:scale-110"><Icon name="play" className="ml-0.5 h-6 w-6" /></span>
        </span>
        <span className="absolute left-2 top-2 rounded-full border-2 border-ink bg-white px-2.5 py-0.5 text-xs font-bold text-ink">{v.type === "short" ? t("videos.shorts") : t("videos.long")}</span>
      </div>
      <div className="bg-white p-3.5 text-ink"><h3 className="line-clamp-2 text-lg leading-snug">{v.title}</h3></div>
    </button>
  );
}

/** Privacy-enhanced embed — nothing from YouTube loads until the visitor presses play. */
export function VideoModal({ v, lang, onClose }: { v: Video | null; lang: Lang; onClose: () => void }) {
  const t = tr(lang);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!v) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; prev?.focus(); };
  }, [v, onClose]);
  if (!v) return null;
  return (
    <div role="dialog" aria-modal="true" aria-label={v.title} className="fixed inset-0 z-[100] grid place-items-center bg-navy/85 p-4 backdrop-blur-sm" onClick={onClose}>
      <div ref={ref} tabIndex={-1} onClick={(e) => e.stopPropagation()} className={`relative w-full overflow-hidden rounded-[1.5rem] border-[3px] border-ink bg-black shadow-[8px_8px_0_var(--color-turq)] ${v.type === "short" ? "max-w-[min(92vw,380px)]" : "max-w-4xl"}`}>
        <div className={v.type === "short" ? "aspect-[9/16] max-h-[82vh]" : "aspect-video"}>
          <iframe title={v.title} className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`} allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink bg-white text-ink"><Icon name="x" className="h-5 w-5" /></button>
      </div>
    </div>
  );
}
