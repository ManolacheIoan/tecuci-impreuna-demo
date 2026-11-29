"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { Check, ImagePlus, X } from "lucide-react";
import { cn } from "@/lib/utils";

export function Field({ id, label, hint, error, children, optional }: { id: string; label: string; hint?: string; error?: string; children: React.ReactNode; optional?: boolean }) {
  return (
    <div>
      <label htmlFor={id} className="label">{label}{optional && <span className="ml-1 font-normal text-ardezie">(opțional)</span>}</label>
      {children}
      {hint && <p id={id + "-h"} className="hint mt-1">{hint}</p>}
      {error && <p id={id + "-e"} className="err" role="alert">{error}</p>}
    </div>
  );
}

export const describedBy = (id: string, hint?: string, error?: string) =>
  [hint && id + "-h", error && id + "-e"].filter(Boolean).join(" ") || undefined;

export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex items-center gap-1.5 sm:gap-2" aria-label="Pașii formularului">
      {steps.map((s, i) => (
        <li key={s} className="flex flex-1 flex-col gap-1.5" aria-current={i === current ? "step" : undefined}>
          <span className={cn("h-1.5 rounded-full transition-colors", i <= current ? "bg-petrol" : "bg-linie")} aria-hidden />
          <span className={cn("hidden text-[0.8rem] font-semibold sm:block", i === current ? "text-petrol" : "text-ardezie")}>{s}</span>
          <span className="sr-only">Pasul {i + 1} din {steps.length}: {s}{i < current ? " (completat)" : ""}</span>
        </li>
      ))}
    </ol>
  );
}

/** Alegerea unei poze — doar vizual, fișierul nu se încarcă nicăieri. */
export function PhotoPicker({ value, onChange, id }: { value: string | null; onChange: (url: string | null) => void; id: string }) {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <div>
      <input ref={ref} id={id} type="file" aria-label="Alege o poză (opțional)" accept="image/*" className="sr-only" onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) onChange(URL.createObjectURL(f));
      }} />
      {value ? (
        <div className="relative overflow-hidden rounded-2xl border border-linie">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt="Previzualizarea pozei alese" className="max-h-72 w-full object-cover" />
          <button type="button" onClick={() => { onChange(null); if (ref.current) ref.current.value = ""; }} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white shadow" aria-label="Șterge poza">
            <X className="size-5" aria-hidden />
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => ref.current?.click()} className="flex w-full flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[#c9c1b4] bg-white p-8 text-center hover:border-petrol">
          <ImagePlus className="size-8 text-petrol" aria-hidden />
          <span className="font-semibold text-petrol">Alege o poză</span>
          <span className="hint">Doar pentru previzualizare. În demo, poza nu se trimite nicăieri.</span>
        </button>
      )}
    </div>
  );
}

export function SuccessMark() {
  return (
    <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }}
      className="mx-auto grid size-24 place-items-center rounded-full bg-salvie-50 ring-8 ring-salvie-50/60">
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.25, type: "spring", stiffness: 400, damping: 14 }} className="grid size-16 place-items-center rounded-full bg-salvie-d text-white">
        <Check className="size-9" strokeWidth={3} aria-hidden />
      </motion.span>
    </motion.div>
  );
}
