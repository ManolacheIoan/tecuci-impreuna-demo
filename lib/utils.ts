export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefixează căile către fișiere statice din public/ cu basePath (pentru GitHub Pages). */
export const asset = (p: string) => BASE_PATH + p;

export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const months = ["ianuarie", "februarie", "martie", "aprilie", "mai", "iunie", "iulie", "august", "septembrie", "octombrie", "noiembrie", "decembrie"];
const monthsShort = ["ian.", "feb.", "mar.", "apr.", "mai", "iun.", "iul.", "aug.", "sept.", "oct.", "nov.", "dec."];

export function fmtDate(iso: string, short = false) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d} ${(short ? monthsShort : months)[m - 1]} ${y}`;
}
export function fmtTime(iso: string) { return iso.slice(11, 16); }
export function fmtMonth(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  return `${months[m - 1]} ${y}`;
}
export const fmtNum = (n: number) => n.toLocaleString("ro-RO");

/** Open Graph pentru subpagini (Next înlocuiește tot obiectul openGraph, deci repetăm imaginea). */
export const og = (title: string, path: string, description?: string) => ({
  type: "website" as const, locale: "ro_RO", siteName: "Viitorul Tecuciului", title, description,
  url: SITE_URL + path,
  images: [{ url: SITE_URL + "/og.jpg", width: 1200, height: 630, alt: "Viitorul Tecuciului — platformă civică (demo)" }],
});

export const pageMeta = (title: string, description: string, path: string) => ({
  title, description, alternates: { canonical: SITE_URL + path }, openGraph: og(title, path, description),
});
