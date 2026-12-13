"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MYTHS } from "@/lib/myths";
import { bi, tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function MythCards({ lang, available }: { lang: Lang; available: string[] }) {
  const t = tr(lang);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <section id="myths" aria-labelledby="myths-title" className="relative overflow-hidden bg-deep py-16 text-white md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="font-display text-xl font-bold text-sun">{t("myths.kicker")}</p>
        <h2 id="myths-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("myths.title")}</h2>
        <p className="mt-3 max-w-2xl text-lg text-white/75">{t("myths.sub")}</p>
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {MYTHS.map((m, i) => {
            const flipped = !!open[m.id];
            const isMyth = m.verdict === "myth";
            const link = m.articleSlug && available.includes(m.articleSlug) ? `/${lang}/articles/${m.articleSlug}` : null;
            return (
              <Reveal as="li" key={m.id} delay={(i % 2) * 0.1}>
                <div className="[perspective:1400px]">
                  <div className="relative transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none" style={{ transform: flipped ? "rotateY(180deg)" : "none", minHeight: 360 }}>
                    {/* Front: the question */}
                    <div aria-hidden={flipped} className="absolute inset-0 flex flex-col rounded-[1.75rem] border-[3px] border-ink bg-paper p-6 text-ink shadow-[8px_8px_0_var(--color-sun)] [backface-visibility:hidden]">
                      <span className="w-fit rounded-full border-2 border-ink bg-sun px-3 py-0.5 font-display text-base font-bold">#{i + 1}</span>
                      <div className="mt-3 flex flex-1 items-center gap-4">
                        <h3 className="flex-1 text-[clamp(1.5rem,2.6vw,2.1rem)] leading-tight">{bi(m.q, lang)}</h3>
                        <Image src={m.face} alt="" width={120} height={140} className="idle h-28 w-auto shrink-0 object-contain sm:h-36" aria-hidden />
                      </div>
                      <button type="button" tabIndex={flipped ? -1 : 0} onClick={() => setOpen((s) => ({ ...s, [m.id]: true }))} className="btn btn-dark w-fit"><Icon name="flip" className="h-5 w-5" /> {t("myths.flip")}</button>
                    </div>
                    {/* Back: the evidence */}
                    <div aria-hidden={!flipped} className="absolute inset-0 flex flex-col overflow-auto rounded-[1.75rem] border-[3px] border-ink bg-white p-6 text-ink shadow-[8px_8px_0_var(--color-turq)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <span className={`flex w-fit items-center gap-1.5 rounded-full border-2 border-ink px-3 py-0.5 font-display text-base font-bold ${isMyth ? "bg-coral text-white" : "bg-sun text-ink"}`}>
                        <Icon name={isMyth ? "x" : "warn"} className="h-4 w-4" /> {isMyth ? t("myths.myth") : t("myths.partly")}
                      </span>
                      <p className="mt-3 flex-1 text-[1.02rem] leading-relaxed">{bi(m.a, lang)}</p>
                      <div className="mt-3 text-sm text-ink/70"><span className="font-bold">{t("myths.sources")}:</span>
                        <ul className="mt-1 grid gap-0.5">{m.sources.map((s) => <li key={s.label}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline decoration-turq underline-offset-2 hover:text-teal">{s.label}</a> : s.label}</li>)}</ul>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <button type="button" tabIndex={flipped ? 0 : -1} onClick={() => setOpen((s) => ({ ...s, [m.id]: false }))} className="btn btn-ghost !px-4 !py-1.5 !text-base"><Icon name="flip" className="h-4 w-4" /> {t("myths.back")}</button>
                        {link && <Link href={link} tabIndex={flipped ? 0 : -1} className="btn btn-primary !px-4 !py-1.5 !text-base">{t("body.read")} <Icon name="arrow" className="h-4 w-4" /></Link>}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
