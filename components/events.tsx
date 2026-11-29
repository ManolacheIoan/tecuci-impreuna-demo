"use client";
import { useMemo, useState } from "react";
import { CalendarPlus, Check, ChevronLeft, ChevronRight, Clock, MapPin, Users, HandHeart } from "lucide-react";
import { getEvents } from "@/data";
import { eventTypes } from "@/content/site";
import type { CivicEvent } from "@/content/types";
import { useApp } from "@/lib/store";
import { downloadIcs } from "@/lib/ics";
import { Photo, DemoTag } from "./ui";
import { cn, fmtDate, fmtMonth, fmtTime } from "@/lib/utils";
import type { ImageKey } from "@/content/images";

export function EventCard({ e }: { e: CivicEvent }) {
  const going = useApp((s) => s.attending.includes(e.id));
  const toggle = useApp((s) => s.toggleAttending);
  const hydrated = useApp((s) => s.hydrated);
  return (
    <article id={e.id} className="card scroll-mt-32 overflow-hidden md:grid md:grid-cols-[15rem_1fr]">
      {e.image ? <Photo k={e.image as ImageKey} className="aspect-[16/9] md:aspect-auto md:h-full" sizes="(min-width:768px) 15rem, 100vw" /> : (
        <div className="grid aspect-[16/9] place-items-center bg-gradient-to-br from-salvie-50 to-petrol-50 md:aspect-auto md:h-full">
          <span className="text-center text-petrol"><span className="block font-display text-5xl font-extrabold">{Number(e.start.slice(8, 10))}</span><span className="font-semibold uppercase">{fmtDate(e.start, true).split(" ")[1]}</span></span>
        </div>
      )}
      <div className="p-5 md:p-6">
        <p className="flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-salvie-50 px-2.5 py-0.5 font-semibold text-salvie-d">{eventTypes[e.type]}</span>
          {e.volunteer && <span className="inline-flex items-center gap-1 rounded-full bg-tera-50 px-2.5 py-0.5 font-semibold text-tera-d"><HandHeart className="size-3.5" aria-hidden />Voluntariat</span>}
          <DemoTag>eveniment demo</DemoTag>
        </p>
        <h2 className="h3 mt-2 text-xl">{e.title}</h2>
        <p className="mt-1.5 text-ardezie">{e.description}</p>
        <ul className="mt-3 space-y-1 text-[0.95rem]">
          <li className="flex items-center gap-2"><Clock className="size-4 text-petrol" aria-hidden />{fmtDate(e.start)}, {fmtTime(e.start)}–{fmtTime(e.end)}</li>
          <li className="flex items-center gap-2"><MapPin className="size-4 text-petrol" aria-hidden />{e.place.split(/(\[[^\]]+\])/).map((p, k) => p.startsWith("[") ? <span key={k} className="tbd">{p}</span> : p)}</li>
          <li className="flex items-center gap-2"><Users className="size-4 text-petrol" aria-hidden />{e.going + (going ? 1 : 0)} participanți</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <button onClick={() => toggle(e.id)} disabled={!hydrated} aria-pressed={going} className={cn("btn !min-h-11", going ? "btn-petrol" : "btn-primary")}>
            {going ? <><Check className="size-4" aria-hidden />Participi</> : "Particip"}
          </button>
          <button onClick={() => downloadIcs(e)} className="btn btn-ghost !min-h-11"><CalendarPlus className="size-4" aria-hidden />Adaugă în calendar</button>
        </div>
      </div>
    </article>
  );
}

const days = ["L", "Ma", "Mi", "J", "V", "S", "D"];

export function EventsCalendar() {
  const events = useMemo(() => getEvents(), []);
  const [month, setMonth] = useState(events[0].start.slice(0, 7));
  const [y, m] = month.split("-").map(Number);
  const first = new Date(y, m - 1, 1);
  const offset = (first.getDay() + 6) % 7;
  const count = new Date(y, m, 0).getDate();
  const shift = (d: number) => { const n = new Date(y, m - 1 + d, 1); setMonth(`${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}`); };
  const byDay = (d: number) => events.filter((e) => e.start.startsWith(`${month}-${String(d).padStart(2, "0")}`));
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between">
        <button onClick={() => shift(-1)} className="grid size-10 place-items-center rounded-full border border-linie" aria-label="Luna anterioară"><ChevronLeft className="size-5" aria-hidden /></button>
        <h2 className="h3 text-lg capitalize text-petrol" aria-live="polite">{fmtMonth(month)}</h2>
        <button onClick={() => shift(1)} className="grid size-10 place-items-center rounded-full border border-linie" aria-label="Luna următoare"><ChevronRight className="size-5" aria-hidden /></button>
      </div>
      <table className="mt-4 w-full table-fixed text-center text-sm">
        <caption className="sr-only">Calendarul evenimentelor pentru {fmtMonth(month)}</caption>
        <thead><tr>{days.map((d) => <th key={d} scope="col" className="pb-2 font-semibold text-ardezie">{d}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: Math.ceil((offset + count) / 7) }, (_, w) => (
            <tr key={w}>
              {Array.from({ length: 7 }, (_, d) => {
                const day = w * 7 + d - offset + 1;
                if (day < 1 || day > count) return <td key={d} />;
                const ev = byDay(day);
                return (
                  <td key={d} className="p-0.5">
                    {ev.length ? (
                      <a href={`#${ev[0].id}`} className="grid aspect-square place-items-center rounded-xl bg-tera-d font-bold text-white hover:bg-tera" title={ev.map((e) => e.title).join(", ")}>
                        {day}<span className="sr-only">: {ev.map((e) => e.title).join(", ")}</span>
                      </a>
                    ) : <span className="grid aspect-square place-items-center rounded-xl text-ink">{day}</span>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 flex items-center gap-2 text-sm text-ardezie"><span className="size-3 rounded bg-tera-d" aria-hidden />Zi cu eveniment</p>
    </div>
  );
}
