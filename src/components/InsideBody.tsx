"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ORGANS } from "@/lib/organs";
import { bi, tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { OrganArt } from "./OrganArt";

export function InsideBody({ lang, counts }: { lang: Lang; counts: Record<string, number> }) {
  const t = tr(lang);
  const [id, setId] = useState<(typeof ORGANS)[number]["id"]>("heart");
  const o = ORGANS.find((x) => x.id === id)!;
  return (
    <section id="inside" aria-labelledby="inside-title" className="relative overflow-hidden bg-paper-2 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-display text-xl font-bold text-teal">{t("body.kicker")}</p>
          <h2 id="inside-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("body.title")}</h2>
          <p className="mt-3 text-lg text-ink/80">{t("body.sub")}</p>
        </div>
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Anatomy artwork + hotspots */}
          <div className="relative mx-auto w-full max-w-[400px]">
            <div aria-hidden className="absolute inset-x-[6%] top-[8%] bottom-0 rounded-[2.5rem] border-[3px] border-ink bg-mint" />
            <div className="relative mx-auto aspect-[571/1100] w-[78%]">
              <Image src="/hosts/male-anatomy.webp" alt="Health Guttu host showing a see-through view of his chest and belly" fill sizes="320px" className="object-contain" />
              {ORGANS.map((g) => (
                <button key={g.id} type="button" onClick={() => setId(g.id)} aria-pressed={id === g.id} aria-label={bi(g.name, lang)}
                  className="group absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${g.pos.x}%`, top: `${g.pos.y}%` }}>
                  <span aria-hidden className={`absolute inset-0 rounded-full bg-turq ${id === g.id ? "animate-[pulse-ring_1.6s_ease-out_infinite]" : ""}`} />
                  <span className={`relative grid h-9 w-9 place-items-center rounded-full border-[3px] border-ink font-display text-sm font-extrabold transition ${id === g.id ? "scale-110 bg-turq text-navy" : "bg-white/90 text-ink group-hover:bg-sun"}`}>
                    {ORGANS.indexOf(g) + 1}
                  </span>
                </button>
              ))}
            </div>
            <p className="relative mt-3 text-center font-display text-lg font-bold text-teal">{t("body.tap")} ↑</p>
          </div>

          <div>
            <div role="tablist" aria-label={t("body.title")} className="flex flex-wrap gap-2">
              {ORGANS.map((g, n) => (
                <button key={g.id} role="tab" aria-selected={id === g.id} onClick={() => setId(g.id)} className={`rounded-full border-[3px] border-ink px-4 py-1.5 font-display text-lg font-bold transition ${id === g.id ? "bg-ink text-white" : "bg-white hover:bg-mint"}`}>
                  <span className="opacity-60">{n + 1}</span> {bi(g.name, lang)}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={o.id} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} aria-live="polite"
                className="mt-5 grid gap-6 rounded-[1.75rem] border-[3px] border-ink bg-white p-5 shadow-[8px_8px_0_var(--color-ink)] md:grid-cols-[0.8fr_1.2fr] md:p-7">
                <div className="grid h-[240px] place-items-center rounded-2xl border-[3px] border-ink bg-mint p-4 md:h-auto md:min-h-[300px]"><OrganArt id={o.id} /></div>
                <div>
                  <h3 className="text-[clamp(1.8rem,3.5vw,2.6rem)]">{bi(o.name, lang)}</h3>
                  <dl className="mt-3 grid gap-4">
                    <div><dt className="font-display text-lg font-bold text-teal">{t("body.what")}</dt><dd>{bi(o.what, lang)}</dd></div>
                    <div className="rounded-xl bg-sun/25 px-4 py-3"><dt className="font-display text-lg font-bold">💡 {t("body.fact")}</dt><dd>{bi(o.fact, lang)}</dd></div>
                    <div><dt className="font-display text-lg font-bold text-forest">{t("body.care")}</dt><dd>{bi(o.care, lang)}</dd></div>
                    <div className="rounded-xl border-2 border-coral/50 bg-coral/10 px-4 py-3"><dt className="flex items-center gap-2 font-display text-lg font-bold text-coral"><Icon name="warn" className="h-5 w-5" />{t("body.warn")}</dt><dd>{bi(o.warn, lang)}</dd></div>
                  </dl>
                  <Link href={`/${lang}/topics/${o.category}`} className="btn btn-dark mt-5">{t("body.read")} ({counts[o.category] ?? 0}) <Icon name="arrow" className="h-5 w-5" /></Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
