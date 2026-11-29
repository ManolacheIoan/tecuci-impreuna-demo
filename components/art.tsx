import type { CategoryId } from "@/content/types";
import { categoryById } from "@/content/site";
import { cn } from "@/lib/utils";

/** Emblema Viitorul Tecuciului: un punct de pe hartă format dintr-o frunză și siluete de clădiri. Fără stema oficială. */
export function Emblem({ className = "size-10", mono }: { className?: string; mono?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden fill="none">
      <path d="M24 44s15-13.2 15-25A15 15 0 0 0 9 19c0 11.8 15 25 15 25Z" fill={mono ? "currentColor" : "#0F4C5C"} />
      <path d="M24 31c-6.5-1.2-9.5-6.3-8.5-13 6.6.4 10 4.9 8.5 13Z" fill={mono ? "#fff" : "#5E9E7A"} opacity={mono ? 0.9 : 1} />
      <path d="M24 31c.8-6.7 4.6-10.8 10.5-11.2-.3 6.6-4 10.6-10.5 11.2Z" fill={mono ? "#fff" : "#E07A4F"} opacity={mono ? 0.75 : 1} />
      <path d="M24 31V20" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="24" cy="12.5" r="2.2" fill="#fff" />
    </svg>
  );
}

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <Emblem className="size-9 shrink-0" />
      <span className="leading-none">
        <span className={cn("block font-display text-[1.15rem] font-extrabold tracking-tight", light ? "text-white" : "text-petrol")}>Viitorul Tecuciului</span>
        <span className={cn("mt-1.5 block pl-px font-display text-[0.8rem] font-semibold tracking-[0.01em]", light ? "text-white/90" : "text-salvie-d")}>platforma locuitorilor</span>
      </span>
    </span>
  );
}

const S = { stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };

/** Ilustrație line-art a unui oraș mic: blocuri, parc, bancă, bicicletă, copaci. */
export function CityScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 360" className={className} role="img" aria-label="Ilustrație: un oraș mic cu blocuri, un parc, o bancă, o bicicletă și copaci">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8f1f3" /><stop offset="1" stopColor="#faf8f5" /></linearGradient>
      </defs>
      <rect width="640" height="360" rx="28" fill="url(#sky)" />
      <circle cx="520" cy="78" r="34" fill="#fcefe8" />
      <circle cx="520" cy="78" r="20" fill="#E07A4F" opacity=".85" />
      <g className="text-petrol" {...S}>
        <path d="M60 290V150h80v140M78 172h14M108 172h14M78 200h14M108 200h14M78 228h14M108 228h14M78 256h14M108 256h14" />
        <path d="M150 290V110h70v180M166 132h12M192 132h12M166 160h12M192 160h12M166 188h12M192 188h12M166 216h12M192 216h12M166 244h12M192 244h12" />
        <path d="M232 290V190l40-30 40 30v100M260 290v-40h24v40M248 212h12M284 212h12" />
        <path d="M430 290V140h20v-20h20v20h20v150M446 170h28M446 200h28M446 230h28M452 290v-36h16v36" />
        <path d="M30 290h580" />
      </g>
      <g className="text-salvie-d" {...S}>
        <path d="M352 290v-50" /><circle cx="352" cy="214" r="30" fill="#ecf5ef" />
        <path d="M545 290v-38" /><path d="M545 200c-22 0-30 20-24 34 4 10 14 14 24 14s20-4 24-14c6-14-2-34-24-34Z" fill="#ecf5ef" />
        <path d="M398 290v-26" /><circle cx="398" cy="252" r="16" fill="#ecf5ef" />
      </g>
      <g className="text-tera-d" {...S}>
        <path d="M330 272h52M334 272v18M378 272v18M330 262h52" />
        <circle cx="500" cy="300" r="14" /><circle cx="560" cy="300" r="14" /><path d="M500 300l18-26h24l18 26M518 274l12 26M538 266h10" />
      </g>
      <g className="text-petrol" {...S} opacity=".5"><path d="M240 320h320" strokeDasharray="10 10" /></g>
    </svg>
  );
}

/** Placeholder premium pentru idei fără poză: gradient pe paleta site-ului + ilustrație pe categorie. */
export function IdeaArt({ category, className }: { category: CategoryId; className?: string }) {
  const c = categoryById[category].color;
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ background: `linear-gradient(135deg, ${c}1f, #faf8f5 60%, ${c}14)` }}>
      <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full" aria-hidden preserveAspectRatio="xMidYMid slice">
        <g style={{ color: c }} {...S} opacity=".55">{artFor(category)}</g>
        <path d="M0 210h400" stroke={c} strokeOpacity=".25" strokeWidth="2" />
      </svg>
    </div>
  );
}

function artFor(cat: CategoryId) {
  switch (cat) {
    case "siguranta": return <><path d="M120 210V70m0 0h40m-40 0c0-14 10-20 22-20" /><path d="M160 70l-8 18h16l-8-18Z" /><path d="M170 100l-30 50h60l-30-50Z" opacity=".35" /><path d="M260 210v-60h60v60M276 170h12M300 170h12" /></>;
    case "curatenie": return <><path d="M110 210v-80h50v80M105 130h60M125 110h20" /><path d="M200 210v-70h44v70M195 140h54" /><path d="M290 130a30 30 0 1 1 0 60 30 30 0 0 1 0-60Zm-10 30 8 8 14-16" /></>;
    case "parcuri": return <><path d="M100 210v-40" /><circle cx="100" cy="140" r="34" /><path d="M300 210v-30" /><circle cx="300" cy="155" r="26" /><path d="M170 190h70M176 190v20M234 190v20M170 178h70" /></>;
    case "drumuri": return <><path d="M80 210l60-120h120l60 120" /><path d="M200 110v16m0 18v16m0 18v16" /><path d="M300 120l14-24 14 24h-28Z" /></>;
    case "transport": return <><rect x="110" y="110" width="150" height="80" rx="16" /><path d="M110 150h150M140 190v16M230 190v16M130 125h40M190 125h50" /><path d="M300 210v-90h30M300 140h30" /></>;
    case "tineret": return <><circle cx="200" cy="120" r="44" /><path d="M156 120h88M200 76v88M170 88c18 20 18 44 0 64M230 88c-18 20-18 44 0 64" /><path d="M90 210v-60h40v60" /></>;
    case "cultura": return <><path d="M110 200l40-120 40 120" /><path d="M126 150h48" /><path d="M250 90v80a16 16 0 1 1-12-15V100l60-12v68a16 16 0 1 1-12-15V90" /></>;
    case "educatie": return <><path d="M120 120l80-36 80 36-80 36-80-36Z" /><path d="M150 134v40c30 20 70 20 100 0v-40M280 120v50" /></>;
    case "sanatate": return <><path d="M200 196s-70-40-70-86a36 36 0 0 1 70-12 36 36 0 0 1 70 12c0 46-70 86-70 86Z" /><path d="M160 140h24l10-20 14 40 10-20h24" /></>;
    case "turism": return <><path d="M200 200s-50-46-50-86a50 50 0 0 1 100 0c0 40-50 86-50 86Z" /><circle cx="200" cy="112" r="16" /><path d="M90 210l40-30 40 20 60-40 50 30 30-20" opacity=".6" /></>;
    case "digitalizare": return <><rect x="150" y="70" width="100" height="140" rx="16" /><path d="M186 190h28" /><path d="M300 110a40 40 0 0 1 0 56M318 92a64 64 0 0 1 0 92" /></>;
    default: return <><circle cx="150" cy="140" r="40" /><rect x="210" y="100" width="80" height="80" rx="12" /><path d="M120 210l30-40 30 40" /></>;
  }
}
