import Link from "next/link";
import { Heart, Scale, ShieldCheck, Users, MessageSquareOff, Ban, Eye, Clock, FileText } from "lucide-react";
import { PageHero, SectionHead, DemoTag } from "@/components/ui";
import { Faq } from "@/components/guide";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta("Despre platformă", "Misiunea platformei Viitorul Tecuciului, cum funcționează, regulile comunității, angajamentele propuse ale primăriei și întrebări frecvente.", "/despre/");

const rules = [
  { icon: Heart, t: "Respect", d: "Vorbim politicos, chiar și când nu suntem de acord." },
  { icon: Ban, t: "Fără politică", d: "Nu promovăm partide, candidați sau sloganuri. Discutăm idei, nu tabere." },
  { icon: MessageSquareOff, t: "Fără atacuri la persoană", d: "Criticăm ideile, nu oamenii. Fără insulte, fără date personale ale altora." },
  { icon: Scale, t: "Corectitudine", d: "Un locuitor, un vot. Fără conturi false sau voturi cumpărate." },
];

const commitments = [
  { icon: Clock, t: `Răspuns oficial în maximum ${site.responseDays} de zile`, d: `pentru orice idee care trece de ${site.threshold} de voturi.` },
  { icon: Eye, t: "Status public pentru fiecare idee", d: "de la propunere până la realizare sau respingere, cu motiv." },
  { icon: FileText, t: "Raport trimestrial", d: "cu ideile analizate, aprobate și realizate." },
  { icon: Users, t: "Întâlniri cu cetățenii", d: "în fiecare cartier, cel puțin o dată pe an." },
];


export default function Page() {
  return (
    <>
      <PageHero eyebrow="Despre platformă" title="Un oraș în care fiecare voce contează" intro={`${site.name} este locul unde locuitorii propun idei, le votează și văd ce face primăria cu ele.`} />
      <section className="container-x grid items-center gap-10 py-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-2">Misiune</p>
          <h2 className="h2 text-petrol">Implicare, transparență, rezultate</h2>
          <p className="mt-4 text-lg">Vrem un Tecuci mai sigur, mai curat, mai frumos și mai activ. Cine locuiește aici știe cel mai bine ce trebuie schimbat. Platforma pune ideile tuturor într-un singur loc, le ordonează după cât de mult contează pentru oameni și arată, la vedere, ce se întâmplă cu ele.</p>
          <p className="mt-3 text-lg">Platforma este <strong>apolitică</strong>: nu aparține niciunui partid și nu promovează pe nimeni.</p>
        </div>
        <figure className="cork relative rounded-[1.4rem] p-8 shadow-[0_0_0_10px_#6e4b2f] md:p-12">
          <div className="relative mx-auto max-w-md rotate-[-1.5deg] bg-[#fbf7ee] p-8 shadow-[3px_8px_16px_rgb(0_0_0/.2)]">
            <span className="tape -top-2.5 left-1/2 -translate-x-1/2 rotate-[2deg]" aria-hidden />
            <blockquote className="font-hand text-[1.9rem] leading-[1.15] text-petrol">„Cine locuiește aici știe cel mai bine ce trebuie schimbat.”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ardezie">Ideea de la care pornește platforma</figcaption>
          </div>
        </figure>
      </section>

      <section className="bg-white py-12">
        <div className="container-x">
          <SectionHead eyebrow="Regulile comunității" title="Puține reguli, respectate de toți" action={{ href: "/reguli/", label: "Regulile complete" }} />
          <ul className="grid gap-4 md:grid-cols-4">
            {rules.map((r) => <li key={r.t} className="card p-6"><r.icon className="size-7 text-salvie-d" aria-hidden /><h3 className="h3 mt-3 text-lg">{r.t}</h3><p className="mt-1 text-ardezie">{r.d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="container-x py-12">
        <SectionHead eyebrow="Angajamente" title="Ce promite primăria" intro={<>Angajamente propuse, de discutat și aprobat. <DemoTag>[propunere]</DemoTag></>} />
        <ul className="grid gap-4 md:grid-cols-2">
          {commitments.map((c) => <li key={c.t} className="flex gap-4 rounded-[1.25rem] bg-salvie-50 p-6"><c.icon className="size-7 shrink-0 text-salvie-d" aria-hidden /><div><h3 className="h3 text-lg">{c.t}</h3><p className="text-ardezie">{c.d}</p></div></li>)}
        </ul>
      </section>

      <section className="container-x max-w-4xl py-6" aria-labelledby="faq-h">
        <h2 id="faq-h" className="h2 mb-6 text-petrol">Întrebări frecvente</h2>
        <Faq />
        <p className="mt-8 flex items-center gap-2 text-ardezie"><ShieldCheck className="size-5 text-salvie-d" aria-hidden />Vezi și <Link href="/confidentialitate/" className="font-semibold text-petrol underline">politica de confidențialitate</Link>.</p>
      </section>
    </>
  );
}
