import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Megaphone, MapPin } from "lucide-react";
import { announcements } from "@/content/announcements";
import { announcementTypes, site, zoneById } from "@/content/site";
import { DemoTag } from "@/components/ui";
import { PriorityBadge } from "../AnnouncementsBrowser";
import { SITE_URL, fmtDate, pageMeta } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() { return announcements.map((a) => ({ id: a.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const a = announcements.find((x) => x.id === id);
  return a ? pageMeta(a.title, a.excerpt + " (anunț demo)", `/anunturi/${a.id}/`) : {};
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = announcements.find((x) => x.id === id);
  if (!item) notFound();
  const others = announcements.filter((x) => x.id !== item.id).slice(0, 3);
  const ld = {
    "@context": "https://schema.org", "@type": "NewsArticle", headline: item.title, description: item.excerpt,
    datePublished: item.date, inLanguage: "ro-RO", mainEntityOfPage: `${SITE_URL}/anunturi/${item.id}/`,
    image: [`${SITE_URL}/og.jpg`], author: { "@type": "Organization", name: site.name }, publisher: { "@type": "Organization", name: "Manotek" },
  };
  return (
    <article className="container-x max-w-3xl py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/anunturi/" className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol hover:underline"><ArrowLeft className="size-4" aria-hidden />Toate anunțurile</Link>
      <p className="mt-6 flex flex-wrap items-center gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 font-semibold text-petrol"><Megaphone className="size-4" aria-hidden />{announcementTypes[item.type]}</span>
        <PriorityBadge p={item.priority} /><span className="text-ardezie">{fmtDate(item.date)}</span>
        {item.zone && <span className="inline-flex items-center gap-1 text-ardezie"><MapPin className="size-3.5" aria-hidden />{zoneById[item.zone].label}</span>}
        <DemoTag>anunț demo</DemoTag>
      </p>
      <h1 className="h-display mt-3 text-3xl text-petrol md:text-5xl">{item.title}</h1>
      <p className="mt-4 text-xl text-ardezie">{item.excerpt}</p>
      <div className="card mt-8 space-y-4 p-6 text-[1.08rem] md:p-8">
        {item.body.map((p, n) => <p key={n}>{p.split(/(\[[^\]]+\])/).map((part, k) => part.startsWith("[") ? <span key={k} className="tbd">{part}</span> : part)}</p>)}
      </div>
      <p className="mt-4 text-sm text-ardezie">Acesta este un anunț exemplu, creat pentru demonstrație. Nu reprezintă o comunicare oficială a {site.cityHall.replace("Primăria", "Primăriei")}.</p>
      <h2 className="h3 mt-12 text-xl text-petrol">Alte anunțuri</h2>
      <ul className="mt-4 space-y-3">
        {others.map((o) => <li key={o.id}><Link href={`/anunturi/${o.id}/`} className="card block p-4 font-semibold hover:border-petrol">{o.title}<span className="block text-sm font-normal text-ardezie">{fmtDate(o.date)}</span></Link></li>)}
      </ul>
    </article>
  );
}
