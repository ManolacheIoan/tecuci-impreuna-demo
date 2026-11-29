"use client";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart } from "recharts";
import { DemoTag } from "./ui";

const INK = "#4a5865";
const GRID = "#e9e4db";
const FILL = "#0F4C5C";

type Row = { name: string; value: number };

function TipBox({ active, payload, label, unit }: { active?: boolean; payload?: { value: number }[]; label?: string; unit: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-linie bg-white px-3 py-2 text-sm shadow-lg">
      <p className="font-semibold text-ink">{label}</p>
      <p className="text-ardezie">{payload[0].value.toLocaleString("ro-RO")} {unit}</p>
    </div>
  );
}

export function ChartCard({ title, children, rows, unit, note }: { title: string; children: React.ReactNode; rows: Row[]; unit: string; note?: string }) {
  return (
    <figure className="card flex flex-col p-5 md:p-6">
      <figcaption className="flex flex-wrap items-start justify-between gap-2">
        <h2 className="h3 text-lg text-ink">{title}</h2><DemoTag />
      </figcaption>
      {note && <p className="mt-1 text-sm text-ardezie">{note}</p>}
      <div className="mt-4 flex-1" aria-hidden>{children}</div>
      <details className="mt-3 text-sm">
        <summary className="cursor-pointer font-semibold text-petrol">Vezi datele ca tabel</summary>
        <table className="mt-2 w-full text-left">
          <thead><tr className="border-b border-linie"><th scope="col" className="py-1.5">Element</th><th scope="col" className="py-1.5 text-right">Valoare</th></tr></thead>
          <tbody>{rows.map((r) => <tr key={r.name} className="border-b border-linie/60"><td className="py-1.5">{r.name}</td><td className="py-1.5 text-right tabular-nums">{r.value.toLocaleString("ro-RO")} {unit}</td></tr>)}</tbody>
        </table>
      </details>
    </figure>
  );
}

/** Bare orizontale, o singură serie, sortate descrescător. */
export function HBars({ rows, unit, height }: { rows: Row[]; unit: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height ?? Math.max(180, rows.length * 34)}>
      <BarChart accessibilityLayer={false} data={rows} layout="vertical" margin={{ left: 4, right: 28, top: 0, bottom: 0 }} barCategoryGap={6}>
        <CartesianGrid horizontal={false} stroke={GRID} />
        <XAxis type="number" tick={{ fill: INK, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <YAxis type="category" dataKey="name" width={150} tick={{ fill: INK, fontSize: 12.5 }} axisLine={false} tickLine={false} />
        <Tooltip cursor={{ fill: "#0f4c5c10" }} content={<TipBox unit={unit} />} />
        <Bar dataKey="value" fill={FILL} radius={[0, 4, 4, 0]} maxBarSize={22} label={{ position: "right", fill: INK, fontSize: 12 }} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function VBars({ rows, unit, height = 240 }: { rows: Row[]; unit: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart accessibilityLayer={false} data={rows} margin={{ left: -16, right: 8, top: 16, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="name" tick={{ fill: INK, fontSize: 12 }} axisLine={false} tickLine={false} interval={0} />
        <YAxis tick={{ fill: INK, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip cursor={{ fill: "#0f4c5c10" }} content={<TipBox unit={unit} />} />
        <Bar dataKey="value" fill={FILL} radius={[4, 4, 0, 0]} maxBarSize={44} isAnimationActive={false} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AreaLine({ rows, unit, height = 240 }: { rows: Row[]; unit: string; height?: number }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart accessibilityLayer={false} data={rows} margin={{ left: -12, right: 8, top: 12, bottom: 0 }}>
        <defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={FILL} stopOpacity={0.25} /><stop offset="1" stopColor={FILL} stopOpacity={0.02} /></linearGradient></defs>
        <CartesianGrid vertical={false} stroke={GRID} />
        <XAxis dataKey="name" tick={{ fill: INK, fontSize: 12 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill: INK, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
        <Tooltip cursor={{ stroke: FILL, strokeDasharray: "4 4" }} content={<TipBox unit={unit} />} />
        <Area type="monotone" dataKey="value" stroke={FILL} strokeWidth={2} fill="url(#ar)" activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }} isAnimationActive={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
