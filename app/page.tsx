import Link from "next/link";
import { Plus, TrendingUp, PenLine, Users, Building2, Hammer, CalendarDays, MapPin, Quote, ShieldCheck } from "lucide-react";
import { CityScene, IdeaArt } from "@/components/art";
import { Photo, SectionHead, DemoTag } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { LiveStats, TopIdeas, NewsStrip, MapPreview, Newsletter, ArrowLink } from "@/components/home";
import { ideas } from "@/content/ideas";
import { events } from "@/content/events";
import { site, zoneById, eventTypes } from "@/content/site";
import type { ImageKey } from "@/content/images";
import { fmtDate, fmtTime } from "@/lib/utils";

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
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-b from-petrol-50 via-cald to-cald">
        <div className="dot-grid absolute inset-x-0 top-0 h-80 opacity-70" aria-hidden />
        <div className="container-x relative grid items-center gap-10 py-12 md:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 shadow-sm">
              <span className="size-2 rounded-full bg-salvie" aria-hidden />Platforma civică a Tecuciului
            </p>
            <h1 className="h-display text-[2.4rem] text-petrol sm:text-5xl lg:text-[4rem]">
              Viitorul Tecuciului îl <span className="text-tera-d">construim împreună</span>
            </h1>
            <p className="mt-5 max-w-xl text-xl text-ardezie">Propune o idee, votează ce contează, vezi ce se schimbă.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/propune/" className="btn btn-primary !min-h-14 !px-7 text-lg"><Plus className="size-5" aria-hidden />Propune o idee</Link>
              <Link href="/idei/?sort=voturi" className="btn btn-ghost !min-h-14 !px-7 text-lg"><TrendingUp className="size-5" aria-hidden />Vezi cele mai votate</Link>
            </div>
            <p className="mt-6 flex items-center gap-2 text-[0.95rem] text-ardezie">
              <ShieldCheck className="size-4 text-salvie-d" aria-hidden />Apolitică, gratuită și deschisă tuturor locuitorilor.
            </p>
          </div>
          <div className="relative">
            <CityScene className="w-full drop-shadow-sm" />
            <div className="card absolute -bottom-6 left-4 hidden max-w-[16rem] p-4 sm:block">
              <p className="text-sm font-semibold text-salvie-d">Realizată recent</p>
              <p className="h3 mt-1 text-base">Loc de joacă modern în Cartierul Est</p>
              <p className="mt-1 text-sm text-ardezie">312 voturi · <span className="demo-tag">exemplu</span></p>
            </div>
          </div>
        </div>
      </section>

      {/* CIFRE */}
      <section className="container-x -mt-2 pb-6 pt-4 md:pt-8" aria-label="Cifrele platformei">
        <LiveStats />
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

      {/* CUM FUNCȚIONEAZĂ */}
      <section className="bg-petrol py-16 text-white md:py-20">
        <div className="container-x">
          <p className="eyebrow mb-2 !text-[#a8d5bd]">Simplu, în 4 pași</p>
          <h2 className="h2 max-w-2xl">Cum funcționează</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-4">
            {steps.map((s, n) => (
              <li key={s.title} className="h-full"><Reveal delay={n * 0.1} className="h-full">
                <div className="relative h-full rounded-2xl border border-white/15 bg-white/5 p-6">
                  <span className="font-display text-5xl font-extrabold text-white/15" aria-hidden>{n + 1}</span>
                  <s.icon className="mt-2 size-8 text-tera" aria-hidden />
                  <h3 className="h3 mt-4 text-xl">{s.title}</h3>
                  <p className="mt-2 text-white/80">{s.text}</p>
                </div>
              </Reveal></li>
            ))}
          </ol>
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
