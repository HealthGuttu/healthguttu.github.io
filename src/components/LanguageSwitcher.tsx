"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Lang } from "@/lib/types";
import { useAltPaths } from "./AltPaths";

export function LanguageSwitcher({ lang, label }: { lang: Lang; label: string }) {
  const pathname = usePathname() || `/${lang}`;
  const { alt } = useAltPaths();
  const swap = (to: Lang) => {
    if (alt[to] === null) return `/${to}/articles`;
    if (alt[to]) return alt[to]!;
    return pathname.replace(/^\/(en|kn)(?=\/|$)/, `/${to}`) || `/${to}`;
  };
  const opts: { l: Lang; text: string; aria: string }[] = [
    { l: "en", text: "EN", aria: "English" },
    { l: "kn", text: "ಕನ್ನಡ", aria: "ಕನ್ನಡ (Kannada)" },
  ];
  return (
    <nav aria-label={label} className="flex rounded-full border-[3px] border-ink bg-white p-0.5 text-sm font-bold shadow-[3px_3px_0_var(--color-ink)]">
      {opts.map((o) => (
        <Link key={o.l} href={swap(o.l)} hrefLang={o.l === "kn" ? "kn" : "en"} lang={o.l} aria-label={o.aria} aria-current={o.l === lang ? "true" : undefined} scroll={false}
          className={`rounded-full px-3 py-1 transition-colors ${o.l === lang ? "bg-ink text-white" : "text-ink hover:bg-mint"}`}>
          {o.text}
        </Link>
      ))}
    </nav>
  );
}
