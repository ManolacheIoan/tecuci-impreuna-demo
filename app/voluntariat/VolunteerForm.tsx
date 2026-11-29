"use client";
import { useState } from "react";
import { HandHeart } from "lucide-react";
import { useApp } from "@/lib/store";
import { Field, SuccessMark, describedBy } from "@/components/form";
import { cn } from "@/lib/utils";

const areas = ["Curățenie și plantări", "Ajutor pentru vârstnici", "Evenimente și festivaluri", "Activități cu copiii", "Sport", "Animale fără stăpân", "Digital (ateliere, IT)", "Fotografie și comunicare"];
const avail = ["În timpul săptămânii", "Seara", "Sâmbăta", "Duminica", "Doar la evenimente mari"];

export function VolunteerForm() {
  const saved = useApp((s) => s.volunteer);
  const setVolunteer = useApp((s) => s.setVolunteer);
  const [name, setName] = useState("");
  const [sel, setSel] = useState<string[]>([]);
  const [av, setAv] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const toggle = (arr: string[], set: (v: string[]) => void, v: string) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  if (saved) return (
    <div className="card p-8 text-center" role="status">
      <SuccessMark />
      <h2 className="h3 mt-5 text-2xl text-petrol">Mulțumim, {saved.name}!</h2>
      <p className="mt-2 text-ardezie">Te anunțăm când apare o acțiune potrivită pentru tine: {saved.areas.join(", ").toLowerCase()}.</p>
      <p className="mt-2 text-sm text-ardezie">Demo — salvat doar în acest browser.</p>
      <button className="btn btn-ghost mt-6" onClick={() => setVolunteer(null)}>Modifică răspunsurile</button>
    </div>
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (name.trim().length < 2) er.vname = "Scrie prenumele tău.";
    if (!sel.length) er.areas = "Alege cel puțin un domeniu.";
    if (!av.length) er.avail = "Alege când ești disponibil.";
    setErrors(er);
    if (Object.keys(er).length) { document.getElementById(Object.keys(er)[0] === "vname" ? "vname" : Object.keys(er)[0] + "-0")?.focus(); return; }
    setVolunteer({ name: name.trim(), areas: sel, availability: av, date: new Date().toISOString() });
  };
  const chip = (on: boolean) => cn("flex min-h-11 cursor-pointer items-center gap-2 rounded-full border-2 px-4 font-medium has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-tera-d", on ? "border-salvie-d bg-salvie-50 text-salvie-d" : "border-linie bg-white");

  return (
    <form onSubmit={submit} noValidate className="card space-y-6 p-6 md:p-8">
      <h2 className="h3 flex items-center gap-2 text-2xl text-petrol"><HandHeart className="size-6 text-tera-d" aria-hidden />Vreau să ajut</h2>
      <Field id="vname" label="Prenumele tău" error={errors.vname}>
        <input id="vname" className="field" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.vname} aria-describedby={describedBy("vname", undefined, errors.vname)} />
      </Field>
      <fieldset aria-describedby={errors.areas ? "areas-e" : undefined}>
        <legend className="label">Ce te interesează?</legend>
        <div className="flex flex-wrap gap-2">
          {areas.map((a, i) => <label key={a} className={chip(sel.includes(a))}><input id={"areas-" + i} type="checkbox" className="sr-only" checked={sel.includes(a)} onChange={() => toggle(sel, setSel, a)} />{a}</label>)}
        </div>
        {errors.areas && <p id="areas-e" className="err" role="alert">{errors.areas}</p>}
      </fieldset>
      <fieldset aria-describedby={errors.avail ? "avail-e" : undefined}>
        <legend className="label">Când ești disponibil?</legend>
        <div className="flex flex-wrap gap-2">
          {avail.map((a, i) => <label key={a} className={chip(av.includes(a))}><input id={"avail-" + i} type="checkbox" className="sr-only" checked={av.includes(a)} onChange={() => toggle(av, setAv, a)} />{a}</label>)}
        </div>
        {errors.avail && <p id="avail-e" className="err" role="alert">{errors.avail}</p>}
      </fieldset>
      <button className="btn btn-primary w-full sm:w-auto">Mă înscriu ca voluntar</button>
    </form>
  );
}
