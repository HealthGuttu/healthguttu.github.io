"use client";
import { useState } from "react";
import type { Lang, Video } from "@/lib/types";
import { VideoCard, VideoModal } from "./VideoPlayer";

export function VideoGrid({ lang, videos }: { lang: Lang; videos: Video[] }) {
  const [p, setP] = useState<Video | null>(null);
  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{videos.map((v) => <li key={v.id}><VideoCard v={v} lang={lang} onPlay={setP} /></li>)}</ul>
      <VideoModal v={p} lang={lang} onClose={() => setP(null)} />
    </>
  );
}
