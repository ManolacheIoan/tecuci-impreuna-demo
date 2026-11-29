import Link from "next/link";
import {
  Lightbulb, Heart, TriangleAlert, Map as MapIcon, Megaphone, CalendarHeart, ArrowRight, Check, X, Phone, BookOpen,
  Smartphone, Lock, Gift, Users, Wrench, Sparkles, HelpCircle,
} from "lucide-react";
import { site, statuses } from "@/content/site";
import { Pill } from "./ui";
import { cn } from "@/lib/utils";

/** Ce poate face un locuitor pe platformă — câte un card mare, ușor de apăsat. */
const actions = [
  { href: "/propune/", icon: Lightbulb, t: "Propune o idee", d: "Ai un gând bun pentru oraș? Un parc, o bancă, o trecere de pietoni. Scrie-l în 3 minute.", tone: "tera" },
  { href: "/idei/", icon: Heart, t: "Votează ideile", d: "Citește ce au propus vecinii și susține ce ți se pare important.", tone: "petrol" },
  { href: "/raporteaza/", icon: TriangleAlert, t: "Raportează o problemă", d: "O groapă, un bec ars, gunoi aruncat? Trimite o poză și locul.", tone: "amber" },
  { href: "/harta/", icon: MapIcon, t: "Vezi harta", d: "Ce se propune și ce se repară în cartierul tău, pe hartă.", tone: "salvie" },
  { href: "/anunturi/", icon: Megaphone, t: "Citește anunțurile", d: "Apă oprită, lucrări pe stradă, colectări de deșeuri. Afli din timp.", tone: "petrol" },
  { href: "/evenimente/", icon: CalendarHeart, t: "Vino la evenimente", d: "Întâlniri cu cetățenii, plantări, festivaluri și voluntariat.", tone: "salvie" },
] as const;

const toneCls: Record<string, string> = {
  tera: "bg-tera-50 text-tera-d",
  petrol: "bg-petrol-50 text-petrol",
  amber: "bg-amber-50 text-amber-800",
  salvie: "bg-salvie-50 text-salvie-d",
};

export function ActionTiles() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {actions.map((a) => (
        <li key={a.href}>
          <Link href={a.href} className="card group flex h-full gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-petrol hover:shadow-lg md:p-6">
            <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl", toneCls[a.tone])}><a.icon className="size-7" aria-hidden /></span>
            <span className="flex flex-col">
              <span className="h3 text-[1.15rem] text-ink">{a.t}</span>
              <span className="mt-1 text-[0.97rem] text-ardezie">{a.d}</span>
              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-petrol group-hover:underline">Intră<ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden /></span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** „Pe scurt”: ce este, cât costă, cine o folosește. */
const facts = [
  { icon: Sparkles, t: "Ce este", d: `Un site al orașului unde locuitorii spun ce vor să se schimbe, iar primăria răspunde la vedere.` },
  { icon: Gift, t: "Cât costă", d: "Nimic. Este gratuită pentru toți locuitorii și nu are reclame." },
  { icon: Users, t: "Cine o poate folosi", d: "Oricine locuiește, muncește sau învață în Tecuci, de la 14 ani în sus." },
  { icon: Smartphone, t: "De pe ce", d: "De pe telefon, tabletă sau calculator. Nu trebuie instalat nimic." },
  { icon: Lock, t: "Datele tale", d: "Public apare doar prenumele și inițiala. Telefonul și e-mailul nu se arată nimănui." },
  { icon: Check, t: "Apolitică", d: "Nu aparține niciunui partid. Discutăm idei pentru oraș, nu tabere." },
];

export function Facts() {
  return (
    <dl className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {facts.map((f) => (
        <div key={f.t} className="flex gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-salvie-d shadow-sm ring-1 ring-linie"><f.icon className="size-5" aria-hidden /></span>
          <div>
            <dt className="h3 text-[1.05rem] text-ink">{f.t}</dt>
            <dd className="mt-0.5 text-ardezie">{f.d}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

/** Explicație: idee sau problemă? Cea mai frecventă confuzie. */
export function IdeaOrProblem() {
  const col = (opts: { icon: typeof Lightbulb; title: string; when: string; ex: string[]; vote: boolean; time: string; href: string; cta: string; accent: string }) => (
    <div className="card flex flex-col p-6 md:p-8">
      <span className={cn("grid size-14 place-items-center rounded-2xl", opts.accent)}><opts.icon className="size-7" aria-hidden /></span>
      <h3 className="h3 mt-4 text-2xl text-petrol">{opts.title}</h3>
      <p className="mt-2 text-lg text-ink">{opts.when}</p>
      <p className="mt-5 text-sm font-semibold uppercase tracking-wider text-ardezie">De exemplu</p>
      <ul className="mt-2 space-y-1.5">
        {opts.ex.map((e) => <li key={e} className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-salvie-d" aria-hidden />{e}</li>)}
      </ul>
      <div className="mt-6 grid gap-2 rounded-2xl bg-crem p-4 text-[0.95rem]">
        <p className="flex items-center gap-2">{opts.vote ? <Heart className="size-4 text-tera-d" aria-hidden /> : <X className="size-4 text-ardezie" aria-hidden />}{opts.vote ? "Are nevoie de voturile vecinilor" : "Nu are nevoie de voturi"}</p>
        <p className="flex items-center gap-2"><Wrench className="size-4 text-petrol" aria-hidden />{opts.time}</p>
      </div>
      <Link href={opts.href} className="btn btn-petrol mt-6 self-start">{opts.cta}<ArrowRight className="size-4" aria-hidden /></Link>
    </div>
  );
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {col({ icon: Lightbulb, title: "O idee", when: "Vrei ceva nou sau mai bun pentru oraș.", ex: ["un loc de joacă în cartier", "o pistă de biciclete", "bănci și copaci pe o stradă"], vote: true, time: `Peste ${site.threshold} de voturi, primești răspuns oficial`, href: "/propune/", cta: "Propun o idee", accent: "bg-tera-50 text-tera-d" })}
      {col({ icon: TriangleAlert, title: "O problemă", when: "Ceva e stricat și trebuie reparat.", ex: ["o groapă în asfalt", "un bec de stradă ars", "gunoi aruncat pe un teren"], vote: false, time: "Ajunge direct la departamentul potrivit", href: "/raporteaza/", cta: "Raportez o problemă", accent: "bg-amber-50 text-amber-800" })}
    </div>
  );
}

/** Drumul unei idei, cu explicația fiecărui status. */
export function StatusJourney({ dark }: { dark?: boolean }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {statuses.map((s, n) => (
        <li key={s.id} className={cn("flex gap-3 rounded-2xl p-4", dark ? "bg-white/5 ring-1 ring-white/15" : "bg-white ring-1 ring-linie")}>
          <span className={cn("grid size-8 shrink-0 place-items-center rounded-full font-display text-sm font-bold", dark ? "bg-white/10 text-white" : "bg-petrol-50 text-petrol")} aria-hidden>{n + 1}</span>
          <div>
            <Pill tone={s.tone}>{s.label}</Pill>
            <p className={cn("mt-1.5 text-[0.95rem]", dark ? "text-white/80" : "text-ardezie")}>{s.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export const faq: [string, string][] = [
  ["Trebuie să-mi fac cont?", "Poți citi tot fără cont. Ca să propui sau să votezi, în varianta reală primești un cod pe telefon sau pe e-mail. Fără parole de ținut minte."],
  ["Cine poate propune o idee?", "Orice persoană care locuiește, muncește sau învață în Tecuci, de la 14 ani în sus. Nu trebuie să fii expert: e suficient să spui clar ce ai schimba și unde."],
  ["Cum se votează?", "Apeși butonul „Susțin” de pe o idee. Poți susține oricâte idei vrei, dar fiecare o singură dată. Te răzgândești? Apeși din nou și votul se retrage."],
  ["Ce se întâmplă cu ideea mea?", `Întâi e verificată, să respecte regulile. Apoi apare pe site și vecinii o pot vota. Dacă trece de ${site.threshold} de voturi, primăria o analizează și îți răspunde oficial în cel mult ${site.responseDays} de zile.`],
  ["Și dacă ideea nu ține de primărie?", "Primești totuși un răspuns, cu instituția care se ocupă (de exemplu, pentru un drum național)."],
  ["Cum e protejată identitatea mea?", "Public apare doar prenumele și inițiala numelui. E-mailul și telefonul nu se publică niciodată și se folosesc doar ca să te anunțăm ce se întâmplă cu ideea ta."],
  ["Nu mă descurc cu internetul. Ce fac?", "Poți cere ajutorul unui membru al familiei sau poți suna la primărie, unde un funcționar trimite ideea în locul tău [de completat: număr de telefon și program]."],
  ["Este gratuită?", "Da. Platforma este gratuită pentru toți și nu are reclame."],
];

export function Faq({ items = faq }: { items?: [string, string][] }) {
  return (
    <div className="divide-y divide-linie overflow-hidden rounded-[1.25rem] border border-linie bg-white shadow-[var(--shadow-card)]">
      {items.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[1.08rem] font-semibold hover:bg-cald md:px-6 [&::-webkit-details-marker]:hidden">
            {q}
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-petrol-50 text-xl leading-none text-petrol transition-transform group-open:rotate-45" aria-hidden>+</span>
          </summary>
          <p className="px-5 pb-5 text-ardezie md:px-6">{renderTbd(a)}</p>
        </details>
      ))}
    </div>
  );
}

function renderTbd(s: string) {
  return s.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith("[") ? <span key={i} className="tbd">{p}</span> : p));
}

export function HelpBox() {
  return (
    <div className="flex h-full flex-col rounded-[1.25rem] bg-petrol p-7 text-white md:p-8">
      <HelpCircle className="size-10 text-tera" aria-hidden />
      <h3 className="h3 mt-4 text-2xl">Ai nevoie de ajutor?</h3>
      <p className="mt-2 text-white/80">Am scris un ghid pas cu pas, cu explicații simple, pentru fiecare lucru pe care îl poți face pe site.</p>
      <Link href="/ghid/" className="btn btn-light mt-6 self-start"><BookOpen className="size-4" aria-hidden />Citește ghidul</Link>
      <div className="mt-auto pt-8">
        <p className="flex items-center gap-2 text-sm text-white/80"><Phone className="size-4" aria-hidden />Sau sună la primărie:</p>
        <p className="mt-1"><span className="tbd !bg-white/90">[telefon și program — de completat]</span></p>
      </div>
    </div>
  );
}
