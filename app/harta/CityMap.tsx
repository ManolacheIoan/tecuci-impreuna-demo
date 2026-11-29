"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useIdeas, useReports } from "@/data/hooks";
import { categories, reportTypes } from "@/content/site";
import type { CategoryId } from "@/content/types";
import { Map, ideaHref, ideaPoint, reportPoint } from "@/components/map";
import { CategoryIcon, DemoTag, StatusPill, ReportPill } from "@/components/ui";
import { cn } from "@/lib/utils";

export function CityMap() {
  const ideas = useIdeas();
  const reports = useReports();
  const [showIdeas, setShowIdeas] = useState(true);
  const [showReports, setShowReports] = useState(true);
  const [showZones, setShowZones] = useState(false);
  const [cats, setCats] = useState<CategoryId[]>([]);
  const fi = useMemo(() => (showIdeas ? ideas.filter((i) => !cats.length || cats.includes(i.category)) : []), [ideas, showIdeas, cats]);
  const fr = useMemo(() => (showReports ? reports : []), [reports, showReports]);
  const points = useMemo(() => [...fi.map(ideaPoint), ...fr.map(reportPoint)], [fi, fr]);
  const toggleCat = (c: CategoryId) => setCats((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));
  const chk = "flex min-h-11 cursor-pointer items-center gap-2.5 rounded-xl border border-linie bg-white px-3 font-medium";

  return (
    <div className="container-x grid gap-6 py-8 lg:grid-cols-[18rem_1fr]">
      <aside className="space-y-5" aria-label="Filtre hartă">
        <fieldset className="space-y-2">
          <legend className="label">Ce afișez</legend>
          <label className={chk}><input type="checkbox" checked={showIdeas} onChange={(e) => setShowIdeas(e.target.checked)} className="size-5 accent-[#0f4c5c]" />Idei ({fi.length})</label>
          <label className={chk}><input type="checkbox" checked={showReports} onChange={(e) => setShowReports(e.target.checked)} className="size-5 accent-[#0f4c5c]" />Probleme raportate ({fr.length})</label>
          <label className={chk}><input type="checkbox" checked={showZones} onChange={(e) => setShowZones(e.target.checked)} className="size-5 accent-[#0f4c5c]" />Stratul „Zone” <span className="demo-tag">orientativ</span></label>
        </fieldset>
        <fieldset>
          <legend className="label">Categorii {cats.length > 0 && <button type="button" onClick={() => setCats([])} className="ml-2 text-sm font-semibold text-petrol underline">toate</button>}</legend>
          <div className="flex flex-wrap gap-2 lg:flex-col">
            {categories.map((c) => {
              const on = cats.includes(c.id);
              return (
                <button key={c.id} type="button" aria-pressed={on} onClick={() => toggleCat(c.id)}
                  className={cn("inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-sm font-semibold lg:rounded-xl")}
                  style={on ? { background: c.color, color: "#fff", borderColor: c.color } : { color: c.color, borderColor: c.color + "40", background: "#fff" }}>
                  <span className="size-2.5 rounded-full" style={{ background: on ? "#fff" : c.color }} aria-hidden />
                  <CategoryIcon id={c.id} className="size-4" />{c.label}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="rounded-xl bg-crem p-4 text-sm text-ardezie">
          <p className="font-semibold text-ink">Legendă</p>
          <p className="mt-1">Pin colorat = idee (culoarea categoriei). Pătrat cu „!” = problemă raportată: roșu primită, portocaliu în lucru, verde rezolvată.</p>
          <p className="mt-2"><DemoTag /></p>
        </div>
      </aside>

      <div className="min-w-0 space-y-6">
        <div className="card overflow-hidden p-1.5">
          <Map points={points} showZones={showZones} className="h-[65vh] min-h-[420px]" label="Harta orașului Tecuci cu ideile și problemele raportate. Folosește Tab pentru a trece prin marcaje și Enter pentru detalii." />
        </div>
        <details className="card p-5">
          <summary className="cursor-pointer font-semibold text-petrol">Vezi lista (alternativă la hartă, {fi.length + fr.length} elemente)</summary>
          <ul className="mt-4 divide-y divide-linie">
            {fi.map((i) => (
              <li key={i.id} className="flex flex-wrap items-center gap-2 py-3">
                <Link href={ideaHref(i)} className="font-semibold text-petrol hover:underline">{i.title}</Link><StatusPill status={i.status} />
              </li>
            ))}
            {fr.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center gap-2 py-3">
                <span className="font-semibold">{r.id} · {reportTypes[r.type].label}</span><ReportPill status={r.status} /><span className="text-sm text-ardezie">{r.description}</span>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </div>
  );
}
