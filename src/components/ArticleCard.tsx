import Image from "next/image";
import Link from "next/link";
import { TONE } from "@/lib/ui";
import { bi, tr } from "@/lib/i18n";
import type { Article, Category, Host, Lang } from "@/lib/types";
import { fmtDate } from "@/lib/format";

export function ArticleCard({ a, lang, category, host, big = false, priority = false }: { a: Article; lang: Lang; category?: Category; host?: Host; big?: boolean; priority?: boolean }) {
  const t = tr(lang);
  const tone = TONE[category?.color ?? "teal"] ?? TONE.teal;
  const L = a[lang];
  const mins = Math.max(1, Math.round(L.body.trim().split(/\s+/).length / (lang === "kn" ? 150 : 210)));
  return (
    <article className={`group relative flex h-full overflow-hidden rounded-[1.5rem] border-[3px] border-ink bg-white shadow-[6px_6px_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[9px_9px_0_var(--color-ink)] ${big ? "flex-col md:flex-row" : "flex-col"}`}>
      <div className={`relative overflow-hidden border-ink ${tone.bg} ${big ? "min-h-[240px] md:w-[46%] md:border-r-[3px]" : "h-48 border-b-[3px]"}`}>
        {a.image ? (
          <Image src={a.image} alt="" fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" priority={priority} />
        ) : host?.image ? (
          <>
            <div aria-hidden className="absolute -right-8 top-1/2 aspect-square w-[70%] -translate-y-1/2 rounded-full border-[3px] border-ink/70 bg-white/35" />
            <Image src={host.image} alt="" width={300} height={600} sizes="220px" className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom transition-transform duration-500 group-hover:scale-105" priority={priority} />
          </>
        ) : null}
        <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-white px-3 py-0.5 text-sm font-bold text-ink">{lang === "kn" ? "ಕನ್ನಡ" : "English"}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        {category && <p className="font-display text-base font-bold text-teal">{bi(category.name, lang)}</p>}
        <h3 className={`mt-1 ${big ? "text-[clamp(1.6rem,3vw,2.3rem)]" : "text-[1.4rem]"}`}>
          <Link href={`/${lang}/articles/${a.slug}`} className="after:absolute after:inset-0 after:content-[''] hover:text-teal">{L.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[.98rem] text-ink/75">{L.excerpt}</p>
        <p className="mt-auto flex flex-wrap gap-x-3 pt-4 text-sm font-semibold text-ink/60">
          <time dateTime={a.publishedAt}>{fmtDate(a.publishedAt, lang)}</time><span aria-hidden>•</span><span>{mins} {t("stories.read")}</span>
        </p>
      </div>
    </article>
  );
}
