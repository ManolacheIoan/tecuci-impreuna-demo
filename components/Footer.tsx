import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "./art";
import { FooterCta } from "./FooterCta";
import { site } from "@/content/site";

const cols = [
  { title: "Participă", links: [["/idei/", "Idei"], ["/propune/", "Propune o idee"], ["/raporteaza/", "Raportează o problemă"], ["/bugetare/", "Bugetare participativă"], ["/voluntariat/", "Voluntariat"]] },
  { title: "Informează-te", links: [["/anunturi/", "Anunțuri"], ["/harta/", "Harta orașului"], ["/transparenta/", "Transparență"], ["/evenimente/", "Evenimente"], ["/probleme/", "Probleme raportate"]] },
  { title: "Platforma", links: [["/ghid/", "Ghid de folosire"], ["/despre/", "Despre platformă"], ["/reguli/", "Regulile comunității"], ["/primarie/", "Pentru primărie"], ["/prezentare/", "Prezentare"], ["/cont/", "Contul meu"]] },
  { title: "Legal", links: [["/confidentialitate/", "Confidențialitate (GDPR)"], ["/cookies/", "Cookies"], ["/termeni/", "Termeni și condiții"], ["/accesibilitate/", "Declarație de accesibilitate"]] },
];

export function Footer() {
  return (
    <footer className="no-print mt-24 bg-petrol-2 pb-28 text-white/85 xl:pb-0">
      <FooterCta />
      <div className="container-x grid gap-10 pb-14 lg:grid-cols-[1.3fr_3fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-sm text-[0.95rem] text-white/75">{site.tagline}. Un loc unde ideile locuitorilor devin proiecte, iar ce face primăria se vede.</p>
          <div className="mt-6 rounded-2xl border border-white/15 bg-white/5 p-4 text-sm">
            <p className="font-semibold text-white">Realizat de {site.author.company}</p>
            <p className="mt-1">{site.author.name}</p>
            <a href={site.author.phoneHref} className="mt-2 flex items-center gap-2 hover:text-white"><Phone className="size-4" aria-hidden />Telefon: {site.author.phone}</a>
            <a href={`mailto:${site.author.email}`} className="mt-1 flex items-center gap-2 break-all hover:text-white"><Mail className="size-4 shrink-0" aria-hidden />{site.author.email}</a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">{c.title}</h2>
              <ul className="mt-3 space-y-2 text-[0.95rem]">
                {c.links.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-sm text-white/70">
          {site.demoBanner} Datele, ideile și statisticile sunt exemple. Pozele sunt ilustrative (Unsplash) și nu sunt din Tecuci. Hartă © colaboratorii OpenStreetMap.
        </p>
      </div>
    </footer>
  );
}
