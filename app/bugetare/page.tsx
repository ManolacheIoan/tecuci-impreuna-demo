import { Coins, FileCheck2, Vote, Hammer } from "lucide-react";
import { PageHero, SectionHead } from "@/components/ui";
import { budgetStages } from "@/content/budget";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/utils";
import { BudgetVoting } from "./Budget";

export const metadata = pageMeta("Bugetare participativă", "Locuitorii din Tecuci decid direct cum se cheltuie o parte din bugetul orașului. Vezi proiectele în competiție și votează până la 3.", "/bugetare/");

const icons = [Coins, FileCheck2, Vote, Hammer];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Bugetare participativă" title="Tu decizi pe ce se cheltuie banii" intro="O parte din bugetul orașului este pusă deoparte pentru proiectele propuse și votate de locuitori.">
        <div className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
          <Coins className="size-6 text-tera-d" aria-hidden /><span className="font-semibold">Buget simbolic pentru acest an:</span><span className="tbd">{site.budgetTotal}</span>
        </div>
      </PageHero>

      <section className="container-x py-12">
        <SectionHead eyebrow="Cum funcționează" title="Patru etape, un calendar clar" intro="Calendarul de mai jos este o propunere și poate fi adaptat de primărie." />
        <ol className="grid gap-4 md:grid-cols-4">
          {budgetStages.map((s, i) => {
            const I = icons[i];
            return (
              <li key={s.id} className="card relative p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-petrol-50 text-petrol"><I className="size-6" aria-hidden /></span>
                <p className="mt-4 text-sm font-semibold text-salvie-d">Etapa {i + 1} · <span className="tbd">{s.period}</span></p>
                <h3 className="h3 mt-1 text-xl">{s.label}</h3>
                <p className="mt-1 text-ardezie">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="container-x pb-6">
        <SectionHead eyebrow="În competiție" title="Proiecte în competiție" intro="Exemple de proiecte. Poți vota maximum 3." />
        <BudgetVoting />
      </section>
    </>
  );
}
