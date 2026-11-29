"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, CalendarDays, Check, Copy, Globe, Landmark, MapPin, MessageCircle, Share2, UserRound, XCircle, Send } from "lucide-react";
import { useIdea, useIdeas } from "@/data/hooks";
import { addComment } from "@/data";
import { useApp } from "@/lib/store";
import { site, statusById, zoneById, categoryById } from "@/content/site";
import { CategoryBadge, DemoTag, Photo, StatusPill } from "./ui";
import { IdeaArt } from "./art";
import { IdeaCard, ThresholdBar, VoteButton } from "./ideas";
import { Map, ideaPoint } from "./map";
import { cn, fmtDate } from "@/lib/utils";
import type { ImageKey } from "@/content/images";

function Share({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => window.location.href;
  const b = "inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full border border-linie bg-white px-3 text-sm font-semibold text-petrol hover:border-petrol";
  return (
    <div>
      <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-ardezie"><Share2 className="size-4" aria-hidden />Distribuie</p>
      <div className="flex flex-wrap gap-2">
        <button className={b} onClick={async () => { try { await navigator.clipboard.writeText(url()); } catch { /* ignorat */ } setCopied(true); setTimeout(() => setCopied(false), 2000); }}>
          {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}{copied ? "Copiat" : "Copiază link"}
        </button>
        <button className={b} onClick={() => window.open("https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url()), "_blank", "noopener")}>
          <Globe className="size-4" aria-hidden />Facebook
        </button>
        <button className={b} onClick={() => window.open("https://wa.me/?text=" + encodeURIComponent(title + " " + url()), "_blank", "noopener")}>
          <MessageCircle className="size-4" aria-hidden />WhatsApp
        </button>
      </div>
      <span className="sr-only" aria-live="polite">{copied ? "Linkul a fost copiat" : ""}</span>
    </div>
  );
}

function Comments({ ideaId }: { ideaId: string }) {
  const idea = useIdea(ideaId)!;
  const user = useApp((s) => s.user);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [err, setErr] = useState<{ name?: string; text?: string }>({});
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const author = user?.name ?? name.trim();
    const er: typeof err = {};
    if (!author) er.name = "Scrie prenumele tău.";
    if (text.trim().length < 5) er.text = "Comentariul trebuie să aibă cel puțin 5 caractere.";
    setErr(er);
    if (Object.keys(er).length) return;
    const parts = author.split(" ");
    addComment(ideaId, parts.length > 1 ? `${parts[0]} ${parts[1][0]}.` : author, text.trim());
    setText(""); setSent(true);
  };
  const list = idea.comments ?? [];
  return (
    <section aria-labelledby="com-h" className="card p-6 md:p-8">
      <h2 id="com-h" className="h3 text-xl text-petrol">Comentarii ({list.length})</h2>
      <p className="mt-1 text-sm text-ardezie">Comentariile sunt moderate. Păstrăm un ton respectuos, fără politică și fără atacuri la persoană.</p>
      <ul className="mt-5 space-y-4">
        {list.map((c) => (
          <li key={c.id} className="flex gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-petrol-50 font-semibold text-petrol" aria-hidden>{c.author[0]}</span>
            <div className="min-w-0 flex-1 rounded-2xl bg-crem px-4 py-3">
              <p className="text-sm"><strong>{c.author}</strong> <span className="text-ardezie">· {fmtDate(c.date, true)}</span> {c.local ? <span className="demo-tag ml-1">salvat local</span> : <span className="demo-tag ml-1">demo</span>}</p>
              <p className="mt-1">{c.text}</p>
            </div>
          </li>
        ))}
        {!list.length && <li className="text-ardezie">Încă nu sunt comentarii. Fii primul care spune ce crede.</li>}
      </ul>
      <form onSubmit={submit} noValidate className="mt-6 space-y-3 border-t border-linie pt-6">
        {!user && (
          <div>
            <label htmlFor="c-name" className="label">Prenumele tău</label>
            <input id="c-name" className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" aria-invalid={!!err.name} aria-describedby={err.name ? "c-name-e" : undefined} />
            {err.name && <p id="c-name-e" className="err">{err.name}</p>}
          </div>
        )}
        <div>
          <label htmlFor="c-text" className="label">Comentariul tău</label>
          <textarea id="c-text" rows={3} className="field" value={text} onChange={(e) => setText(e.target.value)} maxLength={500} aria-invalid={!!err.text} aria-describedby={err.text ? "c-text-e" : "c-text-h"} />
          <p id="c-text-h" className="hint">Maxim 500 de caractere. Se salvează doar în acest browser (demo).</p>
          {err.text && <p id="c-text-e" className="err">{err.text}</p>}
        </div>
        <button className="btn btn-petrol"><Send className="size-4" aria-hidden />Trimite comentariul</button>
        {sent && <p className="text-sm font-medium text-salvie-d" role="status">Mulțumim! Comentariul tău a fost adăugat.</p>}
      </form>
    </section>
  );
}

export function IdeaDetail({ id }: { id: string }) {
  const idea = useIdea(id);
  const all = useIdeas();
  const similar = useMemo(() => idea ? all.filter((i) => i.id !== idea.id && (i.category === idea.category || i.zone === idea.zone)).sort((a, b) => (b.category === idea.category ? 1 : 0) - (a.category === idea.category ? 1 : 0) || b.votes - a.votes).slice(0, 3) : [], [all, idea]);
  const points = useMemo(() => (idea ? [ideaPoint(idea)] : []), [idea]);
  const hydrated = useApp((s) => s.hydrated);

  if (!idea) return (
    <div className="container-x py-20 text-center">
      <p className="h3 text-2xl">{hydrated ? "Ideea nu a fost găsită." : "Se încarcă ideea…"}</p>
      {hydrated && <Link href="/idei/" className="btn btn-ghost mt-6">Înapoi la idei</Link>}
    </div>
  );

  const analyzed = ["analizata", "aprobata", "lucru", "realizata", "respinsa"].includes(idea.status);
  const c = categoryById[idea.category];

  return (
    <article>
      <div className="border-b border-linie bg-gradient-to-b from-petrol-50 to-cald">
        <div className="container-x py-8 md:py-12">
          <Link href="/idei/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol hover:underline"><ArrowLeft className="size-4" aria-hidden />Toate ideile</Link>
          <div className="mt-4 flex flex-wrap items-center gap-2"><CategoryBadge id={idea.category} size="md" /><StatusPill status={idea.status} /><DemoTag /></div>
          <h1 className="h-display mt-4 max-w-4xl text-[2rem] text-petrol md:text-5xl">{idea.title}</h1>
          <p className="mt-4 max-w-3xl text-xl text-ardezie">{idea.summary}</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-ardezie">
            <span className="inline-flex items-center gap-1.5"><UserRound className="size-4" aria-hidden />Propusă de {idea.author}</span>
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4" aria-hidden />{fmtDate(idea.date)}</span>
            <span className="inline-flex items-center gap-1.5"><MapPin className="size-4" aria-hidden />{zoneById[idea.zone].label}</span>
            {idea.trackingCode && <span className="font-semibold text-ink">Nr. urmărire: {idea.trackingCode}</span>}
          </p>
        </div>
      </div>

      <div className="container-x grid gap-8 py-8 md:py-12 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-8">
          {idea.image ? <Photo k={idea.image as ImageKey} className="aspect-[16/8] rounded-[1.25rem]" priority sizes="(min-width:1024px) 60vw, 100vw" /> : <IdeaArt category={idea.category} className="aspect-[16/7] rounded-[1.25rem] border border-linie" />}

          <section className="card space-y-6 p-6 md:p-8">
            {[["Care este problema?", idea.problem], ["Ce propun", idea.solution], ["Cine beneficiază", idea.beneficiaries]].map(([h, t]) => (
              <div key={h}><h2 className="h3 text-lg" style={{ color: c.color }}>{h}</h2><p className="mt-1.5 text-[1.07rem]">{t}</p></div>
            ))}
          </section>

          {idea.status === "respinsa" && idea.rejectReason && (
            <section className="rounded-[1.25rem] border border-red-200 bg-red-50 p-6">
              <h2 className="h3 flex items-center gap-2 text-lg text-red-900"><XCircle className="size-5" aria-hidden />De ce a fost respinsă</h2>
              <p className="mt-2 text-red-950">{idea.rejectReason}</p>
            </section>
          )}

          {analyzed && (
            <section className="rounded-[1.25rem] border-2 border-petrol/20 bg-white p-6 md:p-8" aria-labelledby="rasp-h">
              <h2 id="rasp-h" className="h3 flex items-center gap-2 text-xl text-petrol"><Landmark className="size-5" aria-hidden />Răspunsul oficial al primăriei</h2>
              <p className="mt-3 text-[1.07rem]"><span className={idea.officialResponse?.startsWith("[") ? "tbd" : ""}>{idea.officialResponse ?? "[Răspunsul oficial al primăriei — de completat]"}</span></p>
              <p className="mt-3 text-sm text-ardezie">{site.cityHall} · <DemoTag>placeholder</DemoTag></p>
              {idea.budget && (
                <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-crem p-3"><dt className="text-sm text-ardezie">Buget estimat</dt><dd className="font-semibold"><span className="tbd">{idea.budget}</span></dd></div>
                  <div className="rounded-xl bg-crem p-3"><dt className="text-sm text-ardezie">Termen estimat</dt><dd className="font-semibold">{idea.deadline ? idea.deadline.split("-").reverse().join(".") : "—"} <span className="demo-tag">demo</span></dd></div>
                  <div className="rounded-xl bg-crem p-3"><dt className="text-sm text-ardezie">Progres</dt><dd className="font-semibold">{idea.progress ?? 0}%</dd></div>
                </dl>
              )}
            </section>
          )}

          <section className="card p-6 md:p-8" aria-labelledby="tl-h">
            <h2 id="tl-h" className="h3 text-xl text-petrol">Cronologia ideii</h2>
            <ol className="relative mt-6 space-y-6 border-l-2 border-linie pl-7">
              {idea.timeline!.map((t, n) => {
                const last = n === idea.timeline!.length - 1;
                return (
                  <li key={n} className="relative">
                    <span className={cn("absolute -left-[2.3rem] top-0.5 grid size-6 place-items-center rounded-full border-2 border-white", last ? "bg-tera-d" : "bg-salvie-d")} aria-hidden>
                      <Check className="size-3.5 text-white" />
                    </span>
                    <p className="flex flex-wrap items-center gap-2"><strong>{statusById[t.status].label}</strong><span className="text-sm text-ardezie">{fmtDate(t.date)}</span>{t.byCityHall && <span className="demo-tag">actualizare primărie · demo</span>}</p>
                    <p className="mt-1 text-ardezie">{t.note}</p>
                  </li>
                );
              })}
            </ol>
          </section>

          <section aria-labelledby="loc-h">
            <h2 id="loc-h" className="h3 mb-3 text-xl text-petrol">Locația</h2>
            <div className="card overflow-hidden p-1.5"><Map points={points} cluster={false} center={[idea.lat, idea.lng]} zoom={16} className="h-72" label={`Locația ideii „${idea.title}” pe hartă`} /></div>
          </section>

          <Comments ideaId={idea.id} />
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="card space-y-5 p-6">
            <div>
              <p className="font-display text-4xl font-extrabold text-petrol tabular-nums">{idea.votes}</p>
              <p className="text-ardezie">locuitori susțin această idee</p>
            </div>
            <ThresholdBar votes={idea.votes} />
            <VoteButton idea={idea} size="lg" />
            <p className="text-sm text-ardezie">Votul se salvează doar în acest browser (demo). În varianta reală, fiecare persoană votează o singură dată.</p>
            <hr className="border-linie" />
            <Share title={idea.title} />
          </div>
        </aside>
      </div>

      {similar.length > 0 && (
        <section className="container-x pb-6">
          <h2 className="h2 mb-6 text-petrol">Idei asemănătoare</h2>
          <div className="grid gap-5 md:grid-cols-3">{similar.map((i) => <IdeaCard key={i.id} idea={i} />)}</div>
        </section>
      )}
    </article>
  );
}
