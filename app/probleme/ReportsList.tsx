"use client";
import { useMemo, useState } from "react";
import { Clock, Inbox, Wrench, CheckCircle2, MapPin } from "lucide-react";
import { useReports } from "@/data/hooks";
import { reportStatuses, reportTypes, zoneById } from "@/content/site";
import type { ReportStatus } from "@/content/types";
import { DemoTag, ReportPill, icons } from "@/components/ui";
import { cn, fmtDate } from "@/lib/utils";

export function ReportsList() {
  const all = useReports();
  const [filter, setFilter] = useState<ReportStatus | "">("");
  const list = useMemo(() => all.filter((r) => !filter || r.status === filter).sort((a, b) => b.date.localeCompare(a.date)), [all, filter]);
  const solved = all.filter((r) => r.status === "rezolvata");
  const avg = solved.length ? (solved.reduce((n, r) => n + (r.resolvedInDays ?? 3), 0) / solved.length).toFixed(1).replace(".", ",") : "—";
  const stats = [
    { icon: Inbox, label: "Primite", value: all.filter((r) => r.status === "primita").length },
    { icon: Wrench, label: "În lucru", value: all.filter((r) => r.status === "lucru").length },
    { icon: CheckCircle2, label: "Rezolvate", value: solved.length },
    { icon: Clock, label: "Timp mediu de rezolvare", value: `${avg} zile` },
  ];
  return (
    <div className="container-x py-10">
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <s.icon className="size-5 text-salvie-d" aria-hidden />
            <dd className="mt-2 font-display text-3xl font-extrabold text-petrol">{s.value}</dd>
            <dt className="text-ardezie">{s.label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-3"><DemoTag /></p>

      <div className="mt-8 flex flex-wrap gap-2" role="radiogroup" aria-label="Filtrează după status">
        {([["", "Toate"], ...Object.entries(reportStatuses).map(([k, v]) => [k, v.label])] as [string, string][]).map(([k, l]) => (
          <button key={k} role="radio" aria-checked={filter === k} onClick={() => setFilter(k as ReportStatus | "")}
            className={cn("min-h-10 rounded-full border px-4 font-semibold", filter === k ? "border-petrol bg-petrol text-white" : "border-linie bg-white text-petrol")}>{l}</button>
        ))}
      </div>

      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {list.map((r) => {
          const I = icons[reportTypes[r.type].icon];
          return (
            <li key={r.id} className="card flex gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-petrol-50 text-petrol"><I className="size-6" aria-hidden /></span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="h3 text-[1.05rem]">{reportTypes[r.type].label}</h2><ReportPill status={r.status} />
                  {r.local && <span className="demo-tag">trimisă de tine</span>}
                </div>
                <p className="mt-1">{r.description}</p>
                <p className="mt-2 flex flex-wrap gap-x-3 text-sm text-ardezie">
                  <span>{r.id}</span><span>{fmtDate(r.date, true)}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" aria-hidden />{zoneById[r.zone].label}</span>
                  {r.resolvedInDays && <span>rezolvată în {r.resolvedInDays} {r.resolvedInDays === 1 ? "zi" : "zile"}</span>}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
