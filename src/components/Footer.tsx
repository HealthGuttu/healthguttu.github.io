import Image from "next/image";
import Link from "next/link";
import { tr } from "@/lib/i18n";
import type { Lang, Settings } from "@/lib/types";
import { SocialIcon } from "./Icon";
import { Wordmark } from "./Header";

export function Footer({ lang, settings }: { lang: Lang; settings: Settings }) {
  const t = tr(lang);
  const socials = (["youtube", "instagram", "facebook"] as const).filter((k) => settings.social[k]);
  const col = "grid content-start gap-2";
  const a = "rounded font-semibold text-white/85 underline-offset-4 hover:text-turq hover:underline";
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/brand/mascot.webp" alt="" width={64} height={53} className="h-12 w-auto" />
            <Wordmark light />
          </div>
          <p className="mt-4 max-w-sm font-display text-xl text-turq">{t("slogan")}</p>
          <div className="mt-5 flex gap-3">
            {socials.map((k) => (
              <a key={k} href={settings.social[k]} target="_blank" rel="noopener noreferrer" aria-label={`Health Guttu on ${k[0].toUpperCase()}${k.slice(1)}`}
                className="grid h-11 w-11 place-items-center rounded-full border-2 border-white/30 bg-white/5 transition hover:-translate-y-0.5 hover:border-turq hover:bg-turq hover:text-navy">
                <SocialIcon name={k} className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label={t("foot.explore")} className={col}>
          <h2 className="font-display text-xl text-turq">{t("foot.explore")}</h2>
          <Link className={a} href={`/${lang}/topics`}>{t("foot.topics")}</Link>
          <Link className={a} href={`/${lang}/articles`}>{t("foot.articles")}</Link>
          <Link className={a} href={`/${lang}/videos`}>{t("foot.videos")}</Link>
        </nav>
        <nav aria-label={t("foot.company")} className={col}>
          <h2 className="font-display text-xl text-turq">{t("foot.company")}</h2>
          <Link className={a} href={`/${lang}/about`}>{t("foot.about")}</Link>
          <Link className={a} href={`/${lang}/contact`}>{t("foot.contact")}</Link>
        </nav>
        <nav aria-label={t("foot.legal")} className={col}>
          <h2 className="font-display text-xl text-turq">{t("foot.legal")}</h2>
          <Link className={a} href={`/${lang}/privacy`}>{t("foot.privacy")}</Link>
          <Link className={a} href={`/${lang}/disclaimer`}>{t("foot.disclaimer")}</Link>
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <p className="max-w-3xl text-sm text-white/75" role="note">{settings.disclaimer?.[lang] || t("disclaimer")}</p>
          <p className="mt-3 text-sm text-white/55">© {new Date().getFullYear()} Health Guttu. {t("foot.rights")}</p>
        </div>
      </div>
    </footer>
  );
}
