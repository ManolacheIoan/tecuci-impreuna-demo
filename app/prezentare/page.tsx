import type { Metadata } from "next";
import Link from "next/link";
import { MessageSquareWarning, Lightbulb, Eye, BarChart3, Sparkles, Users, Building2, MapPin, CalendarRange, Wrench, GraduationCap, LifeBuoy, Phone, Mail, Check, ArrowRight, Megaphone, Smartphone } from "lucide-react";
import { Emblem, CityScene } from "@/components/art";
import { PrintButton } from "./PrintButton";
import { site } from "@/content/site";
import { SITE_URL, og } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Prezentare pentru Primăria Municipiului Tecuci",
  description: "Propunerea Manotek pentru o platformă civică în Tecuci: problema, soluția, beneficii, exemple din România, plan-pilot de 3 luni.",
  alternates: { canonical: SITE_URL + "/prezentare/" },
  openGraph: og("Prezentare: Viitorul Tecuciului", "/prezentare/"),
};

function Slide({ n, eyebrow, title, children, dark }: { n: number; eyebrow: string; title: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <section className={`slide print-break flex min-h-[100svh] items-center border-b border-linie py-16 ${dark ? "bg-petrol text-white" : n % 2 ? "bg-cald" : "bg-white"}`} aria-labelledby={`s${n}`}>
      <div className="container-x">
        <p className={`eyebrow mb-3 ${dark ? "!text-[#a8d5bd]" : ""}`}>{String(n).padStart(2, "0")} · {eyebrow}</p>
        <h2 id={`s${n}`} className={`h-display max-w-4xl text-[2rem] md:text-5xl ${dark ? "text-white" : "text-petrol"}`}>{title}</h2>
        <div className="mt-8 md:mt-10">{children}</div>
      </div>
    </section>
  );
}

const Item = ({ icon: I, t, d, dark }: { icon: typeof Eye; t: string; d: string; dark?: boolean }) => (
  <li className={`rounded-2xl p-6 ${dark ? "border border-white/15 bg-white/5" : "card"}`}>
    <I className={`size-8 ${dark ? "text-tera" : "text-salvie-d"}`} aria-hidden />
    <h3 className="h3 mt-3 text-xl">{t}</h3>
    <p className={`mt-1.5 ${dark ? "text-white/80" : "text-ardezie"}`}>{d}</p>
  </li>
);

export default function Page() {
  return (
    <div>
      <div className="no-print container-x flex flex-wrap items-center justify-between gap-3 py-4">
        <p className="text-sm text-ardezie">Derulează pentru slide-uri sau salvează ca PDF.</p>
        <PrintButton />
      </div>

      <section className="slide print-break relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-petrol-50 to-cald py-16" aria-labelledby="s0">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Emblem className="size-16" />
            <p className="eyebrow mt-6">Propunere pentru {site.cityHall}</p>
            <h1 id="s0" className="h-display mt-3 text-5xl text-petrol md:text-7xl">Viitorul Tecuciului</h1>
            <p className="mt-5 text-2xl text-ardezie">O platformă prin care locuitorii propun idei, le votează, raportează probleme și văd ce face primăria cu ele.</p>
            <p className="mt-8 font-semibold">Realizat de {site.author.company} · {site.author.name}</p>
          </div>
          <CityScene className="w-full" />
        </div>
      </section>

      <Slide n={1} eyebrow="Problema" title="Locuitorii nu au un canal clar prin care să fie ascultați">
        <ul className="grid gap-5 md:grid-cols-3">
          <Item icon={MessageSquareWarning} t="Sesizări împrăștiate" d="Ideile și nemulțumirile ajung pe Facebook, la telefon sau la ghișeu. Multe se pierd și nimeni nu vede ce se întâmplă cu ele." />
          <Item icon={Eye} t="Lipsă de vizibilitate" d="Primăria face lucruri bune, dar oamenii nu le văd legate de cererile lor. Încrederea scade." />
          <Item icon={Users} t="Tinerii nu se implică" d="Generația care trăiește pe telefon nu găsește o cale simplă de a contribui la oraș." />
        </ul>
      </Slide>

      <Slide n={2} eyebrow="Soluția" title="Un singur loc, simplu, pentru tot orașul" dark>
        <ul className="grid gap-5 md:grid-cols-4">
          <Item dark icon={Lightbulb} t="Propui" d="O idee în 3 minute, cu locul pe hartă." />
          <Item dark icon={Users} t="Comunitatea votează" d="Ideile importante ies singure în față." />
          <Item dark icon={Building2} t="Primăria răspunde" d={`Oficial, la peste ${site.threshold} de voturi, în ${site.responseDays} de zile [propunere].`} />
          <Item dark icon={Wrench} t="Vezi progresul" d="De la aprobare la realizare, pas cu pas." />
        </ul>
        <p className="mt-8 text-white/85">Plus: raportarea rapidă a problemelor (gropi, becuri, gunoi), anunțuri publice, evenimente, voluntariat și bugetare participativă.</p>
        <Link href="/" className="no-print btn btn-light mt-6">Vezi demo-ul funcțional<ArrowRight className="size-4" aria-hidden /></Link>
      </Slide>

      <Slide n={3} eyebrow="Beneficii pentru oraș" title="Un Tecuci mai sigur, mai curat și mai activ">
        <ul className="grid gap-5 md:grid-cols-3">
          <Item icon={Sparkles} t="Probleme rezolvate mai repede" d="Sesizările ajung direct, cu poză și locație exactă. Nimic nu se pierde." />
          <Item icon={Users} t="Comunitate implicată" d="Oamenii devin parte din soluție: voluntariat, curățenie, plantări." />
          <Item icon={Smartphone} t="Accesibil oricui" d="Text mare, contrast ridicat, limbaj simplu. Merge pe orice telefon." />
        </ul>
      </Slide>

      <Slide n={4} eyebrow="Beneficii pentru primărie" title="Transparență, imagine și decizii bazate pe date">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <Item icon={Eye} t="Transparență" d="Fiecare idee are un status public. Munca primăriei devine vizibilă." />
          <Item icon={Megaphone} t="Imagine modernă" d="Tecuciul, printre orașele care ascultă digital de cetățeni." />
          <Item icon={BarChart3} t="Decizii pe date" d="Știi ce contează cel mai mult, pe cartiere și categorii, înainte de buget." />
          <Item icon={GraduationCap} t="Tinerii implicați" d="Un canal în care tinerii chiar intră: vot, propuneri, voluntariat." />
        </ul>
      </Slide>

      <Slide n={5} eyebrow="Exemple din România" title="Orașe care deja își întreabă locuitorii">
        <ul className="grid gap-5 md:grid-cols-2">
          {[
            ["Cluj-Napoca", "Printre primele orașe din țară care au folosit bugetarea participativă, cu propuneri și vot online ale locuitorilor."],
            ["Sibiu", "A organizat programe în care locuitorii propun și votează proiecte pentru oraș."],
            ["Oradea", "Folosește instrumente digitale de consultare și implicare a cetățenilor."],
            ["Brașov", "A derulat procese de bugetare participativă cu proiecte propuse de locuitori."],
          ].map(([c, d]) => (
            <li key={c} className="card flex gap-4 p-6"><MapPin className="size-7 shrink-0 text-tera-d" aria-hidden /><div><h3 className="h3 text-xl">{c}</h3><p className="mt-1 text-ardezie">{d}</p></div></li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ardezie">Prezentare generală, fără cifre. Detaliile fiecărui program se verifică pe site-urile oficiale ale primăriilor respective.</p>
      </Slide>

      <Slide n={6} eyebrow="Cum ar funcționa în Tecuci" title="Pe măsura unui oraș de aproximativ 40.000 de locuitori">
        <ol className="grid gap-4 md:grid-cols-2">
          {[
            "O persoană desemnată din primărie verifică zilnic ideile și sesizările noi (aprox. 30 de minute pe zi).",
            "Sesizările punctuale merg direct la serviciul responsabil (iluminat, salubritate, drumuri).",
            `Ideile care trec de ${site.threshold} de voturi primesc răspuns oficial în ${site.responseDays} de zile [propunere].`,
            "Anunțurile importante (apă, curent, lucrări) se publică o singură dată și ajung la cei abonați.",
            "O dată pe an, o parte din buget merge la proiectele votate de locuitori [propunere: X lei].",
            "Rezultatele se publică trimestrial pe pagina „Transparență”.",
          ].map((t, i) => <li key={i} className="card flex gap-4 p-5"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-petrol font-bold text-white">{i + 1}</span><p className="text-lg">{t}</p></li>)}
        </ol>
      </Slide>

      <Slide n={7} eyebrow="Plan-pilot" title="3 luni pentru a vedea rezultatele" dark>
        <ol className="grid gap-5 md:grid-cols-3">
          {[
            ["Luna 1 · Pregătire", ["Adaptarea platformei la identitatea orașului", "Instruirea echipei primăriei", "Regulile comunității și politica GDPR finale"]],
            ["Luna 2 · Lansare", ["Lansare publică și comunicare locală", "Primele idei și sesizări", "Întâlnire cu cetățenii într-un cartier-pilot"]],
            ["Luna 3 · Evaluare", ["Primele răspunsuri oficiale", "Raport cu cifrele pilotului", "Decizia de continuare și extindere"]],
          ].map(([t, items]) => (
            <li key={t as string} className="rounded-2xl border border-white/15 bg-white/5 p-6">
              <CalendarRange className="size-8 text-tera" aria-hidden />
              <h3 className="h3 mt-3 text-xl">{t}</h3>
              <ul className="mt-3 space-y-2">{(items as string[]).map((x) => <li key={x} className="flex gap-2 text-white/85"><Check className="mt-1 size-4 shrink-0 text-tera" aria-hidden />{x}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Slide>

      <Slide n={8} eyebrow="Ce oferă Manotek" title="Dezvoltare, mentenanță și sprijin pentru echipă">
        <ul className="grid gap-5 md:grid-cols-3">
          <Item icon={Wrench} t="Dezvoltare" d="Platforma completă, cu backend sigur, autentificare și panou de administrare." />
          <Item icon={LifeBuoy} t="Mentenanță" d="Actualizări, securitate, copii de siguranță și suport tehnic." />
          <Item icon={GraduationCap} t="Instruirea echipei" d="Sesiuni practice și ghid scris pentru angajații primăriei." />
        </ul>
        <p className="mt-6 text-ardezie">Costuri și termene: <span className="tbd">[de completat după discuție]</span></p>
      </Slide>

      <section className="slide flex min-h-[80svh] items-center bg-petrol-2 py-16 text-white" aria-labelledby="s9">
        <div className="container-x">
          <p className="eyebrow !text-[#a8d5bd]">09 · Contact</p>
          <h2 id="s9" className="h-display mt-3 text-4xl md:text-6xl">Hai să construim Tecuciul împreună.</h2>
          <div className="mt-10 grid gap-4 text-xl md:grid-cols-3">
            <p className="font-semibold">{site.author.name}<br /><span className="font-normal text-white/75">{site.author.company}</span></p>
            <a href={site.author.phoneHref} className="flex items-center gap-3 hover:underline"><Phone className="size-6 text-tera" aria-hidden />{site.author.phone}</a>
            <a href={`mailto:${site.author.email}`} className="flex items-center gap-3 break-all hover:underline"><Mail className="size-6 shrink-0 text-tera" aria-hidden />{site.author.email}</a>
          </div>
          <p className="mt-10 text-sm text-white/70">{site.demoBanner}</p>
        </div>
      </section>
    </div>
  );
}
