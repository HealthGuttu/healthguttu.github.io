"use client";
import { useState } from "react";

export function ShareButtons({ url, title, label, copy, copied }: { url: string; title: string; label: string; copy: string; copied: string }) {
  const [ok, setOk] = useState(false);
  const enc = encodeURIComponent;
  const item = "block rounded-xl border-[3px] border-ink bg-white px-4 py-2 text-center font-display text-lg font-bold transition hover:-translate-y-0.5 hover:bg-mint";
  return (
    <div className="rounded-2xl border-[3px] border-ink bg-white p-5 shadow-[5px_5px_0_var(--color-ink)]">
      <h2 className="font-display text-xl">{label}</h2>
      <div className="mt-3 grid gap-2">
        <a className={item} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${enc(`${title} ${url}`)}`}>WhatsApp</a>
        <a className={item} target="_blank" rel="noopener noreferrer" href={`https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`}>Facebook</a>
        <a className={item} target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}>X / Twitter</a>
        <button type="button" className={item} onClick={async () => { try { await navigator.clipboard.writeText(url); setOk(true); setTimeout(() => setOk(false), 2000); } catch {} }}>{ok ? `✓ ${copied}` : copy}</button>
      </div>
      <p className="sr-only" aria-live="polite">{ok ? copied : ""}</p>
    </div>
  );
}
