import { PageHero, Photo } from "@/components/ui";
import { EventCard } from "@/components/events";
import { events } from "@/content/events";
import { pageMeta } from "@/lib/utils";
import { VolunteerForm } from "./VolunteerForm";

export const metadata = pageMeta("Voluntariat", "Vrei să ajuți Tecuciul? Înscrie-te ca voluntar la plantări, curățenie, evenimente și activități pentru vârstnici sau copii.", "/voluntariat/");

export default function Page() {
  const actions = events.filter((e) => e.volunteer).sort((a, b) => a.start.localeCompare(b.start));
  return (
    <>
      <PageHero eyebrow="Voluntariat" title="Câteva ore pot schimba un cartier" intro="Spune-ne ce îți place să faci și când ai timp. Te anunțăm când apare o acțiune potrivită." />
      <div className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <Photo k="plantare" className="aspect-[16/9] rounded-[1.25rem]" sizes="(min-width:1024px) 50vw, 100vw" />
          <VolunteerForm />
        </div>
        <section aria-labelledby="act-h">
          <h2 id="act-h" className="h2 mb-5 text-petrol">Acțiuni de voluntariat viitoare</h2>
          <div className="space-y-5">{actions.map((e) => <EventCard key={e.id} e={e} />)}</div>
        </section>
      </div>
    </>
  );
}
