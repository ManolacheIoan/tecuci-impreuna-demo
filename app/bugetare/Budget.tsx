"use client";
import { useState } from "react";
import { Check, Vote } from "lucide-react";
import { useBudgetProjects } from "@/data/hooks";
import { budgetMaxVotes } from "@/content/budget";
import { zoneById } from "@/content/site";
import { useApp } from "@/lib/store";
import { CategoryBadge, DemoTag } from "@/components/ui";
import { ChartCard, HBars } from "@/components/charts";
import { cn } from "@/lib/utils";

export function BudgetVoting() {
  const projects = useBudgetProjects();
  const votes = useApp((s) => s.budgetVotes);
  const toggle = useApp((s) => s.toggleBudgetVote);
  const hydrated = useApp((s) => s.hydrated);
  const [msg, setMsg] = useState("");
  const left = budgetMaxVotes - votes.length;
  const onVote = (id: string) => {
    const ok = toggle(id, budgetMaxVotes);
    setMsg(ok ? "" : `Poți vota cel mult ${budgetMaxVotes} proiecte. Retrage un vot ca să alegi altul.`);
  };
  const rows = [...projects].sort((a, b) => b.votes - a.votes).map((p) => ({ name: p.title.length > 28 ? p.title.slice(0, 26) + "…" : p.title, value: p.votes }));
  return (
    <>
      <div className="sticky top-28 z-10 mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-linie bg-white/95 p-4 shadow-sm">
        <p className="flex items-center gap-2 font-semibold"><Vote className="size-5 text-tera-d" aria-hidden />
          <span aria-live="polite">{left > 0 ? `Mai ai ${left} ${left === 1 ? "vot" : "voturi"} din ${budgetMaxVotes}` : "Ai folosit toate cele 3 voturi"}</span>
        </p>
        <DemoTag>vot demo, salvat în browser</DemoTag>
        {msg && <p className="w-full text-sm font-medium text-red-800" role="alert">{msg}</p>}
      </div>
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => {
          const on = votes.includes(p.id);
          return (
            <li key={p.id} className={cn("card flex flex-col p-6", on && "ring-2 ring-tera-d")}>
              <div className="flex flex-wrap items-center gap-2"><CategoryBadge id={p.category} /><span className="text-sm text-ardezie">{zoneById[p.zone].label}</span></div>
              <h3 className="h3 mt-3 text-xl">{p.title}</h3>
              <p className="mt-1.5 flex-1 text-ardezie">{p.description}</p>
              <p className="mt-3 text-sm">Cost estimat: <span className="tbd">{p.cost}</span></p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-sm text-ardezie"><strong className="text-lg text-ink tabular-nums">{p.votes}</strong> voturi</span>
                <button onClick={() => onVote(p.id)} disabled={!hydrated} aria-pressed={on} className={cn("btn !min-h-11", on ? "btn-petrol" : "btn-primary")}>
                  {on ? <><Check className="size-4" aria-hidden />Votat</> : "Votează"}<span className="sr-only"> proiectul {p.title}</span>
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="mt-10">
        <ChartCard title="Rezultate parțiale" rows={rows} unit="voturi"><HBars rows={rows} unit="voturi" /></ChartCard>
      </div>
    </>
  );
}
