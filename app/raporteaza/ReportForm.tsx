"use client";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Send } from "lucide-react";
import { reportTypes, zones, zoneById } from "@/content/site";
import type { Report, ReportType, ZoneId } from "@/content/types";
import { submitReport } from "@/data";
import { Map } from "@/components/map";
import { Field, PhotoPicker, SuccessMark, describedBy } from "@/components/form";
import { icons } from "@/components/ui";
import { cn } from "@/lib/utils";

const nearest = (lat: number, lng: number) =>
  zones.reduce((b, z) => { const d = (z.center[0] - lat) ** 2 + (z.center[1] - lng) ** 2; return d < b.d ? { id: z.id, d } : b; }, { id: "centru" as ZoneId, d: Infinity }).id;

export function ReportForm() {
  const [type, setType] = useState<ReportType | "">("");
  const [point, setPoint] = useState<[number, number] | null>(null);
  const [zone, setZone] = useState<ZoneId | "">("");
  const [desc, setDesc] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Report | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!type) er.type = "Alege tipul problemei.";
    if (!point && !zone) er.zone = "Alege locul pe hartă sau zona din listă.";
    if (desc.trim().length < 10) er.desc = "Descrie problema în cel puțin 10 caractere.";
    setErrors(er);
    if (Object.keys(er).length) { document.getElementById(Object.keys(er)[0] === "type" ? "t-groapa" : Object.keys(er)[0])?.focus(); return; }
    const z = (zone || nearest(...point!)) as ZoneId;
    const c = zoneById[z].center;
    setDone(submitReport({ type: type as ReportType, description: desc.trim(), zone: z, lat: point?.[0] ?? c[0], lng: point?.[1] ?? c[1] }));
    window.scrollTo({ top: 0 });
  };

  if (done) return (
    <div className="card mx-auto max-w-xl p-8 text-center md:p-12" role="status">
      <SuccessMark />
      <h2 className="h2 mt-6 text-petrol">Am primit sesizarea ta</h2>
      <p className="mt-3 text-lg text-ardezie">Numărul sesizării este <strong className="text-ink">{done.id}</strong>. O poți urmări pe pagina „Probleme raportate”.</p>
      <p className="mt-2 text-sm text-ardezie">Demo: salvată doar în acest browser.</p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href="/probleme/" className="btn btn-primary">Vezi problemele raportate</Link>
        <button onClick={() => { setDone(null); setType(""); setPoint(null); setZone(""); setDesc(""); setPhoto(null); }} className="btn btn-ghost">Raportează altceva</button>
      </div>
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="mx-auto max-w-3xl space-y-8">
      <fieldset className="card p-6 md:p-8">
        <legend className="sr-only">1. Ce problemă ai observat?</legend>
        <p className="h3 text-xl text-petrol" aria-hidden>1. Ce problemă ai observat?</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(Object.keys(reportTypes) as ReportType[]).map((t) => {
            const I = icons[reportTypes[t].icon];
            return (
              <label key={t} className={cn("flex min-h-20 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 p-3 text-center text-[0.95rem] font-semibold has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-tera-d", type === t ? "border-petrol bg-petrol-50 text-petrol" : "border-linie bg-white hover:border-[#c9c1b4]")}>
                <input type="radio" name="type" id={"t-" + t} className="sr-only" checked={type === t} onChange={() => setType(t)} aria-describedby={errors.type ? "type-e" : undefined} />
                <I className="size-6" aria-hidden />{reportTypes[t].label}
              </label>
            );
          })}
        </div>
        {errors.type && <p id="type-e" className="err" role="alert">{errors.type}</p>}
      </fieldset>

      <section className="card space-y-4 p-6 md:p-8" aria-labelledby="r2">
        <h2 id="r2" className="h3 text-xl text-petrol">2. Unde?</h2>
        <p className="text-ardezie">Atinge harta în locul exact. Cu tastatura: mută harta cu săgețile și apasă Enter.</p>
        <div className="overflow-hidden rounded-[1.25rem] border border-linie">
          <Map onPick={(a, b) => { setPoint([a, b]); setZone(nearest(a, b)); }} picked={point} className="h-72" label="Hartă pentru alegerea locului problemei. Apasă Enter pentru a alege centrul hărții." />
        </div>
        <p className="flex items-center gap-2 text-[0.95rem]" aria-live="polite"><MapPin className="size-4 text-tera-d" aria-hidden />{point ? `Loc ales: ${point[0].toFixed(4)}, ${point[1].toFixed(4)}` : "Niciun loc ales încă."}</p>
        <Field id="zone" label="Zona" error={errors.zone}>
          <select id="zone" className="field" value={zone} onChange={(e) => setZone(e.target.value as ZoneId)} aria-invalid={!!errors.zone} aria-describedby={describedBy("zone", undefined, errors.zone)}>
            <option value="">Alege zona</option>{zones.map((z) => <option key={z.id} value={z.id}>{z.label}</option>)}
          </select>
        </Field>
      </section>

      <section className="card space-y-5 p-6 md:p-8" aria-labelledby="r3">
        <h2 id="r3" className="h3 text-xl text-petrol">3. Descriere și poză</h2>
        <Field id="desc" label="Descrie pe scurt problema" hint="Exemplu: „Groapă mare lângă trecerea de pietoni, se adună apă.”" error={errors.desc}>
          <textarea id="desc" rows={3} className="field" value={desc} onChange={(e) => setDesc(e.target.value)} aria-invalid={!!errors.desc} aria-describedby={describedBy("desc", "x", errors.desc)} />
        </Field>
        <div><p className="label">Poză <span className="font-normal text-ardezie">(opțional)</span></p><PhotoPicker id="r-photo" value={photo} onChange={setPhoto} /></div>
      </section>

      <button className="btn btn-primary w-full !min-h-14 text-lg"><Send className="size-5" aria-hidden />Trimite sesizarea</button>
    </form>
  );
}
