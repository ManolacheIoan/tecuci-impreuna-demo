"use client";
import dynamic from "next/dynamic";
import { MapPin } from "lucide-react";
import type { MapViewProps } from "./MapView";
import { categoryById, reportTypes, statusById, reportStatuses } from "@/content/site";
import type { Idea, Report } from "@/content/types";
import { BASE_PATH } from "@/lib/utils";
import type { MapPoint } from "./MapView";

const Loading = () => (
  <div className="grid h-full min-h-[300px] w-full place-items-center rounded-[1.25rem] bg-gradient-to-br from-petrol-50 to-salvie-50 text-petrol">
    <span className="flex items-center gap-2 text-sm font-medium"><MapPin className="size-4" aria-hidden />Se încarcă harta…</span>
  </div>
);

export const Map = dynamic<MapViewProps>(() => import("./MapView"), { ssr: false, loading: Loading });

const e = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const ideaHref = (i: Idea) => (i.local ? `/idei/propusa/?id=${i.id}` : `/idei/${i.id}/`);

export function ideaPoint(i: Idea): MapPoint {
  const c = categoryById[i.category];
  return {
    id: i.id, lat: i.lat, lng: i.lng, color: c.color, kind: "idea", label: `Idee: ${i.title}`,
    popup: `<p style="font-size:12px;font-weight:600;color:${c.color};margin:0">${e(c.label)} · ${e(statusById[i.status].label)}</p>
      <p style="font-weight:700;margin:4px 0 6px;color:#1f2a33">${e(i.title)}</p>
      <p style="margin:0 0 8px;color:#4a5865">${i.votes} voturi</p>
      <a href="${BASE_PATH}${ideaHref(i)}" style="color:#0f4c5c;font-weight:600">Vezi ideea →</a>`,
  };
}

export function reportPoint(r: Report): MapPoint {
  const color = r.status === "rezolvata" ? "#2f7a5a" : r.status === "lucru" ? "#b45309" : "#b3261e";
  return {
    id: r.id, lat: r.lat, lng: r.lng, color, kind: "report", label: `Problemă raportată: ${reportTypes[r.type].label}`,
    popup: `<p style="font-size:12px;font-weight:600;margin:0;color:${color}">${e(r.id)} · ${e(reportStatuses[r.status].label)}</p>
      <p style="font-weight:700;margin:4px 0 6px;color:#1f2a33">${e(reportTypes[r.type].label)}</p>
      <p style="margin:0 0 8px;color:#4a5865">${e(r.description)}</p>
      <a href="${BASE_PATH}/probleme/" style="color:#0f4c5c;font-weight:600">Toate problemele →</a>`,
  };
}
