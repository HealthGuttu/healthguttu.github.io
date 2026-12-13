"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <span className="whitespace-nowrap font-display text-[1.3rem] font-extrabold leading-none tracking-tight sm:text-[1.65rem]">
      <span className={light ? "text-white" : "text-forest"}>Health</span> <span className="text-leaf">Guttu</span>
    </span>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const pathname = usePathname() || "";
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
    ["topics", t("nav.topics")], ["articles", t("nav.articles")], ["videos", t("nav.videos")], ["about", t("nav.about")], ["contact", t("nav.contact")],
  ] as const;
  const active = (seg: string) => pathname.startsWith(`/${lang}/${seg}`);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${stuck ? "border-b-[3px] border-ink bg-paper/95 backdrop-blur" : "bg-paper/70 backdrop-blur-sm"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6">
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label={`${t("brand")} — ${t("nav.home")}`}>
          <Image src="/brand/mascot.webp" alt="" width={46} height={38} priority className="h-9 w-auto" />
          <Wordmark />
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map(([seg, label]) => (
            <Link key={seg} href={`/${lang}/${seg}`} aria-current={active(seg) ? "page" : undefined}
              className={`rounded-full px-4 py-2 font-display text-lg font-bold transition-colors ${active(seg) ? "bg-ink text-white" : "text-ink hover:bg-mint"}`}>{label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher lang={lang} label={t("lang.switch")} />
          <button type="button" className="grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink bg-white lg:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label="Menu" onClick={() => setOpen((v) => !v)}>
            <Icon name={open ? "x" : "menu"} className="h-6 w-6" />
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t-[3px] border-ink bg-paper px-4 pb-5 pt-3 lg:hidden">
          <ul className="grid gap-1">
            {links.map(([seg, label]) => (
              <li key={seg}><Link href={`/${lang}/${seg}`} className="block rounded-xl px-4 py-3 font-display text-xl font-bold hover:bg-mint">{label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
