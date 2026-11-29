"use client";
import Link from "next/link";
import { Bell, Heart, Lightbulb, LogIn, LogOut, RotateCcw, CalendarCheck } from "lucide-react";
import { useApp } from "@/lib/store";
import { useIdeas, useAnnouncements } from "@/data/hooks";
import { announcementTypes } from "@/content/site";
import type { AnnouncementType } from "@/content/types";
import { events } from "@/content/events";
import { StatusPill, DemoTag } from "@/components/ui";
import { ideaHref } from "@/components/map";
import { fmtDate } from "@/lib/utils";

export function Account() {
  const s = useApp();
  const ideas = useIdeas();
  const anns = useAnnouncements();
  if (!s.hydrated) return <div className="container-x py-20 text-ardezie">Se încarcă…</div>;

  if (!s.user) return (
    <div className="container-x max-w-lg py-14">
      <div className="card p-8 text-center">
        <LogIn className="mx-auto size-10 text-petrol" aria-hidden />
        <h2 className="h3 mt-4 text-2xl">Intră în contul tău</h2>
        <p className="mt-2 text-ardezie">În varianta reală, autentificarea se face simplu, cu numărul de telefon sau e-mail (cod de unică folosință).</p>
        <button className="btn btn-primary mt-6 w-full" onClick={() => s.login("Vizitator Demo")}>Intră ca demo</button>
        <p className="mt-3 text-sm text-ardezie">Demo: nu se cere nicio parolă și nu se trimite nimic.</p>
      </div>
    </div>
  );

  const mine = ideas.filter((i) => i.local);
  const voted = ideas.filter((i) => s.votes.includes(i.id));
  const going = events.filter((e) => s.attending.includes(e.id));
  const notifications = [
    ...mine.map((i) => ({ t: `Ideea ta „${i.title}” a fost primită. Nr. urmărire ${i.trackingCode}.`, d: i.date })),
    ...voted.filter((i) => i.status !== "vot" && i.status !== "noua").slice(0, 3).map((i) => ({ t: `O idee pe care o susții are status nou: ${i.title}.`, d: i.timeline?.at(-1)?.date ?? i.date })),
    ...anns.filter((a) => s.subscriptions.includes(a.type)).slice(0, 3).map((a) => ({ t: `Anunț nou (${announcementTypes[a.type]}): ${a.title}`, d: a.date })),
  ].sort((a, b) => b.d.localeCompare(a.d));

  const box = "card p-6";
  return (
    <div className="container-x py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-petrol font-display text-xl font-bold text-white" aria-hidden>{s.user.name[0]}</span>
          <div><p className="h3 text-2xl">Bună, {s.user.name.split(" ")[0]}!</p><p className="text-ardezie">Cont demo <DemoTag>doar vizual</DemoTag></p></div>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost" onClick={() => { if (confirm("Ștergi toate datele demo salvate în acest browser?")) s.resetDemo(); }}><RotateCcw className="size-4" aria-hidden />Resetează demo</button>
          <button className="btn btn-ghost" onClick={s.logout}><LogOut className="size-4" aria-hidden />Ieși</button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className={box} aria-labelledby="m1">
          <h2 id="m1" className="h3 flex items-center gap-2 text-lg text-petrol"><Lightbulb className="size-5" aria-hidden />Ideile mele ({mine.length})</h2>
          {mine.length ? <ul className="mt-3 divide-y divide-linie">{mine.map((i) => <li key={i.id} className="flex flex-wrap items-center gap-2 py-3"><Link className="font-semibold hover:underline" href={ideaHref(i)}>{i.title}</Link><StatusPill status={i.status} /></li>)}</ul>
            : <p className="mt-3 text-ardezie">Nu ai propus încă nicio idee. <Link href="/propune/" className="font-semibold text-petrol underline">Propune una</Link>.</p>}
        </section>
        <section className={box} aria-labelledby="m2">
          <h2 id="m2" className="h3 flex items-center gap-2 text-lg text-petrol"><Heart className="size-5" aria-hidden />Voturile mele ({voted.length})</h2>
          {voted.length ? <ul className="mt-3 divide-y divide-linie">{voted.map((i) => <li key={i.id} className="flex flex-wrap items-center gap-2 py-3"><Link className="font-semibold hover:underline" href={ideaHref(i)}>{i.title}</Link><span className="text-sm text-ardezie">{i.votes} voturi</span></li>)}</ul>
            : <p className="mt-3 text-ardezie">Încă nu ai susținut nicio idee. <Link href="/idei/" className="font-semibold text-petrol underline">Vezi ideile</Link>.</p>}
        </section>
        <section className={box} aria-labelledby="m3">
          <h2 id="m3" className="h3 flex items-center gap-2 text-lg text-petrol"><Bell className="size-5" aria-hidden />Notificări</h2>
          {notifications.length ? <ul className="mt-3 space-y-3">{notifications.map((n, k) => <li key={k} className="rounded-xl bg-crem p-3"><p>{n.t}</p><p className="text-sm text-ardezie">{fmtDate(n.d)}</p></li>)}</ul>
            : <p className="mt-3 text-ardezie">Nicio notificare. Votează, propune sau abonează-te la anunțuri ca să primești noutăți.</p>}
        </section>
        <section className={box} aria-labelledby="m4">
          <h2 id="m4" className="h3 text-lg text-petrol">Setări de abonare</h2>
          <ul className="mt-3 space-y-2">
            {(Object.keys(announcementTypes) as AnnouncementType[]).map((t) => (
              <li key={t}><label className="flex min-h-11 cursor-pointer items-center justify-between rounded-xl border border-linie px-3"><span>{announcementTypes[t]}</span><input type="checkbox" role="switch" checked={s.subscriptions.includes(t)} onChange={() => s.toggleSubscription(t)} className="size-5 accent-[#0f4c5c]" /></label></li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ardezie">Newsletter: {s.newsletter ?? "neabonat"}</p>
          {going.length > 0 && <p className="mt-4 flex items-center gap-2 font-medium"><CalendarCheck className="size-4 text-salvie-d" aria-hidden />Participi la {going.length} {going.length === 1 ? "eveniment" : "evenimente"}</p>}
        </section>
      </div>
    </div>
  );
}
