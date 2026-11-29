"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";
import { MarkerClusterGroup } from "leaflet.markercluster";
import "leaflet/dist/leaflet.css";
import { site, zones } from "@/content/site";

export type MapPoint = {
  id: string;
  lat: number;
  lng: number;
  color: string;
  kind: "idea" | "report";
  label: string; // text accesibil (titlu)
  popup: string; // HTML sigur (generat de noi, cu text escapat)
};

export type MapViewProps = {
  points?: MapPoint[];
  showZones?: boolean;
  cluster?: boolean;
  picked?: [number, number] | null;
  onPick?: (lat: number, lng: number) => void;
  zoom?: number;
  center?: [number, number];
  className?: string;
  label: string;
};

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function pinIcon(p: MapPoint) {
  return L.divIcon({
    className: "",
    html: `<div class="map-pin ${p.kind === "report" ? "report" : ""}" style="background:${p.color}"><span>${p.kind === "report" ? "!" : ""}</span></div>`,
    iconSize: p.kind === "report" ? [26, 26] : [30, 30],
    iconAnchor: p.kind === "report" ? [13, 13] : [15, 30],
    popupAnchor: [0, p.kind === "report" ? -12 : -28],
  });
}

const pickIcon = L.divIcon({
  className: "",
  html: `<div class="map-pin" style="background:#b5532a;width:38px;height:38px"><span></span></div>`,
  iconSize: [38, 38], iconAnchor: [19, 38],
});

export default function MapView({ points = [], showZones, cluster = true, picked, onPick, zoom = 14, center = site.center, className = "h-[420px]", label }: MapViewProps) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const zoneLayer = useRef<L.LayerGroup | null>(null);
  const pickMarker = useRef<L.Marker | null>(null);
  const onPickRef = useRef(onPick);
  useEffect(() => { onPickRef.current = onPick; }, [onPick]);

  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, { center, zoom, scrollWheelZoom: false, keyboard: true, attributionControl: true });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    m.attributionControl.setPrefix(false);
    m.on("click", (e: L.LeafletMouseEvent) => onPickRef.current?.(e.latlng.lat, e.latlng.lng));
    // Tastatura: Enter pe hartă alege centrul ca locație (pentru formulare)
    el.current.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && onPickRef.current && e.target === el.current) {
        const c = m.getCenter(); onPickRef.current(c.lat, c.lng);
      }
    });
    map.current = m;
    return () => { m.remove(); map.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const m = map.current; if (!m) return;
    layer.current?.remove();
    const g: L.LayerGroup = cluster
      ? new MarkerClusterGroup({
          showCoverageOnHover: false, maxClusterRadius: 40,
          iconCreateFunction: (c) => L.divIcon({ html: `<div class="marker-cluster-custom" style="width:40px;height:40px">${c.getChildCount()}</div>`, className: "", iconSize: [40, 40] }),
        }) as unknown as L.LayerGroup
      : L.layerGroup();
    points.forEach((p) => {
      const mk = L.marker([p.lat, p.lng], { icon: pinIcon(p), title: p.label, alt: p.label, keyboard: true });
      mk.bindPopup(p.popup, { maxWidth: 260 });
      g.addLayer(mk);
    });
    g.addTo(m);
    layer.current = g;
  }, [points, cluster]);

  useEffect(() => {
    const m = map.current; if (!m) return;
    zoneLayer.current?.remove();
    if (!showZones) return;
    const g = L.layerGroup();
    zones.forEach((z) => {
      L.polygon(z.polygon, { color: "#0F4C5C", weight: 1.5, dashArray: "6 6", fillColor: "#5E9E7A", fillOpacity: 0.08 }).addTo(g);
      L.marker(z.center, { interactive: false, keyboard: false, icon: L.divIcon({ className: "", html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;font:600 12px var(--font-sans);color:#0a3843;background:#fffc;padding:2px 8px;border-radius:999px;border:1px solid #0f4c5c33">${esc(z.label)}</div>` }) }).addTo(g);
    });
    g.addTo(m);
    zoneLayer.current = g;
  }, [showZones]);

  useEffect(() => {
    const m = map.current; if (!m) return;
    if (!picked) { pickMarker.current?.remove(); pickMarker.current = null; return; }
    if (!pickMarker.current) pickMarker.current = L.marker(picked, { icon: pickIcon, keyboard: false, interactive: false }).addTo(m);
    else pickMarker.current.setLatLng(picked);
  }, [picked]);

  return (
    <div
      ref={el}
      className={`${className} w-full bg-petrol-50`}
      role="region"
      aria-label={label}
      tabIndex={0}
    />
  );
}
