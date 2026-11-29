"use client";
import Link from "next/link";
import { useMemo } from "react";
import { Clock, Gauge, CheckCircle2, Lightbulb } from "lucide-react";
import { useIdeas, useReports, useStats } from "@/data/hooks";
import { categories, statuses, zones } from "@/content/site";
import { ChartCard, HBars, VBars, AreaLine } from "@/components/charts";
import { DemoTag, StatusPill } from "@/components/ui";
import { ideaHref } from "@/components/map";

const monthNames = ["ian.", "feb.", "mar.", "apr.", "mai", "iun.", "iul.", "aug.", "sept.", "oct.", "nov."];
/** Voturi pe lună — serie demo (nu se calculează din date reale). */
const votesByMonth = [210, 265, 480, 520, 610, 455, 390, 420, 560, 640, 702];

export function Dashboard() {
  const ideas = useIdeas();
  const reports = useReports();
  const stats = useStats();

  const byCat = useMemo(() => categories.map((c) => ({ name: c.short, value: ideas.filter((i) => i.category === c.id).length })).filter((r) => r.value).sort((a, b) => b.value - a.value), [ideas]);
  const byStatus = useMemo(() => statuses.map((s) => ({ name: s.label, value: ideas.filter((i) => i.status === s.id).length })), [ideas]);
  const byZone = useMemo(() => zones.map((z) => ({ name: z.label, value: ideas.filter((i) => i.zone === z.id).length + reports.filter((r) => r.zone === z.id).length })).sort((a, b) => b.value - a.value), [ideas, reports]);
  const months = monthNames.map((n, i) => ({ name: n, value: votesByMonth[i] }));
  const responseTime = [{ name: "iul.", value: 26 }, { name: "aug.", value: 22 }, { name: "sept.", value: 19 }, { name: "oct.", value: 17 }, { name: "nov.", value: 14 }];
  const solvedRate = Math.round((stats.solvedReports / Math.max(1, stats.reports)) * 100);
  const approved = ideas.filter((i) => ["aprobata", "lucru", "realizata"].includes(i.status));

  const tiles = [
    { icon: Lightbulb, label: "idei propuse", value: String(stats.ideas) },
    { icon: Clock, label: "timp mediu de răspuns", value: "14 zile" },
    { icon: Gauge, label: "rata de rezolvare a problemelor", value: solvedRate + "%" },
    { icon: CheckCircle2, label: "timp mediu de rezolvare", value: String(stats.avgFixDays).replace(".", ",") + " zile" },
  ];

  return (
    <div className="container-x space-y-8 py-10">
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((t) => (
          <div key={t.label} className="card p-5">
            <t.icon className="size-5 text-salvie-d" aria-hidden />
            <dd className="mt-2 font-display text-3xl font-extrabold text-petrol md:text-4xl">{t.value}</dd>
            <dt className="text-ardezie">{t.label}</dt>
          </div>
        ))}
      </dl>

      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Idei pe categorii" rows={byCat} unit="idei"><HBars rows={byCat} unit="idei" /></ChartCard>
        <ChartCard title="Idei pe status" rows={byStatus} unit="idei"><HBars rows={byStatus} unit="idei" /></ChartCard>
        <ChartCard title="Voturi pe lună, 2026" rows={months} unit="voturi"><AreaLine rows={months} unit="voturi" /></ChartCard>
        <ChartCard title="Timpul mediu de răspuns al primăriei" note="În zile, pentru ideile care au trecut de 100 de voturi." rows={responseTime} unit="zile"><VBars rows={responseTime} unit="zile" /></ChartCard>
        <ChartCard title="Zonele cu cele mai multe propuneri și sesizări" rows={byZone} unit="propuneri"><HBars rows={byZone} unit="propuneri" /></ChartCard>
        <figure className="card p-5 md:p-6">
          <figcaption className="flex items-start justify-between gap-2"><h2 className="h3 text-lg">Rata de rezolvare a problemelor</h2><DemoTag /></figcaption>
          <p className="mt-6 font-display text-6xl font-extrabold text-petrol">{solvedRate}%</p>
          <p className="mt-1 text-ardezie">{stats.solvedReports} din {stats.reports} probleme raportate au fost rezolvate.</p>
          <div className="mt-6 h-4 overflow-hidden rounded-full bg-crem" role="img" aria-label={`${solvedRate}% rezolvate`}>
            <div className="h-full rounded-full bg-salvie-d" style={{ width: solvedRate + "%" }} />
          </div>
          <Link href="/probleme/" className="mt-6 inline-block font-semibold text-petrol underline">Vezi toate problemele</Link>
        </figure>
      </div>

      <section className="card overflow-hidden" aria-labelledby="tab-h">
        <div className="flex flex-wrap items-center justify-between gap-2 p-5 md:p-6">
          <h2 id="tab-h" className="h3 text-xl text-petrol">Idei aprobate: buget, termen și progres</h2><DemoTag />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[44rem] text-left">
            <thead className="bg-crem text-sm text-ardezie">
              <tr><th scope="col" className="px-5 py-3">Idee</th><th scope="col" className="px-5 py-3">Status</th><th scope="col" className="px-5 py-3">Buget estimat</th><th scope="col" className="px-5 py-3">Termen</th><th scope="col" className="px-5 py-3">Progres</th></tr>
            </thead>
            <tbody>
              {approved.map((i) => (
                <tr key={i.id} className="border-t border-linie">
                  <td className="px-5 py-3 font-semibold"><Link href={ideaHref(i)} className="text-petrol hover:underline">{i.title}</Link></td>
                  <td className="px-5 py-3"><StatusPill status={i.status} /></td>
                  <td className="px-5 py-3"><span className="tbd">{i.budget ?? "[propunere: X lei]"}</span></td>
                  <td className="px-5 py-3 tabular-nums">{i.deadline ? i.deadline.split("-").reverse().join(".") : "finalizat"}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-crem"><div className="h-full rounded-full bg-salvie-d" style={{ width: (i.progress ?? 0) + "%" }} /></div>
                      <span className="text-sm tabular-nums">{i.progress ?? 0}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
