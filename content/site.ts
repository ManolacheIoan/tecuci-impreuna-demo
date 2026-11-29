import type { CategoryId, IdeaStatus, ZoneId, AnnouncementType, ReportType, ReportStatus, EventType } from "./types";

export const site = {
  name: "Viitorul Tecuciului",
  tagline: "Platforma civică a locuitorilor din Tecuci",
  city: "Municipiul Tecuci",
  cityHall: "Primăria Municipiului Tecuci",
  description:
    "Propune o idee, votează ce contează și vezi ce se schimbă în Tecuci. Demo de platformă civică realizat de Manotek.",
  /** Pragul de voturi după care primăria răspunde oficial. [propunere] */
  threshold: 100,
  responseDays: 30,
  /** Centrul hărții (aproximativ, centrul municipiului Tecuci). */
  center: [45.8486, 27.4285] as [number, number],
  demoBanner:
    "Demo — propunere de platformă civică pentru Municipiul Tecuci, realizată de Manotek. Nu este un site oficial al Primăriei.",
  author: {
    company: "Manotek",
    name: "Ioan Manolache",
    phone: "0762 699 637",
    phoneHref: "tel:+40762699637",
    email: "ioan.manolache.dev@gmail.com",
  },
  mayorMessage: "[Mesajul primarului — de completat]",
  budgetTotal: "[propunere: X lei]",
};

export const nav = [
  { href: "/idei/", label: "Idei" },
  { href: "/harta/", label: "Hartă" },
  { href: "/raporteaza/", label: "Raportează" },
  { href: "/anunturi/", label: "Anunțuri" },
  { href: "/bugetare/", label: "Bugetare" },
  { href: "/transparenta/", label: "Transparență" },
  { href: "/evenimente/", label: "Evenimente" },
  { href: "/ghid/", label: "Ghid" },
];

export const moreNav = [
  { href: "/probleme/", label: "Probleme raportate" },
  { href: "/voluntariat/", label: "Voluntariat" },
  { href: "/despre/", label: "Despre platformă" },
  { href: "/cont/", label: "Contul meu" },
  { href: "/primarie/", label: "Pentru primărie" },
  { href: "/prezentare/", label: "Prezentare" },
];

export type Category = { id: CategoryId; label: string; short: string; color: string; icon: string };

/** Culorile sunt suficient de închise pentru text pe alb (contrast ≥ 4.5:1). */
export const categories: Category[] = [
  { id: "siguranta", label: "Siguranță", short: "Siguranță", color: "#1d4f91", icon: "ShieldCheck" },
  { id: "curatenie", label: "Curățenie și mediu", short: "Curățenie", color: "#2f7a5a", icon: "Recycle" },
  { id: "parcuri", label: "Parcuri și spații verzi", short: "Parcuri", color: "#3f7a2e", icon: "Trees" },
  { id: "drumuri", label: "Drumuri și trotuare", short: "Drumuri", color: "#8a5a14", icon: "Construction" },
  { id: "transport", label: "Transport și parcări", short: "Transport", color: "#5b4bb0", icon: "Bus" },
  { id: "tineret", label: "Tineret și sport", short: "Tineret", color: "#b4442a", icon: "Trophy" },
  { id: "cultura", label: "Cultură și evenimente", short: "Cultură", color: "#9b2f6e", icon: "Music" },
  { id: "educatie", label: "Educație", short: "Educație", color: "#0f6a85", icon: "GraduationCap" },
  { id: "sanatate", label: "Sănătate", short: "Sănătate", color: "#b3263e", icon: "HeartPulse" },
  { id: "turism", label: "Turism și imagine", short: "Turism", color: "#86621a", icon: "MapPinned" },
  { id: "digitalizare", label: "Digitalizare", short: "Digital", color: "#3a5a8c", icon: "MonitorSmartphone" },
  { id: "altele", label: "Altele", short: "Altele", color: "#56606b", icon: "Shapes" },
];
export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<CategoryId, Category>;

export type Zone = { id: ZoneId; label: string; center: [number, number]; polygon: [number, number][] };

/** Zone generice, desenate aproximativ — doar orientativ, nu limite oficiale. */
export const zones: Zone[] = [
  { id: "centru", label: "Centru", center: [45.8488, 27.4288], polygon: [[45.8530, 27.4220], [45.8535, 27.4350], [45.8450, 27.4360], [45.8445, 27.4225]] },
  { id: "nord", label: "Cartierul Nord", center: [45.8590, 27.4300], polygon: [[45.8650, 27.4180], [45.8660, 27.4420], [45.8535, 27.4350], [45.8530, 27.4220]] },
  { id: "sud", label: "Cartierul Sud", center: [45.8390, 27.4270], polygon: [[45.8445, 27.4225], [45.8450, 27.4320], [45.8330, 27.4340], [45.8330, 27.4180]] },
  { id: "est", label: "Cartierul Est", center: [45.8500, 27.4440], polygon: [[45.8535, 27.4350], [45.8660, 27.4420], [45.8560, 27.4540], [45.8460, 27.4500], [45.8450, 27.4360]] },
  { id: "vest", label: "Cartierul Vest", center: [45.8480, 27.4120], polygon: [[45.8530, 27.4220], [45.8650, 27.4180], [45.8540, 27.4030], [45.8400, 27.4060], [45.8445, 27.4225]] },
  { id: "gara", label: "Zona Gării", center: [45.8410, 27.4400], polygon: [[45.8450, 27.4320], [45.8460, 27.4500], [45.8350, 27.4480], [45.8330, 27.4340]] },
];
export const zoneById = Object.fromEntries(zones.map((z) => [z.id, z])) as Record<ZoneId, Zone>;

export const statuses: { id: IdeaStatus; label: string; tone: string; description: string }[] = [
  { id: "noua", label: "Nouă", tone: "slate", description: "Ideea a fost trimisă și așteaptă verificarea." },
  { id: "vot", label: "În vot", tone: "petrol", description: "Comunitatea poate susține ideea." },
  { id: "analizata", label: "Analizată de primărie", tone: "violet", description: "Specialiștii primăriei o analizează." },
  { id: "aprobata", label: "Aprobată", tone: "salvie", description: "Ideea a fost acceptată pentru implementare." },
  { id: "lucru", label: "În lucru", tone: "amber", description: "Lucrările au început." },
  { id: "realizata", label: "Realizată", tone: "green", description: "Ideea a devenit realitate." },
  { id: "respinsa", label: "Respinsă", tone: "red", description: "Ideea nu poate fi realizată acum. Motivul este explicat." },
];
export const statusById = Object.fromEntries(statuses.map((s) => [s.id, s])) as Record<IdeaStatus, (typeof statuses)[number]>;
/** Ordinea parcursului pentru cronologie. */
export const statusFlow: IdeaStatus[] = ["noua", "vot", "analizata", "aprobata", "lucru", "realizata"];

export const announcementTypes: Record<AnnouncementType, string> = {
  lucrari: "Lucrări pe străzi",
  utilitati: "Apă și curent",
  deseuri: "Colectarea deșeurilor",
  consultare: "Consultare publică",
  rezultate: "Rezultate vot",
  eveniment: "Evenimente",
};

export const reportTypes: Record<ReportType, { label: string; icon: string }> = {
  groapa: { label: "Groapă în carosabil", icon: "Construction" },
  bec: { label: "Bec ars", icon: "Lightbulb" },
  gunoi: { label: "Gunoi abandonat", icon: "Trash2" },
  caini: { label: "Câini fără stăpân", icon: "Dog" },
  mobilier: { label: "Mobilier urban stricat", icon: "Armchair" },
  altele: { label: "Altă problemă", icon: "CircleHelp" },
};

export const reportStatuses: Record<ReportStatus, { label: string; tone: string }> = {
  primita: { label: "Primită", tone: "slate" },
  lucru: { label: "În lucru", tone: "amber" },
  rezolvata: { label: "Rezolvată", tone: "green" },
};

export const eventTypes: Record<EventType, string> = {
  curatenie: "Curățenie",
  plantare: "Plantare",
  intalnire: "Întâlnire cu cetățenii",
  festival: "Festival",
  sport: "Sport",
  voluntariat: "Voluntariat",
};
