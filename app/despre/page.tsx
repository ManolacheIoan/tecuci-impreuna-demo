import Link from "next/link";
import { Heart, Scale, ShieldCheck, Users, MessageSquareOff, Ban, Eye, Clock, FileText } from "lucide-react";
import { PageHero, SectionHead, DemoTag } from "@/components/ui";
import { CityScene } from "@/components/art";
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

const faq = [
  ["Cine poate propune o idee?", "Orice persoană care locuiește, muncește sau învață în Tecuci, de la 14 ani în sus. Nu trebuie să fii expert: e suficient să descrii clar problema și ce ai schimba."],
  ["Cum se votează?", "Apeși butonul „Susțin” de pe o idee. Poți susține oricâte idei vrei, dar o singură dată pe fiecare. În varianta reală, votul se face după o autentificare simplă (de exemplu cu numărul de telefon), ca fiecare persoană să voteze o singură dată."],
  ["Ce se întâmplă cu ideea mea?", `Ideea e verificată (să respecte regulile), apoi publicată pentru vot. Dacă trece de ${site.threshold} de voturi, primăria o analizează și răspunde oficial în maximum ${site.responseDays} de zile [propunere]. Poți urmări fiecare pas pe pagina ideii.`],
  ["Cum e protejată identitatea mea?", "Public apare doar prenumele și inițiala numelui. E-mailul și telefonul nu se publică niciodată și se folosesc doar ca să te anunțăm despre ideea ta. Datele se prelucrează conform GDPR."],
  ["Pot propune ceva care ține de alte instituții?", "Da. Dacă ideea nu ține de primărie (de exemplu de un drum național), vei primi un răspuns cu instituția potrivită."],
  ["Ce diferență e între o idee și o problemă raportată?", "O idee e o îmbunătățire care are nevoie de vot (un parc nou, o pistă de biciclete). O problemă raportată e ceva stricat care trebuie reparat (o groapă, un bec ars) și nu are nevoie de vot."],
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
        <CityScene className="w-full" />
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
        <div className="space-y-3">
          {faq.map(([q, a]) => (
            <details key={q} className="card group p-5 open:pb-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">{q}<span className="grid size-8 shrink-0 place-items-center rounded-full bg-petrol-50 text-petrol transition-transform group-open:rotate-45" aria-hidden>+</span></summary>
              <p className="mt-3 text-ardezie">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 flex items-center gap-2 text-ardezie"><ShieldCheck className="size-5 text-salvie-d" aria-hidden />Vezi și <Link href="/confidentialitate/" className="font-semibold text-petrol underline">politica de confidențialitate</Link>.</p>
      </section>
    </>
  );
}
