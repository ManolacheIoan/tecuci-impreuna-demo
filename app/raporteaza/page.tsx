import Link from "next/link";
import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { ReportForm } from "./ReportForm";

export const metadata = pageMeta("Raportează o problemă", "Ai văzut o groapă, un bec ars sau gunoi abandonat în Tecuci? Raportează problema în mai puțin de un minut.", "/raporteaza/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Raportează o problemă" title="Ai observat ceva în neregulă?" intro="Pentru probleme punctuale: gropi, becuri arse, gunoi abandonat, câini fără stăpân, mobilier stricat. Durează mai puțin de un minut.">
        <p className="mt-4 text-ardezie">Pentru urgențe sună la <strong className="text-ink">112</strong>. Pentru idei mai mari, <Link href="/propune/" className="font-semibold text-petrol underline">propune o idee</Link>.</p>
      </PageHero>
      <div className="container-x py-10"><ReportForm /></div>
    </>
  );
}
