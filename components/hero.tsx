import Link from "next/link";
import { ArrowRight, Heart, PenLine } from "lucide-react";
import { asset, cn } from "@/lib/utils";

/** Pioneză desenată în CSS. */
function Pin({ color = "#b4442a", className }: { color?: string; className?: string }) {
  return (
    <span aria-hidden className={cn("absolute left-1/2 top-2 z-10 size-4 -translate-x-1/2 rounded-full shadow-[0_3px_3px_rgb(0_0_0/.35)]", className)}
      style={{ background: `radial-gradient(circle at 35% 30%, #fff8 0 18%, ${color} 22%)` }} />
  );
}

function Stamp({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span aria-hidden className="absolute -right-2 bottom-3 rotate-[-14deg] rounded-md border-[3px] px-2 py-0.5 font-display text-[0.8rem] font-extrabold uppercase tracking-[0.14em] opacity-85 mix-blend-multiply"
      style={{ color, borderColor: color }}>{children}</span>
  );
}

/** Avizierul: bilețele cu ideile vecinilor. Toate sunt exemple (date demo). */
function Board() {
  return (
    <figure className="relative" aria-label="Avizier cu idei propuse de locuitori (exemple)">
      <div className="relative rounded-[1.6rem] bg-[#6e4b2f] p-3 shadow-[0_30px_60px_-30px_rgb(60_35_15/.6)] md:p-3.5">
        <div className="cork relative overflow-hidden rounded-[1.1rem] px-4 pb-8 pt-12 md:px-7 md:pb-10">
          <p className="absolute left-1/2 top-3 -translate-x-1/2 whitespace-nowrap rounded bg-[#e9e2d3] px-3 py-0.5 font-display text-[0.68rem] font-bold uppercase tracking-[0.2em] text-[#4a3a28] shadow-sm">Avizier · Tecuci</p>

          <div className="grid grid-cols-2 gap-x-4 gap-y-5 md:gap-x-6">
            {/* 1. post-it galben */}
            <div className="relative rotate-[-3deg] bg-[#fbe68a] p-4 pt-6 shadow-[2px_6px_10px_rgb(0_0_0/.18)]">
              <Pin color="#c0392b" />
              <p className="font-hand text-[1.45rem] leading-[1.1] text-[#3a3220]">Pistă de biciclete până la gară!</p>
              <p className="mt-2 flex items-center gap-1 text-[0.78rem] font-semibold text-[#5c4f2c]"><Heart className="size-3.5 fill-current" aria-hidden />341 de vecini</p>
              <Stamp color="#2f6b4a">Aprobat</Stamp>
            </div>

            {/* 2. foaie de caiet */}
            <div className="lined relative mt-4 rotate-[2.5deg] bg-white p-4 pt-6 shadow-[2px_6px_10px_rgb(0_0_0/.16)]">
              <Pin color="#1d4f91" />
              <p className="font-hand text-[1.35rem] leading-[1.15] text-[#1f3a6b]">Bănci și copaci în parcul din centru, vara e prea cald</p>
              <p className="mt-1 font-hand text-lg text-[#4b5d80]">Ana-Maria G.</p>
            </div>

            {/* 3. anunț tipărit */}
            <div className="relative -mt-1 rotate-[1.5deg] border-t-[6px] border-petrol bg-[#f6f3ec] p-4 shadow-[2px_6px_10px_rgb(0_0_0/.16)]">
              <Pin color="#2a2a2a" className="!top-1" />
              <p className="font-display text-[0.65rem] font-bold uppercase tracking-[0.16em] text-petrol">Anunț</p>
              <p className="mt-1 font-display text-[0.98rem] font-bold leading-snug text-ink">Întâlnire publică: viitorul spațiilor verzi</p>
              <p className="mt-1 text-[0.78rem] text-ardezie">Miercuri, 17:30 · Centru</p>
            </div>

            {/* 4. bilet roz, realizat */}
            <div className="relative rotate-[-2deg] bg-[#f7cfc0] p-4 pt-6 shadow-[2px_6px_10px_rgb(0_0_0/.18)]">
              <Pin color="#3c7356" />
              <p className="font-hand text-[1.4rem] leading-[1.1] text-[#4a2418]">Loc de joacă nou în Cartierul Est</p>
              <p className="mt-2 flex items-center gap-1 text-[0.78rem] font-semibold text-[#6b3a2a]"><Heart className="size-3.5 fill-current" aria-hidden />312</p>
              <Stamp color="#a33a10">Realizat</Stamp>
            </div>
          </div>

          {/* 5. fluturaș cu talon de rupt */}
          <div className="relative mx-auto mt-6 hidden w-[88%] rotate-[0.8deg] sm:block bg-white shadow-[2px_6px_10px_rgb(0_0_0/.16)]">
            <span aria-hidden className="absolute -top-2 left-8 h-5 w-14 rotate-[-6deg] bg-[#e8dcc0]/80" />
            <span aria-hidden className="absolute -top-2 right-8 h-5 w-14 rotate-[5deg] bg-[#e8dcc0]/80" />
            <div className="px-5 pb-3 pt-5 text-center">
              <p className="font-display text-lg font-extrabold leading-tight text-petrol">Ai și tu o idee pentru oraș?</p>
              <p className="text-[0.82rem] text-ardezie">Scrie-o pe avizier. Vecinii votează, primăria răspunde.</p>
            </div>
            <div aria-hidden className="flex border-t border-dashed border-[#bfb6a5]">
              {Array.from({ length: 7 }).map((_, i) => (
                <span key={i} className={cn("flex h-14 flex-1 items-center justify-center border-dashed border-[#bfb6a5] [writing-mode:vertical-rl]", i > 0 && "border-l", i === 2 && "translate-y-1 rotate-[4deg] opacity-0")}>
                  <span className="rotate-180 font-hand text-[0.95rem] text-tera-d">Propune!</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-ardezie">Exemple de idei · date demo</figcaption>
    </figure>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-linie">
      <div className="container-x relative grid items-center gap-12 pb-14 pt-10 md:pb-20 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <p className="flex items-center gap-3 font-display text-sm font-bold text-salvie-d">
            <span className="h-px w-8 bg-salvie-d" aria-hidden />Avizierul orașului, online
          </p>
          <h1 className="h-display mt-5 text-[2.7rem] text-petrol sm:text-6xl lg:text-[4.4rem]">
            Ce ai{" "}
            <span className="relative inline-block">
              schimba
              <svg aria-hidden viewBox="0 0 300 24" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-[0.32em] w-full text-tera">
                <path d="M4 16C60 6 120 4 170 9s90 6 126-2" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
              </svg>
            </span>{" "}
            în Tecuci?
          </h1>
          <p className="mt-7 max-w-[34rem] text-xl leading-relaxed text-ardezie">
            Scrie ideea ta. Vecinii o votează, iar primăria îți răspunde oficial și arată, pas cu pas, ce face cu ea.
          </p>

          <form action={asset("/propune/")} method="get" className="mt-8 max-w-[36rem]">
            <label htmlFor="hero-idee" className="mb-2 flex items-center gap-2 font-semibold text-ink"><PenLine className="size-4 text-tera-d" aria-hidden />Începe chiar aici</label>
            <div className="flex flex-col gap-2 rounded-[1.35rem] border-2 border-petrol/15 bg-white p-2 shadow-[var(--shadow-card)] focus-within:border-petrol sm:flex-row">
              <input id="hero-idee" name="titlu" maxLength={90} autoComplete="off"
                placeholder="De exemplu: bănci noi în parcul din centru"
                className="min-h-13 flex-1 rounded-xl bg-transparent px-4 text-lg placeholder:text-ardezie/70 focus:outline-none" />
              <button className="btn btn-primary !min-h-13 !px-6 text-lg">Propun<ArrowRight className="size-5" aria-hidden /></button>
            </div>
          </form>

          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.97rem]">
            <Link href="/idei/?sort=voturi" className="inline-flex items-center gap-1.5 font-semibold text-petrol underline decoration-petrol/30 underline-offset-4 hover:decoration-petrol">Vezi ce au propus vecinii<ArrowRight className="size-4" aria-hidden /></Link>
            <Link href="/raporteaza/" className="font-semibold text-petrol underline decoration-petrol/30 underline-offset-4 hover:decoration-petrol">Raportează o problemă</Link>
          </p>
        </div>
        <Board />
      </div>
    </section>
  );
}
