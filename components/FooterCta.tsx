"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function FooterCta() {
  const p = usePathname();
  if (p === "/" || p?.startsWith("/propune")) return <div className="h-14" />;
  return (
      <div className="container-x relative -top-12">
          <div className="relative flex flex-col items-start gap-5 rounded-[1.5rem] bg-tera-d px-7 py-8 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/.5)] md:flex-row md:items-center md:justify-between md:px-10">
            <span className="tape -top-2.5 left-12 rotate-[-4deg]" aria-hidden />
            <div>
              <p className="font-hand text-[2rem] leading-none">Ai o idee pentru Tecuci?</p>
              <p className="mt-2 text-white/85">Pune-o pe avizier. Durează 3 minute.</p>
            </div>
            <Link href="/propune/" className="btn btn-light !min-h-13 !px-7 text-lg">Propune o idee</Link>
          </div>
        </div>
    );
}
