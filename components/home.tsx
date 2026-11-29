"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Megaphone, CheckCircle2, Users, Lightbulb, Heart, Mail, Check } from "lucide-react";
import { useIdeas, useStats, useAnnouncements, useReports } from "@/data/hooks";
import { sortIdeas } from "@/data";
import { IdeaCard } from "./ideas";
import { CountUp, Reveal } from "./motion";
import { DemoTag } from "./ui";
import { Map, ideaPoint, reportPoint } from "./map";
import { announcementTypes } from "@/content/site";
import { useApp } from "@/lib/store";
import { fmtDate } from "@/lib/utils";

export function LiveStats({ dark, strip }: { dark?: boolean; strip?: boolean }) {
  const s = useStats();
  const items = [
    { icon: Lightbulb, value: s.ideas, label: "idei propuse" },
    { icon: Heart, value: s.votes, label: "voturi" },
    { icon: CheckCircle2, value: s.solved, label: "probleme rezolvate" },
    { icon: Users, value: s.people, label: "locuitori implicați" },
  ];
  if (strip) return (
    <div>
      <dl className="grid grid-cols-2 gap-y-6 md:grid-cols-4">
        {items.map(({ value, label }, n) => (
          <div key={label} className={n % 2 ? "border-l border-linie pl-5 md:pl-8" : n ? "md:border-l md:border-linie md:pl-8" : ""}>
            <dd className="font-display text-4xl font-extrabold tracking-tight text-petrol md:text-5xl"><CountUp value={value} /></dd>
            <dt className="mt-1 text-ardezie">{label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-4"><DemoTag /></p>
    </div>
  );
  return (
    <div>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {items.map(({ icon: I, value, label }) => (
          <div key={label} className={dark ? "rounded-2xl border border-white/15 bg-white/5 p-4 md:p-5" : "card p-4 md:p-5"}>
            <I className={dark ? "size-5 text-tera" : "size-5 text-salvie-d"} aria-hidden />
            <dd className={`mt-2 font-display text-3xl font-extrabold md:text-4xl ${dark ? "text-white" : "text-petrol"}`}><CountUp value={value} /></dd>
            <dt className={dark ? "text-white/80" : "text-ardezie"}>{label}</dt>
          </div>
        ))}
      </dl>
      <p className="mt-3"><DemoTag /></p>
    </div>
  );
}

export function TopIdeas() {
  const ideas = useIdeas();
  const top = useMemo(() => sortIdeas(ideas.filter((i) => i.status !== "realizata" && i.status !== "respinsa"), "voturi").slice(0, 6), [ideas]);
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {top.map((i, n) => <Reveal key={i.id} delay={(n % 3) * 0.06}><IdeaCard idea={i} /></Reveal>)}
    </div>
  );
}

export function NewsStrip() {
  const list = useAnnouncements().slice(0, 4);
  return (
    <div className="no-scrollbar -mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
      {list.map((a) => (
        <Link key={a.id} href={`/anunturi/${a.id}/`} className={`relative min-w-[78%] snap-start border-t-[6px] bg-[#fbf9f4] p-5 pt-6 shadow-[2px_6px_14px_-4px_rgb(0_0_0/.18)] transition-transform hover:-translate-y-0.5 sm:min-w-[45%] md:min-w-0 ${a.priority === "urgent" ? "border-red-700" : a.priority === "important" ? "border-amber-500" : "border-petrol"}`}>
          <span aria-hidden className="absolute left-1/2 top-1.5 size-3.5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff9_0_18%,#2a2a2a_22%)] shadow-[0_2px_2px_rgb(0_0_0/.3)]" />
          <p className="mt-2 flex flex-wrap items-center gap-2 text-[0.8rem] font-semibold text-petrol">
            <Megaphone className="size-3.5" aria-hidden />{announcementTypes[a.type]}
            {a.priority === "urgent" && <span className="rounded-full bg-red-700 px-2 text-[0.7rem] text-white">Urgent</span>}
            {a.priority === "important" && <span className="rounded-full bg-amber-100 px-2 text-[0.7rem] text-amber-900">Important</span>}
          </p>
          <p className="h3 mt-2 line-clamp-3 text-[1.05rem]">{a.title}</p>
          <p className="mt-2 text-sm text-ardezie">{fmtDate(a.date)}</p>
        </Link>
      ))}
    </div>
  );
}

export function MapPreview() {
  const ideas = useIdeas();
  const reports = useReports();
  const points = useMemo(() => [...ideas.map(ideaPoint), ...reports.filter((r) => r.status !== "rezolvata").map(reportPoint)], [ideas, reports]);
  return <Map points={points} className="h-[360px] md:h-[460px]" label="Hartă cu ideile și problemele raportate în Tecuci" />;
}

export function Newsletter() {
  const saved = useApp((s) => s.newsletter);
  const setNewsletter = useApp((s) => s.setNewsletter);
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { setErr("Scrie o adresă de e-mail validă, de exemplu nume@exemplu.ro."); return; }
    setErr(""); setNewsletter(email);
  };
  if (saved) return (
    <p className="flex items-center gap-2 rounded-2xl bg-white/10 p-4 font-medium text-white" role="status">
      <Check className="size-5 text-tera" aria-hidden />Gata! Te-ai abonat cu {saved}. (demo — salvat doar în browser)
    </p>
  );
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="flex-1">
        <label htmlFor="nl-email" className="sr-only">Adresa de e-mail</label>
        <input id="nl-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Adresa ta de e-mail"
          className="field !border-white/30" aria-invalid={!!err} aria-describedby={err ? "nl-err" : undefined} />
        {err && <p id="nl-err" className="mt-2 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-red-800">{err}</p>}
      </div>
      <button className="btn btn-primary"><Mail className="size-4" aria-hidden />Mă abonez</button>
    </form>
  );
}

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="inline-flex items-center gap-1.5 font-semibold text-petrol hover:underline">{children}<ArrowRight className="size-4" aria-hidden /></Link>;
}
