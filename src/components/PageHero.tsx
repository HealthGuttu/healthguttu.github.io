import Image from "next/image";
import Link from "next/link";
import { tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { JsonLd } from "./JsonLd";

export interface Crumb { name: string; href?: string }

export function Breadcrumbs({ lang, items, base }: { lang: Lang; items: Crumb[]; base: string }) {
  const t = tr(lang);
  const all: Crumb[] = [{ name: t("breadcrumb.home"), href: `/${lang}` }, ...items];
  return (
    <>
      <nav aria-label="Breadcrumb" className="text-sm font-semibold text-ink/70">
        <ol className="flex flex-wrap items-center gap-x-2">
          {all.map((c, i) => (
            <li key={i} className="flex items-center gap-2">
              {c.href && i < all.length - 1 ? <Link href={c.href} className="underline-offset-4 hover:text-teal hover:underline">{c.name}</Link> : <span aria-current="page" className="text-ink">{c.name}</span>}
              {i < all.length - 1 && <span aria-hidden>/</span>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, ...(c.href ? { item: base + c.href } : {}) })) }} />
    </>
  );
}

export function PageHero({ title, sub, kicker, hostImage, children }: { title: string; sub?: string; kicker?: string; hostImage?: string; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b-[3px] border-ink bg-mint">
      <div aria-hidden className="absolute -right-16 -top-16 h-72 w-72 rounded-full border-[3px] border-ink/20" />
      <div className="relative mx-auto flex max-w-7xl items-end justify-between gap-6 px-4 pt-8 sm:px-6">
        <div className="pb-10 md:pb-14">
          {children}
          {kicker && <p className="mt-5 font-display text-xl font-bold text-teal">{kicker}</p>}
          <h1 className="mt-1 text-[clamp(2.2rem,5vw,4rem)]">{title}</h1>
          {sub && <p className="mt-3 max-w-2xl text-lg text-ink/80">{sub}</p>}
        </div>
        {hostImage && <Image src={hostImage} alt="" width={260} height={520} priority className="idle -mb-1 hidden h-[260px] w-auto shrink-0 object-contain sm:block md:h-[320px]" />}
      </div>
    </header>
  );
}
