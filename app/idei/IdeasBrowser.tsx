"use client";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X, Search } from "lucide-react";
import { useIdeas } from "@/data/hooks";
import { sortIdeas, TODAY, type SortKey } from "@/data";
import { categories, statuses, zones } from "@/content/site";
import { IdeaCard } from "@/components/ideas";
import { DemoTag } from "@/components/ui";
import { cn } from "@/lib/utils";

const sorts: { id: SortKey; label: string }[] = [
  { id: "voturi", label: "Cele mai votate" },
  { id: "noi", label: "Cele mai noi" },
  { id: "tendinte", label: "În tendințe" },
  { id: "prag", label: "Aproape de 100 de voturi" },
];
const periods = [
  { id: "tot", label: "Oricând", days: Infinity },
  { id: "30", label: "Ultimele 30 de zile", days: 30 },
  { id: "90", label: "Ultimele 3 luni", days: 90 },
  { id: "365", label: "Ultimul an", days: 365 },
];

export function IdeasBrowser() {
  const params = useSearchParams();
  const all = useIdeas();
  const [cat, setCat] = useState(params.get("categorie") ?? "");
  const [zone, setZone] = useState(params.get("zona") ?? "");
  const [status, setStatus] = useState(params.get("status") ?? "");
  const [period, setPeriod] = useState("tot");
  const [sort, setSort] = useState<SortKey>((params.get("sort") as SortKey) || "voturi");
  const [q, setQ] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const list = useMemo(() => {
    const days = periods.find((p) => p.id === period)!.days;
    const filtered = all.filter((i) =>
      (!cat || i.category === cat) && (!zone || i.zone === zone) && (!status || i.status === status) &&
      (days === Infinity || (TODAY.getTime() - new Date(i.date).getTime()) / 86400000 <= days) &&
      (!q || (i.title + " " + i.summary).toLowerCase().includes(q.toLowerCase())));
    return sortIdeas(filtered, sort);
  }, [all, cat, zone, status, period, sort, q]);

  const active = [cat, zone, status, period !== "tot" ? period : ""].filter(Boolean).length;
  const reset = () => { setCat(""); setZone(""); setStatus(""); setPeriod("tot"); setQ(""); };

  const sel = "field !min-h-11 !py-2";
  return (
    <div className="container-x py-8 md:py-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ardezie" aria-hidden />
          <label htmlFor="cauta" className="sr-only">Caută o idee</label>
          <input id="cauta" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Caută o idee (ex. iluminat, parc)" className="field !pl-11" />
        </div>
        <button onClick={() => setShowFilters((v) => !v)} className="btn btn-ghost md:hidden" aria-expanded={showFilters} aria-controls="filtre">
          <SlidersHorizontal className="size-4" aria-hidden />Filtre{active ? ` (${active})` : ""}
        </button>
      </div>

      <div id="filtre" className={cn("mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4", !showFilters && "hidden md:grid")}>
        <div><label className="label text-sm" htmlFor="f-cat">Categorie</label>
          <select id="f-cat" className={sel} value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">Toate categoriile</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select></div>
        <div><label className="label text-sm" htmlFor="f-zona">Cartier sau zonă</label>
          <select id="f-zona" className={sel} value={zone} onChange={(e) => setZone(e.target.value)}>
            <option value="">Tot orașul</option>{zones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
          </select></div>
        <div><label className="label text-sm" htmlFor="f-status">Status</label>
          <select id="f-status" className={sel} value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">Toate statusurile</option>{statuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select></div>
        <div><label className="label text-sm" htmlFor="f-per">Perioadă</label>
          <select id="f-per" className={sel} value={period} onChange={(e) => setPeriod(e.target.value)}>
            {periods.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select></div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Sortare">
        {sorts.map((s) => (
          <button key={s.id} role="radio" aria-checked={sort === s.id} onClick={() => setSort(s.id)}
            className={cn("min-h-10 rounded-full border px-4 text-[0.95rem] font-semibold", sort === s.id ? "border-petrol bg-petrol text-white" : "border-linie bg-white text-petrol hover:border-petrol")}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <p className="text-ardezie" aria-live="polite"><strong className="text-ink">{list.length}</strong> {list.length === 1 ? "idee" : "idei"} <DemoTag className="ml-1" /></p>
        {(active > 0 || q) && <button onClick={reset} className="inline-flex items-center gap-1 text-sm font-semibold text-petrol hover:underline"><X className="size-4" aria-hidden />Șterge filtrele</button>}
      </div>

      {list.length ? (
        <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {list.map((i) => <IdeaCard key={i.id} idea={i} level={2} />)}
        </div>
      ) : (
        <div className="card mt-6 p-10 text-center">
          <p className="h3 text-xl">Nicio idee nu se potrivește cu filtrele alese.</p>
          <button onClick={reset} className="btn btn-ghost mt-4">Arată toate ideile</button>
        </div>
      )}
    </div>
  );
}
