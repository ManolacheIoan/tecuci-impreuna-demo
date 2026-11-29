import Link from "next/link";
import { Lightbulb, Heart, TriangleAlert, Search, UserRound, CalendarHeart, ArrowRight, Type, Contrast, Hand } from "lucide-react";
import { PageHero } from "@/components/ui";
import { StatusJourney, Faq, HelpBox, IdeaOrProblem } from "@/components/guide";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/utils";

export const metadata = pageMeta("Ghid de folosire", `Cum folosești platforma ${site.name}, pas cu pas: cum propui o idee, cum votezi, cum raportezi o problemă și ce înseamnă fiecare status.`, "/ghid/");

const guides = [
  { id: "propun", icon: Lightbulb, t: "Cum propun o idee", href: "/propune/", cta: "Propun o idee", steps: [
    "Apasă butonul portocaliu „Propune o idee”, din partea de sus a paginii.",
    "Scrie un titlu scurt, de exemplu „Bănci noi în Parcul Central”.",
    "Spune ce problemă rezolvă și ce ai schimba. Câteva propoziții sunt de ajuns.",
    "Alege categoria și cartierul. Dacă vrei, pune și o poză.",
    "Verifică totul și apasă „Trimite”. Primești un cod cu care urmărești ideea.",
  ] },
  { id: "votez", icon: Heart, t: "Cum votez o idee", href: "/idei/", cta: "Vezi ideile", steps: [
    "Intră la „Idei”. Le poți filtra după cartier sau după subiect.",
    "Deschide o idee ca să citești toate detaliile și comentariile.",
    "Apasă butonul cu inimioară „Susțin”. Gata, ai votat.",
    "Te-ai răzgândit? Apasă din nou și votul se retrage.",
  ] },
  { id: "raportez", icon: TriangleAlert, t: "Cum raportez o problemă", href: "/raporteaza/", cta: "Raportez o problemă", steps: [
    "Intră la „Raportează”.",
    "Alege ce fel de problemă e: groapă, bec ars, gunoi, câine fără stăpân etc.",
    "Arată locul pe hartă sau scrie adresa.",
    "Adaugă o poză, dacă poți. Ajută echipa să găsească repede problema.",
    "Trimite. Vezi apoi pe pagina „Probleme raportate” când a fost rezolvată.",
  ] },
  { id: "urmaresc", icon: Search, t: "Cum urmăresc ce se întâmplă", href: "/cont/", cta: "Contul meu", steps: [
    "În „Contul meu” găsești ideile tale, voturile și problemele raportate.",
    "Pe pagina fiecărei idei vezi statusul și răspunsul oficial al primăriei.",
    "La „Anunțuri” afli despre lucrări, apă oprită sau alte noutăți din oraș.",
    "Abonează-te la newsletter ca să primești noutățile o dată pe lună.",
  ] },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Ghid de folosire" title="Cum folosești platforma, pas cu pas" intro="Explicat simplu, fără termeni complicați. Alege ce vrei să faci și urmează pașii." >
        <nav aria-label="Cuprins" className="mt-7 flex flex-wrap gap-2">
          {guides.map((g) => <a key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-linie bg-white px-4 font-medium text-petrol hover:border-petrol"><g.icon className="size-4" aria-hidden />{g.t}</a>)}
          <a href="#statusuri" className="inline-flex min-h-11 items-center rounded-full border border-linie bg-white px-4 font-medium text-petrol hover:border-petrol">Ce înseamnă statusurile</a>
        </nav>
      </PageHero>

      <section className="container-x grid gap-6 py-12 md:py-16 lg:grid-cols-2">
        {guides.map((g) => (
          <article key={g.id} id={g.id} className="card flex scroll-mt-28 flex-col p-6 md:p-8">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-petrol-50 text-petrol"><g.icon className="size-7" aria-hidden /></span>
              <h2 className="h3 text-2xl text-petrol">{g.t}</h2>
            </div>
            <ol className="mt-6 space-y-4">
              {g.steps.map((st, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-tera-d font-display text-sm font-bold text-white" aria-hidden>{i + 1}</span>
                  <span className="pt-0.5 text-[1.05rem]">{st}</span>
                </li>
              ))}
            </ol>
            <Link href={g.href} className="btn btn-petrol mt-auto self-start !mt-8">{g.cta}<ArrowRight className="size-4" aria-hidden /></Link>
          </article>
        ))}
      </section>

      <section className="border-y border-linie bg-white py-12 md:py-16">
        <div className="container-x">
          <h2 className="h2 mb-2 text-petrol">Idee sau problemă?</h2>
          <p className="mb-8 text-lg text-ardezie">O idee aduce ceva nou. O problemă înseamnă ceva stricat.</p>
          <IdeaOrProblem />
        </div>
      </section>

      <section id="statusuri" className="container-x scroll-mt-28 py-12 md:py-16">
        <h2 className="h2 mb-2 text-petrol">Ce înseamnă statusurile</h2>
        <p className="mb-8 text-lg text-ardezie">Fiecare idee are o etichetă colorată. Iată ce înseamnă, în ordinea în care apar.</p>
        <StatusJourney />
        <p className="mt-6 rounded-2xl bg-salvie-50 p-5 text-lg">
          <strong>Pragul de {site.threshold} de voturi:</strong> când o idee strânge {site.threshold} de voturi, primăria e obligată să răspundă oficial în cel mult {site.responseDays} de zile, chiar dacă răspunsul e „nu”, cu motivul explicat. <span className="demo-tag">propunere</span>
        </p>
      </section>

      <section className="bg-crem py-12 md:py-16">
        <div className="container-x">
          <h2 className="h2 mb-2 text-petrol">Site-ul se adaptează pentru tine</h2>
          <p className="mb-8 text-lg text-ardezie">Sus, în dreapta, găsești butoanele care fac pagina mai ușor de citit.</p>
          <ul className="grid gap-4 md:grid-cols-3">
            {[
              { icon: Type, t: "A− și A+", d: "Micșorează sau mărește tot textul de pe site. Alegerea ta se păstrează." },
              { icon: Contrast, t: "Contrast ridicat", d: "Culori mai puternice, pentru cine vede mai greu sau citește în soare." },
              { icon: Hand, t: "Butoane mari", d: "Toate butoanele sunt destul de mari ca să fie apăsate ușor pe telefon." },
            ].map((x) => <li key={x.t} className="card p-6"><x.icon className="size-7 text-salvie-d" aria-hidden /><h3 className="h3 mt-3 text-lg">{x.t}</h3><p className="mt-1 text-ardezie">{x.d}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="container-x grid gap-6 py-12 md:py-16 lg:grid-cols-[2fr_1fr]" aria-labelledby="faq-h">
        <div>
          <h2 id="faq-h" className="h2 mb-6 text-petrol">Întrebări frecvente</h2>
          <Faq />
        </div>
        <div className="lg:pt-[4.25rem]"><HelpBox /></div>
      </section>

      <section className="container-x">
        <div className="flex flex-col items-start gap-4 rounded-[1.75rem] bg-tera-50 p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div className="flex items-center gap-4"><UserRound className="size-10 text-tera-d" aria-hidden /><p className="h3 text-2xl text-petrol">Gata să începi?</p></div>
          <div className="flex flex-wrap gap-3">
            <Link href="/propune/" className="btn btn-primary"><Lightbulb className="size-4" aria-hidden />Propune o idee</Link>
            <Link href="/evenimente/" className="btn btn-ghost"><CalendarHeart className="size-4" aria-hidden />Vezi evenimentele</Link>
          </div>
        </div>
      </section>
    </>
  );
}
