import Image from "next/image";
import Link from "next/link";
import { TONE } from "@/lib/ui";
import { bi, tr } from "@/lib/i18n";
import type { Category, Host, Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function TopicCards({ lang, categories, hosts, counts }: { lang: Lang; categories: Category[]; hosts: Host[]; counts: Record<string, number> }) {
  const t = tr(lang);
  const hostById = new Map(hosts.map((h) => [h.id, h]));
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {categories.map((c, i) => {
        const tone = TONE[c.color] ?? TONE.teal;
        const host = hostById.get(c.host);
        const n = counts[c.slug] ?? 0;
        return (
          <Reveal as="li" key={c.id} delay={(i % 4) * 0.07}>
            <Link href={`/${lang}/topics/${c.slug}`} className={`group relative flex h-full min-h-[250px] flex-col overflow-hidden rounded-[1.5rem] border-[3px] border-ink p-5 shadow-[6px_6px_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[9px_9px_0_var(--color-ink)] ${tone.bg} ${tone.fg}`}>
              <span className={`grid h-12 w-12 place-items-center rounded-2xl border-[3px] border-ink bg-white text-ink`}><Icon name={c.icon} className="h-7 w-7" /></span>
              <h3 className="mt-4 max-w-[68%] text-[1.55rem] leading-tight">{bi(c.name, lang)}</h3>
              <p className="mt-2 max-w-[62%] text-[.95rem] leading-snug opacity-90">{bi(c.description, lang)}</p>
              <span className="mt-auto flex items-center gap-2 pt-5 font-display text-lg font-bold">
                <span className={`rounded-full px-3 py-0.5 text-sm ${tone.chip}`}>{n} {n === 1 ? t("topics.article") : t("topics.articles")}</span>
                <Icon name="arrow" className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
              </span>
              {host?.image && (
                <Image src={host.image} alt="" width={260} height={520} sizes="160px" aria-hidden
                  className="pointer-events-none absolute -bottom-3 -right-2 h-[62%] w-auto max-w-none translate-y-[18%] object-contain transition-transform duration-500 group-hover:translate-y-[6%] group-hover:scale-105" />
              )}
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}
