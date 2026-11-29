"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Lightbulb, MapPin, Send } from "lucide-react";
import { categories, site, zones, zoneById } from "@/content/site";
import type { CategoryId, Idea, ZoneId } from "@/content/types";
import { proposeIdea } from "@/data";
import { Map } from "@/components/map";
import { Field, PhotoPicker, Stepper, SuccessMark, describedBy } from "@/components/form";
import { CategoryBadge, CategoryIcon, StatusPill } from "@/components/ui";
import { IdeaArt } from "@/components/art";
import { cn } from "@/lib/utils";

const steps = ["Titlu și categorie", "Descriere", "Locație", "Poză", "Contact", "Previzualizare"];

/** Găsește zona cea mai apropiată de punctul ales (aproximativ). */
function nearestZone(lat: number, lng: number): ZoneId {
  return zones.reduce((best, z) => {
    const d = (z.center[0] - lat) ** 2 + (z.center[1] - lng) ** 2;
    return d < best.d ? { id: z.id, d } : best;
  }, { id: "centru" as ZoneId, d: Infinity }).id;
}

export function ProposeForm() {
  const [step, setStep] = useState(0);
  const [f, setF] = useState({ title: "", category: "" as CategoryId | "", problem: "", solution: "", beneficiaries: "", zone: "" as ZoneId | "", name: "", email: "", phone: "", gdpr: false });
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("titlu");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (t) setF((x) => ({ ...x, title: t.slice(0, 90) }));
  }, []);
  const [point, setPoint] = useState<[number, number] | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Idea | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const set = (k: keyof typeof f, v: string | boolean) => setF((p) => ({ ...p, [k]: v }));

  const validate = (s: number) => {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (f.title.trim().length < 10) e.title = "Titlul trebuie să aibă cel puțin 10 caractere. Spune pe scurt ce propui.";
      if (!f.category) e.category = "Alege o categorie.";
    }
    if (s === 1) {
      if (f.problem.trim().length < 20) e.problem = "Descrie problema în cel puțin 20 de caractere.";
      if (f.solution.trim().length < 20) e.solution = "Descrie soluția în cel puțin 20 de caractere.";
    }
    if (s === 2 && !point && !f.zone) e.zone = "Alege un loc pe hartă sau selectează zona din listă.";
    if (s === 4) {
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Adresa de e-mail nu pare corectă.";
      if (!f.gdpr) e.gdpr = "Pentru a trimite ideea, trebuie să fii de acord cu prelucrarea datelor.";
    }
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => (document.getElementById(Object.keys(e)[0] === "category" ? "cat-" + categories[0].id : Object.keys(e)[0]) as HTMLElement | null)?.focus());
    }
    return !Object.keys(e).length;
  };
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => { top.current?.scrollIntoView({ block: "start" }); top.current?.focus(); }); };
  const next = () => { if (validate(step)) go(step + 1); };

  const submit = () => {
    if (!validate(4)) { go(4); return; }
    const zone = (f.zone || (point ? nearestZone(...point) : "centru")) as ZoneId;
    const center = zoneById[zone].center;
    const idea = proposeIdea({
      title: f.title.trim(), summary: f.solution.trim().slice(0, 140), problem: f.problem.trim(), solution: f.solution.trim(),
      beneficiaries: f.beneficiaries.trim() || "Locuitorii din zonă.", category: f.category as CategoryId, zone,
      author: f.name.trim() ? f.name.trim().split(" ")[0] + (f.name.trim().split(" ")[1] ? " " + f.name.trim().split(" ")[1][0] + "." : "") : "Locuitor anonim",
      lat: point?.[0] ?? center[0], lng: point?.[1] ?? center[1], contactName: f.name.trim() || undefined,
    });
    setDone(idea);
    requestAnimationFrame(() => top.current?.focus());
  };

  if (done) return (
    <div ref={top} tabIndex={-1} className="card mx-auto max-w-xl p-8 text-center outline-none md:p-12" role="status">
      <SuccessMark />
      <h2 className="h2 mt-6 text-petrol">Mulțumim! Ideea ta a fost trimisă.</h2>
      <p className="mt-3 text-lg text-ardezie">Apare în listă cu statusul „Nouă”. După verificare, va fi publicată pentru vot.</p>
      <p className="mt-6 rounded-2xl bg-crem p-4">Numărul de urmărire:<br /><strong className="font-display text-2xl text-petrol">{done.trackingCode}</strong></p>
      <p className="mt-3 text-sm text-ardezie">Demo: ideea este salvată doar în acest browser.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href={`/idei/propusa/?id=${done.id}`} className="btn btn-primary">Vezi ideea ta</Link>
        <Link href="/idei/?sort=noi" className="btn btn-ghost">Vezi toate ideile</Link>
      </div>
    </div>
  );

  const cat = categories.find((c) => c.id === f.category);
  return (
    <div className="mx-auto max-w-3xl">
      <div ref={top} tabIndex={-1} className="scroll-mt-32 outline-none">
        <Stepper steps={steps} current={step} />
        <h2 className="h3 mt-6 text-2xl text-petrol">Pasul {step + 1} din {steps.length}: {steps[step]}</h2>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); if (step < 5) next(); else submit(); }} noValidate className="card mt-5 space-y-6 p-6 md:p-8">
        {step === 0 && (<>
          <Field id="title" label="Titlul ideii" hint="Scurt și clar. Exemplu: „Bănci noi în parcul din centru”." error={errors.title}>
            <input id="title" className="field" value={f.title} maxLength={90} onChange={(e) => set("title", e.target.value)} aria-invalid={!!errors.title} aria-describedby={describedBy("title", "x", errors.title)} />
          </Field>
          <fieldset>
            <legend className="label">Categoria</legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" role="radiogroup" aria-describedby={errors.category ? "category-e" : undefined}>
              {categories.map((c) => (
                <label key={c.id} className={cn("flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border-2 px-3 py-2 text-[0.95rem] font-medium has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-tera-d", f.category === c.id ? "bg-white" : "border-linie bg-white hover:border-[#c9c1b4]")}
                  style={f.category === c.id ? { borderColor: c.color, color: c.color, background: c.color + "10" } : undefined}>
                  <input type="radio" name="category" id={"cat-" + c.id} value={c.id} checked={f.category === c.id} onChange={() => set("category", c.id)} className="sr-only" />
                  <CategoryIcon id={c.id} className="size-4 shrink-0" />{c.label}
                </label>
              ))}
            </div>
            {errors.category && <p id="category-e" className="err" role="alert">{errors.category}</p>}
          </fieldset>
        </>)}

        {step === 1 && (<>
          <aside className="rounded-2xl bg-salvie-50 p-5">
            <p className="flex items-center gap-2 font-semibold text-salvie-d"><Lightbulb className="size-5" aria-hidden />Cum scrii o idee bună</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.97rem]">
              <li><strong>Problema:</strong> ce nu merge acum? Unde și când?</li>
              <li><strong>Soluția:</strong> ce anume propui, cât mai concret?</li>
              <li><strong>Cine beneficiază:</strong> cui îi va fi mai bine?</li>
            </ul>
          </aside>
          <Field id="problem" label="Care este problema?" error={errors.problem}>
            <textarea id="problem" rows={4} className="field" value={f.problem} onChange={(e) => set("problem", e.target.value)} aria-invalid={!!errors.problem} aria-describedby={describedBy("problem", undefined, errors.problem)} />
          </Field>
          <Field id="solution" label="Ce propui?" error={errors.solution}>
            <textarea id="solution" rows={4} className="field" value={f.solution} onChange={(e) => set("solution", e.target.value)} aria-invalid={!!errors.solution} aria-describedby={describedBy("solution", undefined, errors.solution)} />
          </Field>
          <Field id="beneficiaries" label="Cine beneficiază?" optional>
            <input id="beneficiaries" className="field" value={f.beneficiaries} onChange={(e) => set("beneficiaries", e.target.value)} />
          </Field>
        </>)}

        {step === 2 && (<>
          <p className="text-ardezie">Atinge harta în locul unde ar trebui realizată ideea. Cu tastatura: mută harta cu săgețile, apoi apasă Enter pentru a alege centrul ei. Sau alege zona din listă.</p>
          <div className="overflow-hidden rounded-[1.25rem] border border-linie">
            <Map onPick={(lat, lng) => { setPoint([lat, lng]); set("zone", nearestZone(lat, lng)); setErrors({}); }} picked={point} className="h-80" label="Hartă pentru alegerea locației ideii. Apasă Enter pentru a alege centrul hărții." />
          </div>
          <p className="flex items-center gap-2 text-[0.95rem]" aria-live="polite">
            <MapPin className="size-4 text-tera-d" aria-hidden />
            {point ? <>Loc ales: {point[0].toFixed(4)}, {point[1].toFixed(4)}{f.zone && <> · {zoneById[f.zone].label}</>}</> : "Niciun loc ales încă."}
          </p>
          <Field id="zone" label="Zona" hint="Zonele sunt orientative." error={errors.zone}>
            <select id="zone" className="field" value={f.zone} onChange={(e) => set("zone", e.target.value)} aria-invalid={!!errors.zone} aria-describedby={describedBy("zone", "x", errors.zone)}>
              <option value="">Alege zona</option>{zones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
            </select>
          </Field>
        </>)}

        {step === 3 && (<>
          <p className="text-ardezie">O poză ajută oamenii să înțeleagă ideea. Pasul este opțional.</p>
          <PhotoPicker id="photo" value={photo} onChange={setPhoto} />
        </>)}

        {step === 4 && (<>
          <p className="text-ardezie">Datele de contact sunt opționale și nu se publică. Pe platformă apare doar prenumele și inițiala numelui.</p>
          <Field id="name" label="Numele tău" optional><input id="name" className="field" autoComplete="name" value={f.name} onChange={(e) => set("name", e.target.value)} /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="email" label="E-mail" optional hint="Ca să te anunțăm când se schimbă statusul." error={errors.email}>
              <input id="email" type="email" className="field" autoComplete="email" value={f.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} aria-describedby={describedBy("email", "x", errors.email)} />
            </Field>
            <Field id="phone" label="Telefon" optional><input id="phone" type="tel" className="field" autoComplete="tel" value={f.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
          </div>
          <div>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-linie bg-crem/60 p-4">
              <input id="gdpr" type="checkbox" checked={f.gdpr} onChange={(e) => set("gdpr", e.target.checked)} className="mt-1 size-5 shrink-0 accent-[#0f4c5c]" aria-invalid={!!errors.gdpr} aria-describedby={errors.gdpr ? "gdpr-e" : undefined} />
              <span>Sunt de acord ca datele mele să fie prelucrate pentru analizarea ideii, conform <Link href="/confidentialitate/" className="font-semibold text-petrol underline">politicii de confidențialitate</Link>.</span>
            </label>
            {errors.gdpr && <p id="gdpr-e" className="err" role="alert">{errors.gdpr}</p>}
          </div>
        </>)}

        {step === 5 && cat && (
          <div className="overflow-hidden rounded-[1.25rem] border border-linie">
            {photo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={photo} alt="Poza ideii" className="aspect-[16/7] w-full object-cover" />
            ) : <IdeaArt category={cat.id} className="aspect-[16/7]" />}
            <div className="space-y-4 p-5">
              <div className="flex flex-wrap gap-2"><CategoryBadge id={cat.id} /><StatusPill status="noua" /></div>
              <h3 className="h3 text-2xl">{f.title}</h3>
              <div><p className="font-semibold">Problema</p><p className="text-ardezie">{f.problem}</p></div>
              <div><p className="font-semibold">Soluția</p><p className="text-ardezie">{f.solution}</p></div>
              {f.beneficiaries && <div><p className="font-semibold">Cine beneficiază</p><p className="text-ardezie">{f.beneficiaries}</p></div>}
              <p className="text-sm text-ardezie">Zona: {f.zone ? zoneById[f.zone as ZoneId].label : "—"} · Autor: {f.name.trim() ? f.name.trim().split(" ")[0] : "Locuitor anonim"}</p>
            </div>
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 border-t border-linie pt-6 sm:flex-row sm:justify-between">
          {step > 0 ? <button type="button" onClick={() => go(step - 1)} className="btn btn-ghost"><ArrowLeft className="size-4" aria-hidden />Înapoi</button> : <span />}
          {step < 5
            ? <button className="btn btn-petrol">{step === 4 ? "Previzualizare" : step === 3 ? (photo ? "Continuă" : "Sari peste") : "Continuă"}<ArrowRight className="size-4" aria-hidden /></button>
            : <button className="btn btn-primary"><Send className="size-4" aria-hidden />Trimite ideea</button>}
        </div>
      </form>
      <p className="mt-4 text-center text-sm text-ardezie">Pragul pentru răspuns oficial: {site.threshold} de voturi <span className="demo-tag">[propunere]</span></p>
    </div>
  );
}
