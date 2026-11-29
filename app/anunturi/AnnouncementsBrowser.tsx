"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Bell, BellRing, Megaphone, MapPin } from "lucide-react";
import { useAnnouncements } from "@/data/hooks";
import { announcementTypes, zoneById } from "@/content/site";
import type { Announcement, AnnouncementType } from "@/content/types";
import { useApp } from "@/lib/store";
import { DemoTag } from "@/components/ui";
import { cn, fmtDate } from "@/lib/utils";

export function PriorityBadge({ p }: { p?: Announcement["priority"] }) {
  if (p === "urgent") return <span className="rounded-full bg-red-700 px-2.5 py-0.5 text-xs font-bold text-white">Urgent</span>;
  if (p === "important") return <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-xs font-bold text-amber-900">Important</span>;
  return null;
}

export function AnnouncementsBrowser() {
  const all = useAnnouncements();
  const subs = useApp((s) => s.subscriptions);
  const toggleSub = useApp((s) => s.toggleSubscription);
  const [type, setType] = useState<AnnouncementType | "">("");
  const [prio, setPrio] = useState(false);
  const list = useMemo(() => all.filter((a) => (!type || a.type === type) && (!prio || a.priority)), [all, type, prio]);
  const chip = (on: boolean) => cn("min-h-10 rounded-full border px-4 text-[0.95rem] font-semibold", on ? "border-petrol bg-petrol text-white" : "border-linie bg-white text-petrol hover:border-petrol");

  return (
    <div className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_20rem]">
      <div className="min-w-0">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrează după tip">
          <button className={chip(!type)} aria-pressed={!type} onClick={() => setType("")}>Toate</button>
          {(Object.keys(announcementTypes) as AnnouncementType[]).map((t) => (
            <button key={t} className={chip(type === t)} aria-pressed={type === t} onClick={() => setType(t)}>{announcementTypes[t]}</button>
          ))}
        </div>
        <label className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2.5 font-medium">
          <input type="checkbox" checked={prio} onChange={(e) => setPrio(e.target.checked)} className="size-5 accent-[#0f4c5c]" />Doar „Important” și „Urgent”
        </label>
        <ul className="mt-6 space-y-4">
          {list.map((a) => (
            <li key={a.id}>
              <article className={cn("card relative p-5 md:p-6", a.priority === "urgent" && "border-l-4 border-l-red-700")}>
                <p className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-petrol"><Megaphone className="size-4" aria-hidden />{announcementTypes[a.type]}</span>
                  <PriorityBadge p={a.priority} />
                  <span className="text-ardezie">{fmtDate(a.date)}</span>
                  {a.zone && <span className="inline-flex items-center gap-1 text-ardezie"><MapPin className="size-3.5" aria-hidden />{zoneById[a.zone].label}</span>}
                  <span className="demo-tag">{a.local ? "publicat din panou · demo" : "demo"}</span>
                </p>
                <h2 className="h3 mt-2 text-xl"><Link href={a.local ? "/anunturi/" : `/anunturi/${a.id}/`} className="after:absolute after:inset-0 hover:underline">{a.title}</Link></h2>
                <p className="mt-1.5 text-ardezie">{a.excerpt}</p>
              </article>
            </li>
          ))}
          {!list.length && <li className="card p-8 text-center text-ardezie">Niciun anunț pentru filtrele alese.</li>}
        </ul>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-6">
          <h2 className="h3 flex items-center gap-2 text-lg text-petrol"><BellRing className="size-5" aria-hidden />Abonează-te la categorii</h2>
          <p className="mt-1 text-sm text-ardezie">Primești o notificare când apare un anunț nou. (demo — salvat în browser)</p>
          <ul className="mt-4 space-y-2">
            {(Object.keys(announcementTypes) as AnnouncementType[]).map((t) => (
              <li key={t}>
                <label className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-linie px-3">
                  <span className="flex items-center gap-2 font-medium"><Bell className="size-4 text-ardezie" aria-hidden />{announcementTypes[t]}</span>
                  <input type="checkbox" role="switch" checked={subs.includes(t)} onChange={() => toggleSub(t)} className="size-5 accent-[#0f4c5c]" />
                </label>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm font-medium text-salvie-d" aria-live="polite">{subs.length ? `Ești abonat la ${subs.length} ${subs.length === 1 ? "categorie" : "categorii"}.` : ""}</p>
          <p className="mt-2"><DemoTag /></p>
        </div>
      </aside>
    </div>
  );
}
