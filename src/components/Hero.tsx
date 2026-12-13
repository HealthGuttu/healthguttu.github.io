"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";

type Cast = { id: string; src: string; alt: string; left: string; h: string; depth: number; bubble: string; delay: number; idle: string };

export function Hero({ lang, cast }: { lang: Lang; cast: Cast[] }) {
  const t = tr(lang);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const mx = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const [active, setActive] = useState<string | null>(null);
  const portalY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const doodleY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0.15]);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
  };

  return (
    <section ref={ref} onPointerMove={onMove} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-paper">
      {/* Layered 2D scene */}
      <motion.div aria-hidden style={{ y: doodleY }} className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full opacity-40 lg:w-[62%] lg:opacity-100">
        <Doodles />
      </motion.div>

      <div className="mx-auto grid max-w-7xl items-center gap-2 px-4 pb-6 pt-8 sm:px-6 lg:min-h-[calc(100svh-4.2rem)] lg:grid-cols-[0.95fr_1.25fr] lg:gap-6 lg:pb-10 lg:pt-4">
        <motion.div style={{ y: textY, opacity: fade }} className="relative z-20">
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-4 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-display text-lg font-bold shadow-[3px_3px_0_var(--color-ink)]">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-leaf" /> {t("slogan")}
          </motion.p>
          <motion.h1 id="hero-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[clamp(2.1rem,4.3vw,3.9rem)] text-ink">
            {t("hero.h1")}
          </motion.h1>
          <motion.p lang={lang === "kn" ? "en" : "kn"} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-4 font-display text-[clamp(1.2rem,2.2vw,1.7rem)] font-bold text-teal">
            {t("hero.h1.alt")}
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="mt-5 max-w-xl text-lg text-ink/80">{t("hero.sub")}</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.7 }} className="mt-8 flex flex-wrap gap-4">
            <Link href={`/${lang}/topics`} className="btn btn-primary">{t("hero.cta1")} <Icon name="arrow" className="h-5 w-5" /></Link>
            <Link href={`/${lang}/videos`} className="btn btn-ghost"><Icon name="play" className="h-5 w-5 text-coral" /> {t("hero.cta2")}</Link>
          </motion.div>
        </motion.div>

        {/* Cast stage */}
        <div className="relative z-10 mx-auto mt-4 w-full max-w-[760px] lg:mt-0">
          <motion.div style={{ y: portalY }} aria-hidden className="absolute bottom-[2%] left-1/2 aspect-square w-[88%] -translate-x-1/2 rounded-full border-[3px] border-ink bg-mint">
            <div className="absolute inset-[7%] rounded-full border-[3px] border-dashed border-teal/50" />
            <div className="absolute inset-[18%] rounded-full bg-white/60" />
          </motion.div>
          <Image src="/brand/mascot.webp" alt={t("mascot.alt")} width={140} height={115} priority className="floaty absolute -top-1 right-[2%] z-20 h-[clamp(64px,11vw,128px)] w-auto drop-shadow-[0_6px_0_rgba(11,42,60,.15)]" />
          <div className="relative mx-auto h-[clamp(300px,50vw,560px)] w-full">
            <div aria-hidden className="absolute bottom-0 left-[4%] right-[4%] h-[6%] rounded-[50%] bg-ink/15 blur-[2px]" />
            {cast.map((c) => (
              <HeroCharacter key={c.id} c={c} smx={smx} on={active === c.id} setOn={(v) => setActive(v ? c.id : null)} />
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 border-y-[3px] border-ink bg-ink py-3 text-white" aria-hidden>
        <div className="marquee-track whitespace-nowrap font-display text-xl font-bold">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex shrink-0 items-center gap-8 pr-8">
              {["Simple", "ಸರಳ", "Scientific", "ವೈಜ್ಞಾನಿಕ", "Funny", "ತಮಾಷೆ", "Trustworthy", "ನಂಬಿಕಸ್ಥ", "Kannada + English", "ಕನ್ನಡ + English"].map((w, i) => (
                <span key={i} className="flex items-center gap-8">{w}<span className="text-turq">✦</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function HeroCharacter({ c, smx, on, setOn }: { c: Cast; smx: ReturnType<typeof useSpring>; on: boolean; setOn: (v: boolean) => void }) {
  const x = useTransform(smx, (v) => v * c.depth * 14);
  return (
    <motion.div className="absolute bottom-0 flex flex-col items-center" style={{ left: c.left, height: c.h, x, zIndex: Math.round(c.depth * 10) + 5 }}
      initial={{ opacity: 0, y: 90, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 80, damping: 16, delay: 0.35 + c.delay }}>
      <button type="button" aria-label={c.alt} aria-pressed={on} onMouseEnter={() => setOn(true)} onMouseLeave={() => setOn(false)} onFocus={() => setOn(true)} onBlur={() => setOn(false)} onClick={() => setOn(!on)}
        className="group relative h-full cursor-pointer rounded-xl focus-visible:outline-offset-0">
        <span className={`pointer-events-none absolute -top-2 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-2xl border-[3px] border-ink bg-white px-3 py-1 font-display text-base font-bold shadow-[3px_3px_0_var(--color-ink)] transition-all duration-300 sm:text-lg ${on ? "-translate-y-full opacity-100 sm:-translate-y-[110%]" : "-translate-y-[60%] opacity-0"}`}>
          {c.bubble}
        </span>
        <Image src={c.src} alt={c.alt} width={560} height={1100} sizes="(max-width: 1024px) 40vw, 24vw" priority={c.delay < 0.3}
          className={`idle ${c.idle} h-full w-auto max-w-none select-none object-contain transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]`} draggable={false} />
      </button>
    </motion.div>
  );
}

/** Hand-drawn doodles — DNA, pulse-heart, leaves, magnifier, atom — echoing the channel banner. */
function Doodles() {
  const s = { fill: "none", stroke: "#0b2a3c", strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <>
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="h-full w-full opacity-[.9]">
        <g className="floaty" style={{ transformOrigin: "120px 160px" }}>
          <path d="M70 120c30-10 50 10 70-10M62 180c30-10 50 10 70-10" {...s} stroke="#0e7c86" />
          <path d="M80 110l10 80M110 105l10 80M140 100l10 80" {...s} stroke="#2ec4b6" />
        </g>
        <g transform="translate(330 -40)"><g className="floaty" style={{ animationDelay: "-2s", transformOrigin: "300px 700px" }}>
          <path d="M300 740s-50-30-50-65c0-20 15-32 32-32 10 0 18 5 18 14 0-9 8-14 18-14 17 0 32 12 32 32 0 35-50 65-50 65Z" {...s} fill="#d4f3ee" />
          <path d="M262 690h22l8-14 12 26 8-12h20" {...s} stroke="#e4572e" />
        </g></g>
        <g className="floaty" style={{ animationDelay: "-3.5s", transformOrigin: "1330px 150px" }}>
          <circle cx="1330" cy="150" r="30" {...s} fill="#fff" /><path d="M1352 172l30 30" {...s} strokeWidth="6" />
          <path d="M1318 142a14 14 0 0 1 16-6" {...s} stroke="#2ec4b6" />
        </g>
        <g className="floaty" style={{ animationDelay: "-1s", transformOrigin: "1250px 770px" }}>
          <ellipse cx="1250" cy="770" rx="42" ry="16" {...s} stroke="#0e7c86" /><ellipse cx="1250" cy="770" rx="42" ry="16" {...s} stroke="#0e7c86" transform="rotate(60 1250 770)" /><ellipse cx="1250" cy="770" rx="42" ry="16" {...s} stroke="#0e7c86" transform="rotate(120 1250 770)" /><circle cx="1250" cy="770" r="6" fill="#0b2a3c" />
        </g>
        {[[520, 90], [980, 110], [60, 520], [1380, 470], [700, 820]].map(([x, y], i) => (
          <path key={i} className="sparkle" style={{ animationDelay: `${i * 0.5}s` }} d={`M${x} ${y - 14}l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z`} fill={i % 2 ? "#f6c445" : "#0b2a3c"} />
        ))}
        <path className="floaty" d="M420 420c40-60 100-70 130-60-10 50-60 90-130 60Z" {...s} fill="#6fb83a" />
        <path className="floaty" style={{ animationDelay: "-4s" }} d="M1180 330c-30-50-80-60-105-50 8 42 50 75 105 50Z" {...s} fill="#6fb83a" />
      </svg>
    </>
  );
}
