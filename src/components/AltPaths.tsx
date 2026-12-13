"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "@/lib/types";

type Alt = Partial<Record<Lang, string | null>>;
const Ctx = createContext<{ alt: Alt; setAlt: (a: Alt) => void }>({ alt: {}, setAlt: () => {} });

export function AltPathsProvider({ children }: { children: ReactNode }) {
  const [alt, setAlt] = useState<Alt>({});
  return <Ctx.Provider value={{ alt, setAlt }}>{children}</Ctx.Provider>;
}
export const useAltPaths = () => useContext(Ctx);

/** Pages whose translation lives at a different URL (or doesn't exist) render this to steer the language switcher. */
export function SetAltPaths({ paths }: { paths: Alt }) {
  const { setAlt } = useAltPaths();
  const key = JSON.stringify(paths);
  useEffect(() => { setAlt(JSON.parse(key)); return () => setAlt({}); }, [key, setAlt]);
  return null;
}
