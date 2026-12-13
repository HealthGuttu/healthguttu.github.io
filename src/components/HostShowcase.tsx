"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";

export interface HostVM {
  id: string; name: string; role: string; intro: string; bubble: string; image: string; imageAlt: string; face: string; accent: string; placeholder: boolean;
  topics: { slug: string; name: string }[];
}

const ACCENT: Record<string, string> = { teal: "#0e7c86", turq: "#2ec4b6", leaf: "#6fb83a", forest: "#1b5e3f", sun: "#f6c445" };

/** KOMA-style character selector, re-imagined for our own 2D cast: giant outlined name, a stage that swaps with a spring, drag/swipe on touch. */
export function HostShowcase({ lang, hosts }: { lang: Lang; hosts: HostVM[] }) {
  const t = tr(lang);
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const go = useCallback((n: number) => { setDir(n > i ? 1 : -1); setI((n + hosts.length) % hosts.length); }, [i, hosts.length]);
  const h = hosts[i];
  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(i + 1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(i - 1);
  };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(i + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(i - 1); }
  };
  const accent = ACCENT[h.accent] ?? ACCENT.teal;

  return (
    <section id="hosts" aria-labelledby="hosts-title" className="relative overflow-hidden bg-navy py-16 text-white md:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.07]" style={{ backgroundImage: "radial-gradient(#fff 1.5px, transparent 1.5px)", backgroundSize: "26px 26px" }} />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-display text-xl font-bold text-turq">{t("hosts.kicker")}</p>
          <h2 id="hosts-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("hosts.title")}</h2>
          <p className="mt-3 text-lg text-white/75">{t("hosts.sub")}</p>
        </div>

        <div className="relative mt-10 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]" onKeyDown={onKey}>
          {/* Stage */}
          <motion.div drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.25} onDragEnd={onDragEnd} style={{ touchAction: "pan-y" }}
            className="relative mx-auto h-[min(74vw,560px)] w-full max-w-[640px] cursor-grab active:cursor-grabbing">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div key={h.id + "-bg"} aria-hidden initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 grid place-items-center">
                <span className="select-none whitespace-nowrap font-display text-[clamp(5rem,17vw,12rem)] font-extrabold leading-none" style={{ color: "transparent", WebkitTextStroke: `2px ${accent}`, opacity: 0.5 }}>
                  {h.name}
                </span>
              </motion.div>
            </AnimatePresence>
            <div aria-hidden className="absolute bottom-[3%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full border-[3px] border-white/20" style={{ background: `radial-gradient(circle at 50% 40%, ${accent}55, transparent 68%)` }} />
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div key={h.id} custom={dir} initial={{ opacity: 0, x: dir * 120, scale: 0.94 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: dir * -120, scale: 0.94 }} transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className="absolute inset-x-0 bottom-0 top-[2%] flex items-end justify-center">
                {h.placeholder || !h.image ? (
                  <div className="grid h-[82%] w-[min(60%,260px)] place-items-center rounded-[2rem] border-[3px] border-dashed border-white/50 bg-white/5 p-5 text-center">
                    <div>
                      <div className="mx-auto mb-3 grid h-20 w-20 place-items-center rounded-full border-[3px] border-dashed border-white/50 font-display text-4xl text-white/70">?</div>
                      <p className="font-display text-lg font-bold text-sun">{t("hosts.placeholder")}</p>
                    </div>
                  </div>
                ) : (
                  <div className="relative h-full">
                    <span className="absolute -top-1 left-1/2 z-10 -translate-x-1/2 -rotate-2 whitespace-nowrap rounded-2xl border-[3px] border-ink bg-white px-4 py-1.5 font-display text-lg font-bold text-ink shadow-[3px_3px_0_var(--color-ink)]">{h.bubble}</span>
                    <Image src={h.image} alt={h.imageAlt} width={560} height={1100} sizes="(max-width: 1024px) 70vw, 36vw" className="idle h-full w-auto max-w-none object-contain" draggable={false} />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous host" className="absolute left-0 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white/70 bg-navy/70 hover:bg-turq hover:text-navy"><Icon name="arrow" className="h-6 w-6 rotate-180" /></button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next host" className="absolute right-0 top-1/2 z-20 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border-[3px] border-white/70 bg-navy/70 hover:bg-turq hover:text-navy"><Icon name="arrow" className="h-6 w-6" /></button>
          </motion.div>

          {/* Details */}
          <div>
            <AnimatePresence mode="wait">
              <motion.div key={h.id + "-d"} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.4 }} aria-live="polite"
                className="rounded-[1.75rem] border-[3px] border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_var(--color-turq)] sm:p-8">
                <p className="inline-block rounded-full px-3 py-1 font-display text-base font-bold" style={{ background: accent, color: h.accent === "forest" || h.accent === "teal" ? "#fff" : "#0b2a3c" }}>{h.role}</p>
                <h3 className="mt-3 text-[clamp(2rem,4vw,3rem)]">{h.name}</h3>
                <p className="mt-3 text-lg">{h.placeholder ? t("hosts.placeholder.note") : h.intro}</p>
                {h.topics.length > 0 && (
                  <>
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={t("hosts.explore")}>
                      {h.topics.map((tp) => (
                        <li key={tp.slug}><Link href={`/${lang}/topics/${tp.slug}`} className="inline-block rounded-full border-2 border-ink bg-white px-3.5 py-1.5 text-sm font-bold transition hover:-translate-y-0.5 hover:bg-mint">{tp.name}</Link></li>
                      ))}
                    </ul>
                    <Link href={`/${lang}/topics/${h.topics[0].slug}`} className="btn btn-dark mt-6">{t("hosts.explore")} <Icon name="arrow" className="h-5 w-5" /></Link>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Selector */}
        <div role="tablist" aria-label={t("hosts.pick")} className="mt-10 flex flex-wrap justify-center gap-3 sm:gap-5">
          {hosts.map((x, n) => (
            <button key={x.id} role="tab" aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => go(n)} onKeyDown={onKey}
              className={`group flex items-center gap-3 rounded-full border-[3px] py-1.5 pl-1.5 pr-4 text-left transition ${n === i ? "border-turq bg-turq text-navy" : "border-white/30 bg-white/5 hover:border-white"}`}>
              <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border-[3px] border-ink bg-mint">
                {x.face ? <Image src={x.face} alt="" width={96} height={96} className="h-full w-full object-cover object-top" /> : <span className="font-display text-xl text-ink/60">?</span>}
              </span>
              <span className="font-display text-lg font-bold">{x.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
