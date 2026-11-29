"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AlertTriangle, Contrast, Menu, X, UserRound, Plus, ChevronRight } from "lucide-react";
import { Logo } from "./art";
import { nav, moreNav } from "@/content/site";
import { useApp } from "@/lib/store";
import { useAnnouncements } from "@/data/hooks";
import { cn } from "@/lib/utils";

export function DemoBanner() {
  return (
    <div className="bg-petrol-2 text-white">
      <p className="container-x py-1.5 text-center text-[0.8rem] leading-snug sm:text-sm">
        <strong className="font-semibold">Demo</strong> — propunere de platformă civică pentru Municipiul Tecuci, realizată de Manotek.{" "}
        <span className="whitespace-nowrap">Nu este un site oficial al Primăriei.</span>
      </p>
    </div>
  );
}

function AlertBar() {
  const all = useAnnouncements();
  const hydrated = useApp((s) => s.hydrated);
  const dismissed = useApp((s) => s.dismissedAlerts);
  const dismiss = useApp((s) => s.dismissAlert);
  const urgent = all.find((a) => a.priority === "urgent" && !dismissed.includes(a.id));
  if (!hydrated || !urgent) return null;
  return (
    <div className="border-b border-amber-300 bg-amber-50 text-amber-950" role="region" aria-label="Alertă urgentă">
      <div className="container-x flex items-center gap-3 py-2 text-sm">
        <AlertTriangle className="size-4 shrink-0 text-amber-700" aria-hidden />
        <p className="min-w-0 flex-1">
          <span className="font-semibold">Urgent:</span>{" "}
          <Link href={urgent.local ? "/anunturi/" : `/anunturi/${urgent.id}/`} className="underline underline-offset-2">{urgent.title}</Link>
          <span className="demo-tag ml-2 hidden sm:inline-flex">demo</span>
        </p>
        <button onClick={() => dismiss(urgent.id)} className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-amber-100" aria-label="Închide alerta">
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}

export function A11yControls({ compact }: { compact?: boolean }) {
  const fontScale = useApp((s) => s.fontScale);
  const setFontScale = useApp((s) => s.setFontScale);
  const contrast = useApp((s) => s.contrast);
  const toggleContrast = useApp((s) => s.toggleContrast);
  const b = "grid h-9 min-w-9 place-items-center rounded-full border border-linie bg-white px-2 text-sm font-bold text-petrol hover:border-petrol disabled:opacity-40";
  return (
    <div className={cn("flex items-center gap-1.5", compact && "gap-1")} role="group" aria-label="Accesibilitate">
      <button className={b} onClick={() => setFontScale(fontScale - 1)} disabled={fontScale <= -1} aria-label="Micșorează textul">A−</button>
      <button className={b} onClick={() => setFontScale(fontScale + 1)} disabled={fontScale >= 3} aria-label="Mărește textul">A+</button>
      <button className={cn(b, contrast && "bg-petrol text-white")} onClick={toggleContrast} aria-pressed={contrast} aria-label="Contrast ridicat">
        <Contrast className="size-4" aria-hidden />
      </button>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const user = useApp((s) => s.user);
  useEffect(() => { setOpen(false); }, [path]); // eslint-disable-line react-hooks/set-state-in-effect
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  const active = (href: string) => path?.startsWith(href);

  return (
    <>
    <div className="no-print">
      <a href="#continut" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold">Sari la conținut</a>
      <DemoBanner />
      <AlertBar />
    </div>
    <header className="no-print sticky top-0 z-50">
      <div className="border-b border-linie bg-cald/95 supports-[backdrop-filter]:bg-cald/90">
        <div className="container-x flex h-16 items-center gap-4">
          <Link href="/" className="shrink-0 rounded-lg"><Logo /></Link>
          <nav className="ml-2 hidden min-w-0 flex-1 xl:block" aria-label="Navigare principală">
            <ul className="flex items-center gap-1">
              {nav.map((n, i) => (
                <li key={n.href} className={i >= nav.length - 1 ? "hidden 2xl:block" : undefined}>
                  <Link href={n.href} aria-current={active(n.href) ? "page" : undefined}
                    className={cn("whitespace-nowrap rounded-full px-2.5 py-2 2xl:px-3 text-[0.95rem] font-medium text-ink hover:bg-petrol-50 hover:text-petrol", active(n.href) && "bg-petrol-50 text-petrol")}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden md:block"><A11yControls /></div>
            <Link href="/cont/" className="hidden h-10 items-center gap-2 rounded-full px-3 whitespace-nowrap text-sm font-medium text-petrol hover:bg-petrol-50 lg:flex">
              <UserRound className="size-4" aria-hidden /><span className="sr-only 2xl:not-sr-only">{user ? user.name : "Contul meu"}</span>
            </Link>
            <Link href="/propune/" className="btn btn-primary hidden !min-h-10 !py-2 sm:inline-flex"><Plus className="size-4" aria-hidden />Propune o idee</Link>
            <button onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-full border border-linie bg-white text-petrol xl:hidden" aria-label="Deschide meniul" aria-expanded={open} aria-controls="meniu-mobil">
              <Menu className="size-5" aria-hidden />
            </button>
            <button onClick={() => setOpen(true)} className="hidden h-10 items-center rounded-full border border-linie bg-white px-3 text-sm font-medium text-petrol xl:flex" aria-label="Mai multe pagini" aria-expanded={open} aria-controls="meniu-mobil">
              <Menu className="size-4" aria-hidden />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50" id="meniu-mobil" role="dialog" aria-modal="true" aria-label="Meniu">
          <button className="absolute inset-0 bg-petrol-2/50" onClick={() => setOpen(false)} aria-label="Închide meniul" tabIndex={-1} />
          <div className="absolute inset-y-0 right-0 flex w-[min(24rem,92vw)] flex-col overflow-y-auto bg-cald shadow-2xl">
            <div className="flex items-center justify-between border-b border-linie p-4">
              <Logo />
              <button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-full border border-linie bg-white" aria-label="Închide meniul" autoFocus>
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <nav className="p-3" aria-label="Meniu complet">
              <ul>
                {[{ href: "/", label: "Acasă" }, ...nav, ...moreNav].map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="flex items-center justify-between rounded-xl px-3 py-3 text-[1.05rem] font-medium hover:bg-petrol-50" aria-current={path === n.href ? "page" : undefined}>
                      {n.label}<ChevronRight className="size-4 text-ardezie" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto border-t border-linie p-4">
              <p className="mb-2 text-sm font-semibold text-ardezie">Mărimea textului și contrast</p>
              <A11yControls />
            </div>
          </div>
        </div>
      )}
    </header>
    </>
  );
}
