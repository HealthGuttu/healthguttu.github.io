"use client";
import { useState } from "react";
import { tr } from "@/lib/i18n";
import type { Lang } from "@/lib/types";

export function ContactForm({ lang, endpoint, email, social }: { lang: Lang; endpoint: string; email: string; social: { youtube: string; instagram: string } }) {
  const t = tr(lang);
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState<Record<string, string>>({});
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending"); setErr({});
    const f = new FormData(e.currentTarget);
    const body = Object.fromEntries(f.entries());
    if ((body as any).website) { setState("ok"); return; } // honeypot: bots fill the hidden field
    if (!String(body.name).trim()) return fail({ name: "!" });
    if (!/^\S+@\S+\.\S+$/.test(String(body.email))) return fail({ email: "!" });
    if (!String(body.message).trim()) return fail({ message: "!" });
    if (endpoint) {
      try {
        const r = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify(body) });
        if (r.ok) { setState("ok"); (e.target as HTMLFormElement).reset(); } else setState("error");
      } catch { setState("error"); }
    } else if (email) {
      const subject = encodeURIComponent(`Health Guttu website — ${body.name}`);
      const text = encodeURIComponent(`${body.message}\n\n— ${body.name} (${body.email})`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${text}`;
      setState("ok");
    } else setState("error");
  }
  function fail(fields: Record<string, string>) { setErr(fields); setState("error"); }
  if (!endpoint && !email) {
    return (
      <div className="rounded-[1.75rem] border-[3px] border-ink bg-white p-6 text-lg shadow-[8px_8px_0_var(--color-turq)]">
        <p className="font-display text-2xl font-bold">{lang === "kn" ? "ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ" : "Send us a message"}</p>
        <p className="mt-2">{lang === "kn" ? "ಇನ್‌ಸ್ಟಾಗ್ರಾಮ್ ಅಥವಾ ಯೂಟ್ಯೂಬ್ ಮೂಲಕ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ:" : "The quickest way to reach us is on social media:"}</p>
        <p className="mt-3 flex flex-wrap gap-3">
          {social.instagram && <a className="btn btn-primary" href={social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}
          {social.youtube && <a className="btn btn-dark" href={social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>}
        </p>
      </div>
    );
  }
  const input = "mt-1 w-full rounded-xl border-[3px] border-ink bg-white px-4 py-3 text-lg";
  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5 rounded-[1.75rem] border-[3px] border-ink bg-white p-6 shadow-[8px_8px_0_var(--color-turq)]">
      <label className="block font-display text-lg font-bold">{t("contact.name")}<input name="name" required maxLength={120} autoComplete="name" className={input} aria-invalid={!!err.name} /></label>
      <label className="block font-display text-lg font-bold">{t("contact.email")}<input name="email" type="email" required maxLength={200} autoComplete="email" className={input} aria-invalid={!!err.email} /></label>
      <label className="block font-display text-lg font-bold">{t("contact.message")}<textarea name="message" required rows={6} maxLength={4000} className={input} aria-invalid={!!err.message} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[999px] h-0 w-0 opacity-0" />
      <button className="btn btn-primary w-fit" disabled={state === "sending"}>{t("contact.send")}</button>
      <p role="status" aria-live="polite" className={state === "ok" ? "font-bold text-forest" : state === "error" ? "font-bold text-coral" : "sr-only"}>{state === "ok" ? t("contact.sent") : state === "error" ? t("contact.error") : ""}</p>
    </form>
  );
}
