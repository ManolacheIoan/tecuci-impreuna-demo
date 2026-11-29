import Link from "next/link";
import { PenLine, Users, Building2, Hammer, CalendarDays, MapPin, Quote, ShieldCheck } from "lucide-react";
import { IdeaArt } from "@/components/art";
import { Hero } from "@/components/hero";
import { Photo, SectionHead, DemoTag } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { LiveStats, TopIdeas, NewsStrip, MapPreview, Newsletter, ArrowLink } from "@/components/home";
import { ideas } from "@/content/ideas";
import { events } from "@/content/events";
import { site, zoneById, eventTypes } from "@/content/site";
import type { ImageKey } from "@/content/images";
import { fmtDate, fmtTime } from "@/lib/utils";
import { ActionTiles, Facts, IdeaOrProblem, StatusJourney, Faq, HelpBox, faq } from "@/components/guide";

const steps = [
  { icon: PenLine, title: "Propui", text: "Scrii ideea ta în câțiva pași simpli: ce problemă rezolvă și unde." },
  { icon: Users, title: "Comunitatea votează", text: "Vecinii susțin ideile care contează pentru ei." },
  { icon: Building2, title: "Primăria analizează și răspunde", text: `Peste ${site.threshold} de voturi, primești un răspuns oficial în ${site.responseDays} de zile.` },
  { icon: Hammer, title: "Se implementează", text: "Urmărești pas cu pas progresul, până la final." },
];

const changed: { id: string; img?: ImageKey }[] = [
  { id: "loc-de-joaca-modern-cartier-est", img: "joaca" },
  { id: "treceri-pietoni-iluminate", img: "iluminat" },
  { id: "containere-reciclare-blocuri" },
];

export default function Home() {
  const upcoming = [...events].sort((a, b) => a.start.localeCompare(b.start)).slice(0, 3);
  return (
    <>
      <Hero />

      {/* CIFRE */}
      <section className="container-x pt-10 md:pt-14" aria-label="Cifrele platformei">
        <LiveStats strip />
      </section>

      {/* CE POȚI FACE */}
      <section className="container-x py-14 md:py-20" aria-labelledby="actiuni-h">
        <div className="mb-8 max-w-2xl md:mb-10">
          <p className="eyebrow mb-2">Începe de aici</p>
          <h2 id="actiuni-h" className="h2 text-petrol">Ce poți face pe platformă</h2>
          <p className="mt-3 text-lg text-ardezie">Alege ce vrei să faci. Fiecare pas e explicat pe pagină, pe înțelesul tuturor.</p>
        </div>
        <ActionTiles />
      </section>

      {/* PE SCURT */}
      <section className="border-y border-linie bg-salvie-50/60 py-14 md:py-20" aria-labelledby="pescurt-h">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
          <div>
            <p className="eyebrow mb-2">Pe scurt</p>
            <h2 id="pescurt-h" className="h2 text-petrol">Ce este {site.name}?</h2>
            <p className="mt-4 text-lg text-ardezie">Gândește-te la o cutie de sugestii a orașului, doar că toată lumea vede ce s-a propus, cine susține și ce răspunde primăria.</p>
            <Link href="/ghid/" className="btn btn-ghost mt-6">Ghidul complet, pas cu pas</Link>
          </div>
          <Facts />
        </div>
      </section>

      {/* CUM FUNCȚIONEAZĂ */}
      <section className="bg-petrol py-16 text-white md:py-20">
        <div className="container-x">
          <p className="eyebrow mb-2 !text-[#a8d5bd]">Simplu, în 4 pași</p>
          <h2 className="h2 max-w-2xl">Cum funcționează</h2>
          <ol className="relative mt-10 grid gap-5 md:grid-cols-4">
            <li role="presentation" aria-hidden className="pointer-events-none absolute inset-x-[12%] top-[3.4rem] hidden border-t-2 border-dashed border-white/25 md:block" />
            {steps.map((s, n) => (
              <li key={s.title} className="h-full"><Reveal delay={n * 0.1} className="h-full">
                <div className="relative h-full rounded-2xl bg-transparent p-2 md:text-center [&>svg]:md:mx-auto [&>span]:md:mx-auto">
                  <span className="relative z-10 grid size-14 place-items-center rounded-full bg-tera-d font-hand text-3xl font-bold text-white ring-8 ring-petrol" aria-hidden>{n + 1}</span>
                  <s.icon className="mt-5 size-7 text-tera" aria-hidden />
                  <h3 className="h3 mt-4 text-xl">{s.title}</h3>
                  <p className="mt-2 text-white/80">{s.text}</p>
                </div>
              </Reveal></li>
            ))}
          </ol>
          <div className="mt-14 border-t border-white/15 pt-10">
            <h3 className="h3 text-xl">Ce înseamnă fiecare etichetă de pe o idee</h3>
            <p className="mt-1 mb-6 text-white/75">Așa știi oricând unde a ajuns o propunere.</p>
            <StatusJourney dark />
          </div>
        </div>
      </section>

      {/* IDEE SAU PROBLEMĂ */}
      <section className="container-x py-14 md:py-20" aria-labelledby="iop-h">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="eyebrow mb-2">Nu știi ce să alegi?</p>
          <h2 id="iop-h" className="h2 text-petrol">Idee sau problemă?</h2>
          <p className="mt-3 text-lg text-ardezie">Diferența e simplă: o idee aduce ceva nou, o problemă înseamnă ceva stricat.</p>
        </div>
        <IdeaOrProblem />
      </section>

      {/* TOP IDEI */}
      <section className="container-x py-14 md:py-20">
        <SectionHead eyebrow="Cele mai susținute" title="Ideile care adună cele mai multe voturi" intro="Fiecare vot contează. Ideile care trec de 100 de voturi primesc un răspuns oficial." action={{ href: "/idei/", label: "Toate ideile" }} />
        <TopIdeas />
      </section>

      {/* ANUNȚURI */}
      <section className="border-y border-linie bg-white py-12">
        <div className="container-x">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div><p className="eyebrow mb-1">Noutăți</p><h2 className="h3 text-2xl text-petrol">Ultimele anunțuri</h2></div>
            <ArrowLink href="/anunturi/">Toate anunțurile</ArrowLink>
          </div>
          <NewsStrip />
        </div>
      </section>

      {/* CE S-A SCHIMBAT */}
      <section className="container-x py-14 md:py-20">
        <SectionHead eyebrow="Rezultate" title="Ce s-a schimbat" intro="Idei propuse de locuitori și duse până la capăt. Exemple pentru demo." />
        <div className="grid gap-6 md:grid-cols-3">
          {changed.map(({ id, img }, n) => {
            const i = ideas.find((x) => x.id === id)!;
            return (
              <Reveal key={id} delay={n * 0.08}>
                <article className="card overflow-hidden">
                  <div className="grid grid-cols-2">
                    <figure className="relative">
                      <IdeaArt category={i.category} className="aspect-square grayscale" />
                      <figcaption className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold text-ardezie">Înainte</figcaption>
                    </figure>
                    <figure className="relative">
                      {img ? <Photo k={img} className="aspect-square" label={false} sizes="(min-width:768px) 17vw, 50vw" /> : <IdeaArt category={i.category} className="aspect-square" />}
                      <figcaption className="absolute left-2 top-2 rounded-full bg-salvie-d px-2 py-0.5 text-xs font-semibold text-white">După · exemplu</figcaption>
                    </figure>
                  </div>
                  <div className="p-5">
                    <h3 className="h3 text-lg"><Link href={`/idei/${i.id}/`} className="hover:underline">{i.title}</Link></h3>
                    <p className="mt-1 text-sm text-ardezie">{i.votes} voturi · propusă de {i.author}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* HARTĂ */}
      <section className="container-x py-14 md:py-20">
        <SectionHead eyebrow="Pe hartă" title="Ce se întâmplă în cartierul tău" intro="Ideile (pini colorați pe categorii) și problemele raportate (pătrate)." action={{ href: "/harta/", label: "Deschide harta" }} />
        <div className="card overflow-hidden p-1.5"><MapPreview /></div>
      </section>

      {/* EVENIMENTE */}
      <section className="container-x pb-14 md:pb-20">
        <SectionHead eyebrow="În comunitate" title="Evenimente care urmează" action={{ href: "/evenimente/", label: "Toate evenimentele" }} />
        <div className="grid gap-5 md:grid-cols-3">
          {upcoming.map((e) => (
            <Link key={e.id} href={`/evenimente/#${e.id}`} className="card flex gap-4 p-5 hover:border-petrol">
              <div className="grid size-16 shrink-0 place-items-center rounded-2xl bg-tera-50 text-center leading-tight text-tera-d">
                <span><span className="block font-display text-2xl font-extrabold">{Number(e.start.slice(8, 10))}</span><span className="text-xs font-semibold uppercase">{fmtDate(e.start, true).split(" ")[1]}</span></span>
              </div>
              <div>
                <p className="text-[0.8rem] font-semibold text-salvie-d">{eventTypes[e.type]}</p>
                <h3 className="h3 text-[1.05rem]">{e.title}</h3>
                <p className="mt-1 flex items-center gap-1 text-sm text-ardezie"><CalendarDays className="size-3.5" aria-hidden />{fmtTime(e.start)} · <MapPin className="size-3.5" aria-hidden />{zoneById[e.zone].label}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* MESAJ + ANGAJAMENT */}
      <section className="container-x grid gap-6 pb-14 md:pb-20 lg:grid-cols-2">
        <div className="card relative p-7 md:p-9">
          <Quote className="size-10 text-salvie" aria-hidden />
          <h2 className="h3 mt-3 text-2xl text-petrol">Mesajul primarului</h2>
          <p className="mt-3 text-lg"><span className="tbd">{site.mayorMessage}</span></p>
          <p className="mt-4 text-sm text-ardezie">{site.cityHall}</p>
        </div>
        <div className="relative overflow-hidden rounded-[1.25rem] bg-salvie-50 p-7 md:p-9">
          <ShieldCheck className="size-10 text-salvie-d" aria-hidden />
          <h2 className="h3 mt-3 text-2xl text-petrol">Angajamentul de transparență</h2>
          <p className="mt-3 text-xl font-semibold leading-snug text-ink">„Primăria răspunde oficial la orice idee care trece de {site.threshold} de voturi, în maximum {site.responseDays} de zile.”</p>
          <p className="mt-4"><DemoTag>[propunere]</DemoTag></p>
        </div>
      </section>

      {/* ÎNTREBĂRI */}
      <section className="container-x grid gap-6 pb-14 md:pb-20 lg:grid-cols-[2fr_1fr]" aria-labelledby="faq-h">
        <div>
          <p className="eyebrow mb-2">Întrebări frecvente</p>
          <h2 id="faq-h" className="h2 mb-6 text-petrol">Ce întreabă oamenii cel mai des</h2>
          <Faq items={faq.slice(0, 6)} />
        </div>
        <div className="lg:pt-[5.5rem]"><HelpBox /></div>
      </section>

      {/* NEWSLETTER */}
      <section className="container-x">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-petrol-2 px-6 py-10 text-white md:px-12 md:py-14">
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="h2">Primește noutățile despre Tecuci</h2>
              <p className="mt-3 text-white/80">O dată pe lună: idei noi, rezultate și evenimente. Fără spam, te dezabonezi oricând.</p>
            </div>
            <Newsletter />
          </div>
        </div>
      </section>
    </>
  );
}
