"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Check, Inbox, Landmark, Megaphone, Wrench, ShieldAlert, Search } from "lucide-react";
import { useApp } from "@/lib/store";
import { useIdeas, useReports } from "@/data/hooks";
import { announcementTypes, reportStatuses, reportTypes, statuses, zones, zoneById } from "@/content/site";
import type { AnnouncementType, IdeaStatus, ReportStatus, ZoneId } from "@/content/types";
import { CategoryBadge, StatusPill, ReportPill } from "@/components/ui";
import { ideaHref } from "@/components/map";
import { cn, fmtDate } from "@/lib/utils";

const tabs = [
  { id: "moderare", label: "Idei de moderat", icon: Inbox },
  { id: "status", label: "Status și răspuns", icon: Landmark },
  { id: "sesizari", label: "Sesizări", icon: Wrench },
  { id: "anunt", label: "Publică anunț", icon: Megaphone },
] as const;
type Tab = (typeof tabs)[number]["id"];

const today = () => new Date().toISOString().slice(0, 10);

export function AdminPanel() {
  const [tab, setTab] = useState<Tab>("moderare");
  const [toast, setToast] = useState("");
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 3500); };
  return (
    <div className="container-x py-8">
      <div className="mb-6 flex items-start gap-3 rounded-2xl border-2 border-dashed border-amber-400 bg-amber-50 p-4 text-amber-950">
        <ShieldAlert className="mt-0.5 size-5 shrink-0" aria-hidden />
        <p><strong>Demo — interfață de administrare.</strong> Așa ar lucra echipa primăriei. Toate acțiunile se salvează doar în acest browser și apar imediat pe site (statusuri, răspunsuri, anunțuri).</p>
      </div>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="tablist" aria-label="Secțiuni panou">
        {tabs.map((t) => (
          <button key={t.id} role="tab" id={"tab-" + t.id} aria-selected={tab === t.id} aria-controls={"panel-" + t.id} onClick={() => setTab(t.id)}
            className={cn("inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 font-semibold", tab === t.id ? "border-petrol bg-petrol text-white" : "border-linie bg-white text-petrol")}>
            <t.icon className="size-4" aria-hidden />{t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={"panel-" + tab} aria-labelledby={"tab-" + tab} className="mt-6">
        {tab === "moderare" && <Moderation flash={flash} />}
        {tab === "status" && <StatusEditor flash={flash} />}
        {tab === "sesizari" && <Reports flash={flash} />}
        {tab === "anunt" && <NewAnnouncement flash={flash} />}
      </div>
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center xl:bottom-8">
        {toast && <p className="pointer-events-auto flex items-center gap-2 rounded-full bg-petrol-2 px-5 py-3 font-medium text-white shadow-xl"><Check className="size-4" aria-hidden />{toast}</p>}
      </div>
    </div>
  );
}

function Moderation({ flash }: { flash: (t: string) => void }) {
  const ideas = useIdeas();
  const change = useApp((s) => s.changeStatus);
  const pending = ideas.filter((i) => i.status === "noua");
  return (
    <div>
      <p className="mb-4 text-ardezie">{pending.length} idei noi așteaptă verificarea. Propune o idee nouă din formular ca s-o vezi aici.</p>
      <ul className="space-y-4">
        {pending.map((i) => (
          <li key={i.id} className="card p-5">
            <div className="flex flex-wrap items-center gap-2"><CategoryBadge id={i.category} /><StatusPill status={i.status} /><span className="text-sm text-ardezie">{i.author} · {fmtDate(i.date, true)} · {zoneById[i.zone].label}</span></div>
            <h2 className="h3 mt-2 text-lg"><Link href={ideaHref(i)} className="hover:underline">{i.title}</Link></h2>
            <p className="mt-1 text-ardezie">{i.problem}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <button className="btn btn-petrol !min-h-11" onClick={() => { change(i.id, { status: "vot", note: "Ideea respectă regulile și a fost publicată pentru vot.", date: today() }); flash("Ideea a fost publicată pentru vot"); }}>
                <Check className="size-4" aria-hidden />Aprobă pentru vot
              </button>
              <button className="btn btn-ghost !min-h-11" onClick={() => { change(i.id, { status: "respinsa", note: "Ideea nu respectă regulile comunității sau dublează o idee existentă.", date: today() }); flash("Ideea a fost respinsă"); }}>Respinge</button>
            </div>
          </li>
        ))}
        {!pending.length && <li className="card p-8 text-center text-ardezie">Nicio idee de moderat. Totul e la zi.</li>}
      </ul>
    </div>
  );
}

function StatusEditor({ flash }: { flash: (t: string) => void }) {
  const ideas = useIdeas();
  const change = useApp((s) => s.changeStatus);
  const setResponse = useApp((s) => s.setResponse);
  const [q, setQ] = useState("");
  const [id, setId] = useState("");
  const list = useMemo(() => ideas.filter((i) => i.title.toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.votes - a.votes), [ideas, q]);
  const idea = ideas.find((i) => i.id === id) ?? list[0];
  const [status, setStatus] = useState<IdeaStatus | "">("");
  const [note, setNote] = useState("");
  const [resp, setResp] = useState("");
  const [err, setErr] = useState("");
  if (!idea) return null;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!status && !resp.trim()) { setErr("Alege un status nou sau scrie un răspuns oficial."); return; }
    setErr("");
    if (status) change(idea.id, { status, note: note.trim() || `Status actualizat: ${statuses.find((s) => s.id === status)!.label}.`, date: today() });
    if (resp.trim()) setResponse(idea.id, resp.trim());
    setStatus(""); setNote(""); setResp("");
    flash("Modificările au fost publicate pe pagina ideii");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <div className="card p-4">
        <label htmlFor="a-q" className="label text-sm">Caută o idee</label>
        <div className="relative"><Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-ardezie" aria-hidden /><input id="a-q" className="field !pl-9" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <ul className="mt-3 max-h-[28rem] space-y-1 overflow-y-auto" aria-label="Idei">
          {list.map((i) => (
            <li key={i.id}><button onClick={() => { setId(i.id); setErr(""); }} aria-current={idea.id === i.id} className={cn("w-full rounded-xl px-3 py-2 text-left", idea.id === i.id ? "bg-petrol-50" : "hover:bg-crem")}>
              <span className="block font-semibold leading-snug">{i.title}</span><span className="text-sm text-ardezie">{i.votes} voturi · {statuses.find((s) => s.id === i.status)!.label}</span>
            </button></li>
          ))}
        </ul>
      </div>
      <form onSubmit={save} noValidate className="card space-y-5 p-6">
        <div><div className="flex flex-wrap gap-2"><CategoryBadge id={idea.category} /><StatusPill status={idea.status} /></div><h3 className="h3 mt-2 text-xl">{idea.title}</h3><p className="text-sm text-ardezie">{idea.votes} voturi · <Link href={ideaHref(idea)} className="font-semibold text-petrol underline">deschide pagina ideii</Link></p></div>
        <div><label htmlFor="a-st" className="label">Status nou</label>
          <select id="a-st" className="field" value={status} onChange={(e) => setStatus(e.target.value as IdeaStatus)}><option value="">Fără schimbare</option>{statuses.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}</select></div>
        <div><label htmlFor="a-note" className="label">Notă pentru cronologie</label><input id="a-note" className="field" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: Echipa tehnică a făcut o vizită pe teren." /></div>
        <div><label htmlFor="a-resp" className="label">Răspuns oficial</label><textarea id="a-resp" rows={4} className="field" value={resp} onChange={(e) => setResp(e.target.value)} placeholder="Răspunsul primăriei, publicat pe pagina ideii." aria-invalid={!!err} aria-describedby={err ? "a-err" : undefined} /></div>
        {err && <p id="a-err" className="err" role="alert">{err}</p>}
        <button className="btn btn-primary">Publică modificările</button>
      </form>
    </div>
  );
}

function Reports({ flash }: { flash: (t: string) => void }) {
  const reports = useReports();
  const set = useApp((s) => s.setReportStatus);
  const open = reports.filter((r) => r.status !== "rezolvata").concat(reports.filter((r) => r.status === "rezolvata").slice(0, 3));
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[40rem] text-left">
        <thead className="bg-crem text-sm text-ardezie"><tr><th scope="col" className="px-4 py-3">Nr.</th><th scope="col" className="px-4 py-3">Problemă</th><th scope="col" className="px-4 py-3">Zonă</th><th scope="col" className="px-4 py-3">Status</th><th scope="col" className="px-4 py-3">Schimbă</th></tr></thead>
        <tbody>
          {open.map((r) => (
            <tr key={r.id} className="border-t border-linie">
              <td className="px-4 py-3 font-semibold">{r.id}</td>
              <td className="px-4 py-3"><span className="font-semibold">{reportTypes[r.type].label}</span><br /><span className="text-sm text-ardezie">{r.description}</span></td>
              <td className="px-4 py-3">{zoneById[r.zone].label}</td>
              <td className="px-4 py-3"><ReportPill status={r.status} /></td>
              <td className="px-4 py-3">
                <label className="sr-only" htmlFor={"rs-" + r.id}>Status pentru {r.id}</label>
                <select id={"rs-" + r.id} className="field !min-h-10 !py-1.5" value={r.status} onChange={(e) => { set(r.id, e.target.value as ReportStatus); flash(`${r.id}: ${reportStatuses[e.target.value as ReportStatus].label}`); }}>
                  {(Object.keys(reportStatuses) as ReportStatus[]).map((s) => <option key={s} value={s}>{reportStatuses[s].label}</option>)}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NewAnnouncement({ flash }: { flash: (t: string) => void }) {
  const add = useApp((s) => s.addAnnouncement);
  const [f, setF] = useState({ title: "", excerpt: "", type: "lucrari" as AnnouncementType, priority: "" as "" | "important" | "urgent", zone: "" as ZoneId | "" });
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (f.title.trim().length < 8) { setErr("Titlul trebuie să aibă cel puțin 8 caractere."); document.getElementById("an-t")?.focus(); return; }
    setErr("");
    add({ id: "local-a-" + Date.now(), title: f.title.trim(), excerpt: f.excerpt.trim() || f.title.trim(), body: [f.excerpt.trim()], type: f.type, date: today(), priority: f.priority || undefined, zone: f.zone || undefined, local: true });
    setF({ ...f, title: "", excerpt: "" });
    flash(f.priority === "urgent" ? "Anunț publicat. Apare și ca alertă în header." : "Anunțul a fost publicat");
  };
  return (
    <form onSubmit={submit} noValidate className="card max-w-2xl space-y-5 p-6">
      <div><label htmlFor="an-t" className="label">Titlu</label><input id="an-t" className="field" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} aria-invalid={!!err} aria-describedby={err ? "an-e" : undefined} />{err && <p id="an-e" className="err" role="alert">{err}</p>}</div>
      <div><label htmlFor="an-x" className="label">Text scurt</label><textarea id="an-x" rows={3} className="field" value={f.excerpt} onChange={(e) => setF({ ...f, excerpt: e.target.value })} /></div>
      <div className="grid gap-4 sm:grid-cols-3">
        <div><label htmlFor="an-ty" className="label">Tip</label><select id="an-ty" className="field" value={f.type} onChange={(e) => setF({ ...f, type: e.target.value as AnnouncementType })}>{(Object.keys(announcementTypes) as AnnouncementType[]).map((t) => <option key={t} value={t}>{announcementTypes[t]}</option>)}</select></div>
        <div><label htmlFor="an-p" className="label">Prioritate</label><select id="an-p" className="field" value={f.priority} onChange={(e) => setF({ ...f, priority: e.target.value as typeof f.priority })}><option value="">Normală</option><option value="important">Important</option><option value="urgent">Urgent</option></select></div>
        <div><label htmlFor="an-z" className="label">Zonă</label><select id="an-z" className="field" value={f.zone} onChange={(e) => setF({ ...f, zone: e.target.value as ZoneId })}><option value="">Tot orașul</option>{zones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}</select></div>
      </div>
      <button className="btn btn-primary"><Megaphone className="size-4" aria-hidden />Publică anunțul</button>
    </form>
  );
}
