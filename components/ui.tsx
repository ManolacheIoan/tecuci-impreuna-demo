import {
  ShieldCheck, Recycle, Trees, Construction, Bus, Trophy, Music, GraduationCap, HeartPulse, MapPinned,
  MonitorSmartphone, Shapes, Lightbulb, Trash2, Dog, Armchair, CircleHelp, Info, type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { categoryById, statusById, reportStatuses } from "@/content/site";
import type { CategoryId, IdeaStatus, ReportStatus } from "@/content/types";
import { images, type ImageKey } from "@/content/images";
import { asset, cn } from "@/lib/utils";

export const icons: Record<string, LucideIcon> = {
  ShieldCheck, Recycle, Trees, Construction, Bus, Trophy, Music, GraduationCap, HeartPulse, MapPinned,
  MonitorSmartphone, Shapes, Lightbulb, Trash2, Dog, Armchair, CircleHelp,
};

export function CategoryIcon({ id, className = "size-4" }: { id: CategoryId; className?: string }) {
  const I = icons[categoryById[id].icon] ?? Shapes;
  return <I className={className} aria-hidden />;
}

export function CategoryBadge({ id, size = "sm" }: { id: CategoryId; size?: "sm" | "md" }) {
  const c = categoryById[id];
  return (
    <span
      className={cn("pill inline-flex items-center gap-1.5 rounded-full border font-semibold", size === "sm" ? "px-2.5 py-0.5 text-[0.8rem]" : "px-3 py-1 text-sm")}
      style={{ color: c.color, background: c.color + "12", borderColor: c.color + "33" }}
    >
      <CategoryIcon id={id} className="size-3.5" />
      {c.label}
    </span>
  );
}

const tones: Record<string, string> = {
  slate: "bg-slate-100 text-slate-700 border-slate-300",
  petrol: "bg-petrol-50 text-petrol border-petrol/30",
  violet: "bg-violet-50 text-violet-800 border-violet-300",
  salvie: "bg-salvie-50 text-salvie-d border-salvie/40",
  amber: "bg-amber-50 text-amber-800 border-amber-300",
  green: "bg-emerald-50 text-emerald-800 border-emerald-300",
  red: "bg-red-50 text-red-800 border-red-300",
};
const dots: Record<string, string> = {
  slate: "bg-slate-500", petrol: "bg-petrol", violet: "bg-violet-600", salvie: "bg-salvie-d",
  amber: "bg-amber-600", green: "bg-emerald-600", red: "bg-red-600",
};

export function Pill({ tone, children }: { tone: string; children: React.ReactNode }) {
  return (
    <span className={cn("pill inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[0.8rem] font-semibold", tones[tone])}>
      <span className={cn("size-1.5 rounded-full", dots[tone])} aria-hidden />
      {children}
    </span>
  );
}
export const StatusPill = ({ status }: { status: IdeaStatus }) => <Pill tone={statusById[status].tone}>{statusById[status].label}</Pill>;
export const ReportPill = ({ status }: { status: ReportStatus }) => <Pill tone={reportStatuses[status].tone}>{reportStatuses[status].label}</Pill>;

export function DemoTag({ children = "date demo", className }: { children?: React.ReactNode; className?: string }) {
  return <span className={cn("demo-tag", className)}><Info className="size-3" aria-hidden />{children}</span>;
}

export function SectionHead({ eyebrow, title, intro, action, center }: { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; action?: { href: string; label: string }; center?: boolean }) {
  return (
    <div className={cn("mb-8 flex flex-col gap-4 md:mb-10", center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between")}>
      <div className={cn("max-w-2xl", center && "mx-auto")}>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="h2 text-petrol">{title}</h2>
        {intro && <p className="mt-3 text-lg text-ardezie">{intro}</p>}
      </div>
      {action && <Link href={action.href} className="btn btn-ghost shrink-0 self-start md:self-auto">{action.label}</Link>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="paper-hero relative overflow-hidden bg-crem">
      <span className="torn" aria-hidden />
      <svg aria-hidden viewBox="0 0 120 120" className="pointer-events-none absolute -right-6 top-6 hidden size-44 rotate-12 text-tera/25 md:block"><circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" /><circle cx="60" cy="60" r="34" fill="none" stroke="currentColor" strokeWidth="3" /></svg>
      <div className="container-x relative pb-14 pt-10 md:pb-16 md:pt-14">
        <p className="eyebrow mb-2">{eyebrow}</p>
        <h1 className="h-display max-w-4xl text-[2.1rem] text-petrol md:text-[3.4rem]">{title}</h1>
        {intro && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ardezie">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

/** Poză responsivă WebP (800/1600), încărcare leneșă. Pozele sunt stock, ilustrative. */
export function Photo({ k, className, priority, sizes = "(min-width: 1024px) 50vw, 100vw", label = true }: { k: ImageKey; className?: string; priority?: boolean; sizes?: string; label?: boolean }) {
  return (
    <div className={cn("relative overflow-hidden bg-gradient-to-br from-petrol-50 to-salvie-50", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(`/images/${k}-800.webp`)}
        srcSet={`${asset(`/images/${k}-800.webp`)} 800w, ${asset(`/images/${k}-1600.webp`)} 1600w`}
        sizes={sizes} alt={images[k].alt} width={800} height={528}
        loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async"
        className="h-full w-full object-cover"
      />
      {label && <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[0.7rem] font-medium text-white">Foto ilustrativă</span>}
    </div>
  );
}
