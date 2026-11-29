import { PageHero } from "@/components/ui";
import { EventCard, EventsCalendar } from "@/components/events";
import { events } from "@/content/events";
import { SITE_URL, pageMeta } from "@/lib/utils";

export const metadata = pageMeta("Evenimente comunitare", "Curățenie de primăvară, plantări de copaci, întâlniri cu cetățenii, festivaluri și competiții sportive în Tecuci.", "/evenimente/");

export default function Page() {
  const list = [...events].sort((a, b) => a.start.localeCompare(b.start));
  const ld = list.map((e) => ({
    "@context": "https://schema.org", "@type": "Event", name: e.title, description: e.description + " (eveniment demo)",
    startDate: e.start + ":00+02:00", endDate: e.end + ":00+02:00", eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", image: [`${SITE_URL}/og.jpg`],
    location: { "@type": "Place", name: e.place, address: { "@type": "PostalAddress", addressLocality: "Tecuci", addressRegion: "Galați", addressCountry: "RO" } },
    organizer: { "@type": "Organization", name: "Viitorul Tecuciului (demo)", url: SITE_URL + "/" },
    isAccessibleForFree: true,
  }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero eyebrow="În comunitate" title="Evenimente comunitare" intro="Vino alături de vecini: curățenie, plantări, întâlniri, festivaluri și sport. Apasă „Particip” ca să știm câți venim." />
      <div className="container-x grid gap-8 py-10 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-5">{list.map((e) => <EventCard key={e.id} e={e} />)}</div>
        <aside className="order-first lg:order-none lg:sticky lg:top-24 lg:self-start"><EventsCalendar /></aside>
      </div>
    </>
  );
}
