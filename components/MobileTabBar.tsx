"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Lightbulb, Map, Plus, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Acasă", icon: Home },
  { href: "/idei/", label: "Idei", icon: Lightbulb },
  { href: "/propune/", label: "Propune", icon: Plus, main: true },
  { href: "/harta/", label: "Hartă", icon: Map },
  { href: "/anunturi/", label: "Anunțuri", icon: Megaphone },
];

export function MobileTabBar() {
  const path = usePathname() ?? "/";
  return (
    <nav className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-linie bg-white pb-[env(safe-area-inset-bottom)] xl:hidden" aria-label="Navigare rapidă">
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {tabs.map((t) => {
          const on = t.href === "/" ? path === "/" : path.startsWith(t.href);
          const I = t.icon;
          return (
            <li key={t.href}>
              <Link href={t.href} aria-current={on ? "page" : undefined}
                className={cn("flex min-h-16 flex-col items-center justify-center gap-0.5 text-[0.75rem] font-semibold", on ? "text-petrol" : "text-ardezie")}>
                {t.main ? (
                  <span className="-mt-5 grid size-12 place-items-center rounded-full bg-tera-d text-white shadow-lg ring-4 ring-white"><I className="size-6" aria-hidden /></span>
                ) : (
                  <span className={cn("grid h-7 w-12 place-items-center rounded-full", on && "bg-petrol-50")}><I className="size-5" aria-hidden /></span>
                )}
                {t.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
