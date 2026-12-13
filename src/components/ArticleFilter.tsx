"use client";
import { useEffect, useState, type ReactNode } from "react";

/** Topic chips + article grid. Static sites can't read ?topic= on the server, so the filtering happens in the browser. */
export function ArticleFilter({ chips, allLabel, items, empty, label }: {
  chips: { slug: string; name: string }[];
  allLabel: string;
  items: { category: string; node: ReactNode }[];
  empty: ReactNode;
  label: string;
}) {
  const [topic, setTopic] = useState("");
  useEffect(() => { setTopic(new URLSearchParams(window.location.search).get("topic") ?? ""); }, []);
  const pick = (slug: string) => {
    setTopic(slug);
    const u = new URL(window.location.href);
    if (slug) u.searchParams.set("topic", slug); else u.searchParams.delete("topic");
    window.history.replaceState(null, "", u);
  };
  const chip = (on: boolean) => `inline-block rounded-full border-[3px] border-ink px-4 py-1.5 font-display text-lg font-bold ${on ? "bg-ink text-white" : "bg-white hover:bg-mint"}`;
  const shown = topic ? items.filter((i) => i.category === topic) : items;
  return (
    <>
      <ul className="mb-8 flex flex-wrap gap-2" aria-label={label}>
        <li><button type="button" onClick={() => pick("")} aria-pressed={!topic} className={chip(!topic)}>{allLabel}</button></li>
        {chips.map((c) => <li key={c.slug}><button type="button" onClick={() => pick(c.slug)} aria-pressed={topic === c.slug} className={chip(topic === c.slug)}>{c.name}</button></li>)}
      </ul>
      {shown.length ? <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{shown.map((i, n) => <div key={n} className="contents">{i.node}</div>)}</div> : empty}
    </>
  );
}
