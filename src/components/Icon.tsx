import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { name: string };

/** Original line icons (2.5px strokes, round caps) — consistent with the outlined 2D style of the videos. */
export function Icon({ name, ...rest }: P) {
  const common = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true, ...rest };
  switch (name) {
    case "sun": return (<svg {...common}><circle cx="24" cy="24" r="8" /><path d="M24 6v5M24 37v5M6 24h5M37 24h5M11.3 11.3l3.5 3.5M33.2 33.2l3.5 3.5M11.3 36.7l3.5-3.5M33.2 14.8l3.5-3.5" /></svg>);
    case "heart": return (<svg {...common}><path d="M24 40S7 29.5 7 17.5C7 12 11 8.5 15.5 8.5c3.3 0 6.4 1.9 8.5 5 2.1-3.1 5.2-5 8.5-5C37 8.5 41 12 41 17.5 41 29.5 24 40 24 40Z" /><path d="M10 24h8l3-6 5 11 3-5h9" /></svg>);
    case "brain": return (<svg {...common}><path d="M18 9a6 6 0 0 0-6 6 6 6 0 0 0-4 6c0 2.2 1 4 2.6 5.2A6 6 0 0 0 14 37a6 6 0 0 0 10-2V12a5 5 0 0 0-6-3Z" /><path d="M30 9a6 6 0 0 1 6 6 6 6 0 0 1 4 6c0 2.2-1 4-2.6 5.2A6 6 0 0 1 34 37a6 6 0 0 1-10-2" /><path d="M14 22h5M29 22h5M16 30h4M28 30h4" /></svg>);
    case "gut": return (<svg {...common}><path d="M12 10h24a4 4 0 0 1 0 8H14a5 5 0 0 0 0 10h20a4 4 0 0 1 0 8H18" /><circle cx="14" cy="36" r="0.5" /></svg>);
    case "moon": return (<svg {...common}><path d="M36 28A14 14 0 0 1 20 12 14 14 0 1 0 36 28Z" /><path d="M32 8v6M29 11h6" /></svg>);
    case "leaf": return (<svg {...common}><path d="M10 38C8 22 18 10 38 10c0 20-12 28-26 26" /><path d="M10 38C16 28 22 22 30 18" /></svg>);
    case "child": return (<svg {...common}><circle cx="24" cy="15" r="8" /><path d="M10 42c0-8 6-13 14-13s14 5 14 13" /><path d="M21 15h.01M27 15h.01M21 19c1.5 1.3 4.5 1.3 6 0" /></svg>);
    case "women": return (<svg {...common}><circle cx="24" cy="16" r="9" /><path d="M24 25v16M17 34h14" /></svg>);
    case "men": return (<svg {...common}><circle cx="20" cy="28" r="10" /><path d="M28 20l11-11M30 9h9v9" /></svg>);
    case "season": return (<svg {...common}><path d="M14 30a8 8 0 0 1 1-15.9A10 10 0 0 1 34 17a7 7 0 0 1 0 13Z" /><path d="M17 36l-2 5M25 36l-2 5M33 36l-2 5" /></svg>);
    case "thermo": return (<svg {...common}><path d="M20 28V9a4 4 0 0 1 8 0v19a8 8 0 1 1-8 0Z" /><circle cx="24" cy="35" r="3" /><path d="M24 32V16" /></svg>);
    case "bulb": return (<svg {...common}><path d="M17 31c0-3-4-5-4-11a11 11 0 0 1 22 0c0 6-4 8-4 11Z" /><path d="M18 37h12M20 42h8" /><path d="M24 20v6M21 23h6" /></svg>);
    case "arrow": return (<svg {...common}><path d="M8 24h30M26 12l12 12-12 12" /></svg>);
    case "play": return (<svg viewBox="0 0 48 48" fill="currentColor" aria-hidden {...rest}><path d="M17 11.5v25a1.5 1.5 0 0 0 2.3 1.3l20-12.5a1.5 1.5 0 0 0 0-2.6l-20-12.5A1.5 1.5 0 0 0 17 11.5Z" /></svg>);
    case "shield": return (<svg {...common}><path d="M24 6l14 5v11c0 9-6 16-14 20C16 38 10 31 10 22V11Z" /><path d="M17 24l5 5 9-10" /></svg>);
    case "book": return (<svg {...common}><path d="M8 10c5-2 11-2 16 2 5-4 11-4 16-2v28c-5-2-11-2-16 2-5-4-11-4-16-2Z" /><path d="M24 12v28" /></svg>);
    case "chat": return (<svg {...common}><path d="M8 10h32v22H22l-9 8v-8H8Z" /></svg>);
    case "globe": return (<svg {...common}><circle cx="24" cy="24" r="16" /><path d="M8 24h32M24 8c-7 8-7 24 0 32M24 8c7 8 7 24 0 32" /></svg>);
    case "search": return (<svg {...common}><circle cx="21" cy="21" r="12" /><path d="M30 30l11 11" /></svg>);
    case "x": return (<svg {...common}><path d="M12 12l24 24M36 12L12 36" /></svg>);
    case "menu": return (<svg {...common}><path d="M8 14h32M8 24h32M8 34h32" /></svg>);
    case "check": return (<svg {...common}><path d="M10 25l9 9 19-20" /></svg>);
    case "warn": return (<svg {...common}><path d="M24 6L4 40h40Z" /><path d="M24 20v10M24 35h.01" /></svg>);
    case "flip": return (<svg {...common}><path d="M10 20a14 14 0 0 1 26-5M38 28a14 14 0 0 1-26 5" /><path d="M36 8v8h-8M12 40v-8h8" /></svg>);
    default: return (<svg {...common}><circle cx="24" cy="24" r="14" /></svg>);
  }
}

export function SocialIcon({ name, ...rest }: { name: "youtube" | "instagram" | "facebook" } & SVGProps<SVGSVGElement>) {
  const p = { viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": true, ...rest };
  if (name === "youtube") return (<svg {...p}><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8ZM9.7 15.2V8.8l5.9 3.2Z" /></svg>);
  if (name === "instagram") return (<svg {...p}><path d="M12 7.4A4.6 4.6 0 1 0 12 16.6 4.6 4.6 0 0 0 12 7.4Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm5.9-7.8a1.1 1.1 0 1 1-2.2 0 1.1 1.1 0 0 1 2.2 0ZM21 8.2c-.1-1.5-.4-2.8-1.5-3.8C18.4 3.4 17.1 3.1 15.6 3H8.4C6.9 3.1 5.6 3.4 4.5 4.4 3.4 5.4 3.1 6.7 3 8.2v7.6c.1 1.5.4 2.8 1.5 3.8s2.4 1.3 3.9 1.4h7.2c1.5-.1 2.8-.4 3.9-1.4s1.4-2.3 1.5-3.8Zm-1.8 7.5c-.1 1.2-.3 2-.9 2.6-.6.6-1.4.8-2.6.9H8.3c-1.2-.1-2-.3-2.6-.9-.6-.6-.8-1.4-.9-2.6V8.3c.1-1.2.3-2 .9-2.6.6-.6 1.4-.8 2.6-.9h7.4c1.2.1 2 .3 2.6.9.6.6.8 1.4.9 2.6Z" /></svg>);
  return (<svg {...p}><path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.9c0-.9.3-1.5 1.600-1.5h1.700V3.5c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.500-4 4.100v2.300H7.700V13h2.700v8Z" /></svg>);
}
