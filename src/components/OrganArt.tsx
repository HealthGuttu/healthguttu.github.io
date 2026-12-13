/** Original animated 2D organ illustrations (SVG) for the "Inside Your Body" panel. Simplified for teaching, not for diagnosis. */
const o = { stroke: "#0b2a3c", strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const eyes = (x: number, y: number, gap = 34) => (
  <g>
    <ellipse cx={x - gap / 2} cy={y} rx="7" ry="9" fill="#fff" {...o} strokeWidth="3" /><circle cx={x - gap / 2 + 1.5} cy={y + 1} r="3.4" fill="#0b2a3c" />
    <ellipse cx={x + gap / 2} cy={y} rx="7" ry="9" fill="#fff" {...o} strokeWidth="3" /><circle cx={x + gap / 2 + 1.5} cy={y + 1} r="3.4" fill="#0b2a3c" />
    <path d={`M${x - 9} ${y + 20}q9 9 18 0`} fill="none" {...o} strokeWidth="3.5" />
  </g>
);

export function OrganArt({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 240 220" role="img" aria-label={`${id} illustration`} className="mx-auto h-full w-full max-w-[320px]">
      {id === "heart" && (
        <g className="heartbeat">
          <path d="M120 200S28 140 28 80c0-30 22-50 48-50 20 0 34 11 44 28 10-17 24-28 44-28 26 0 48 20 48 50 0 60-92 120-92 120Z" fill="#e4572e" {...o} />
          <path d="M70 52c-14 4-24 16-24 32" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".5" />
          <path d="M104 30c-4-14-2-24 6-28M140 30c4-14 8-22 18-24" fill="none" {...o} stroke="#2b6cb0" />
          {eyes(120, 98)}
        </g>
      )}
      {id === "brain" && (
        <g className="churn">
          <path d="M120 24c-14-14-44-6-52 14-22 2-34 24-26 44-10 14-4 36 14 42 2 20 24 30 40 22 6 8 18 10 24 4 6 6 18 4 24-4 16 8 38-2 40-22 18-6 24-28 14-42 8-20-4-42-26-44-8-20-38-28-52-14Z" fill="#f6c445" {...o} />
          <path d="M120 24v118M84 54c10 4 14 12 12 22M156 54c-10 4-14 12-12 22M72 100c12-2 20 4 22 14M168 100c-12-2-20 4-22 14" fill="none" stroke="#d99a1a" strokeWidth="4" strokeLinecap="round" />
          {eyes(120, 92, 40)}
          <path d="M104 164c4 16 8 28 8 40h16c0-12 4-24 8-40" fill="#f6c445" {...o} />
        </g>
      )}
      {id === "lungs" && (
        <g>
          <path d="M120 20v70M120 60c-10 10-18 14-28 18M120 60c10 10 18 14 28 18" fill="none" {...o} stroke="#2b6cb0" />
          <g className="inhale" style={{ transformOrigin: "78px 130px" }}><path d="M104 62C70 56 34 104 30 164c-2 26 14 36 36 32 26-4 44-18 42-48-1-28-2-70-4-86Z" fill="#f4a0b5" {...o} /><path d="M70 100c-8 18-12 40-10 62" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" /></g>
          <g className="inhale" style={{ transformOrigin: "162px 130px" }}><path d="M136 62c34-6 70 42 74 102 2 26-14 36-36 32-26-4-44-18-42-48 1-28 2-70 4-86Z" fill="#f4a0b5" {...o} /></g>
          <circle cx="82" cy="128" r="3" fill="#0b2a3c" /><circle cx="158" cy="128" r="3" fill="#0b2a3c" />
          <path d="M72 148q10 10 20 0M148 148q10 10 20 0" fill="none" {...o} strokeWidth="3.5" />
        </g>
      )}
      {id === "stomach" && (
        <g className="churn">
          <path d="M96 22c0 16 6 26 20 30 40 10 82 20 90 66 6 40-26 72-70 70-46-2-70-30-66-70 2-20-12-30-12-50 0-22 22-30 38-46Z" fill="#f08a6e" {...o} />
          <path d="M82 74c-10 12-14 26-10 40" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".45" />
          {eyes(142, 128)}
          <circle cx="170" cy="170" r="5" fill="#fff" opacity=".6" /><circle cx="108" cy="176" r="4" fill="#fff" opacity=".6" />
        </g>
      )}
      {id === "liver" && (
        <g>
          <path d="M20 90c0-30 38-48 92-48 70 0 112 24 108 62-4 44-48 74-100 74-42 0-60-24-76-40-14-14-24-26-24-48Z" fill="#a8522f" {...o} />
          <path d="M60 70c20-10 50-14 80-10" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".3" />
          <ellipse cx="170" cy="164" rx="20" ry="14" fill="#5fa86a" {...o} />
          {eyes(116, 104, 40)}
        </g>
      )}
      {id === "intestines" && (
        <g className="churn">
          <path d="M44 56c0-18 14-26 32-26h88c18 0 32 8 32 26v84c0 18-14 26-32 26h-8" fill="none" stroke="#c9787f" strokeWidth="26" strokeLinecap="round" />
          <path d="M44 56c0-18 14-26 32-26h88c18 0 32 8 32 26v84c0 18-14 26-32 26h-8" fill="none" {...o} strokeWidth="30" opacity=".18" />
          <path d="M84 70c20 14 40-14 60 0s30 8 40 0M84 100c20 14 40-14 60 0s30 8 40 0M84 130c20 14 40-14 60 0s30 8 40 0" fill="none" stroke="#f4a0b5" strokeWidth="18" strokeLinecap="round" />
          <path d="M84 70c20 14 40-14 60 0s30 8 40 0M84 100c20 14 40-14 60 0s30 8 40 0M84 130c20 14 40-14 60 0s30 8 40 0" fill="none" stroke="#0b2a3c" strokeWidth="3" strokeLinecap="round" opacity=".35" />
          {eyes(120, 104, 36)}
        </g>
      )}
      {id === "immune" && (
        <g>
          <g className="churn"><circle cx="120" cy="106" r="62" fill="#fff" {...o} /><circle cx="120" cy="106" r="26" fill="#2ec4b6" {...o} /><circle cx="108" cy="98" r="5" fill="#0b2a3c" /><circle cx="132" cy="98" r="5" fill="#0b2a3c" /><path d="M108 116q12 10 24 0" fill="none" {...o} strokeWidth="3.5" /></g>
          {[[30, 36], [200, 40], [206, 168], [30, 172]].map(([x, y], i) => (
            <g key={i} className="sparkle" style={{ animationDelay: `${i * 0.4}s` }}><circle cx={x} cy={y} r="13" fill="#6fb83a" {...o} strokeWidth="3" /><path d={`M${x - 5} ${y - 14}v-8M${x + 5} ${y + 14}v8M${x - 14} ${y + 5}h-8M${x + 14} ${y - 5}h8`} {...o} strokeWidth="3" /></g>
          ))}
          <path d="M170 78l30-14M72 142l-30 16" {...o} strokeWidth="5" fill="none" stroke="#2ec4b6" />
        </g>
      )}
    </svg>
  );
}
