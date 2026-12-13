import Image from "next/image";
import { tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function WhySection({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const items = [["book", "1"], ["shield", "2"], ["chat", "3"], ["globe", "4"], ["check", "5"]] as const;
  return (
    <section aria-labelledby="why-title" className="relative overflow-hidden bg-paper py-16 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal className="relative mx-auto max-w-[360px]">
          <div aria-hidden className="absolute inset-0 -z-0 rotate-3 rounded-[2rem] border-[3px] border-ink bg-sun" />
          <Image src="/brand/mascot.webp" alt={t("mascot.alt")} width={420} height={346} className="floaty relative z-10 w-full" />
        </Reveal>
        <div>
          <p className="font-display text-xl font-bold text-teal">{t("why.kicker")}</p>
          <h2 id="why-title" className="mt-1 text-[clamp(2rem,4.5vw,3.6rem)]">{t("why.title")}</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {items.map(([icon, n], i) => (
              <Reveal as="li" key={n} delay={i * 0.07} className={i === 4 ? "sm:col-span-2" : ""}>
                <div className="flex h-full gap-4 rounded-[1.25rem] border-[3px] border-ink bg-white p-5 shadow-[5px_5px_0_var(--color-ink)]">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-[3px] border-ink bg-turq text-navy"><Icon name={icon} className="h-7 w-7" /></span>
                  <div><h3 className="text-xl">{t(`why.${n}.t`)}</h3><p className="mt-1 text-[.98rem] text-ink/75">{t(`why.${n}.d`)}</p></div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
