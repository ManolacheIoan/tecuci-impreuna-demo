import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { ReportsList } from "./ReportsList";

export const metadata = pageMeta("Probleme raportate", "Problemele raportate de locuitori în Tecuci și stadiul lor: primite, în lucru sau rezolvate.", "/probleme/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Sesizări" title="Probleme raportate" intro="Vezi ce au semnalat locuitorii și cât de repede se rezolvă.">
        <Link href="/raporteaza/" className="btn btn-primary mt-6"><AlertTriangle className="size-4" aria-hidden />Raportează o problemă</Link>
      </PageHero>
      <ReportsList />
    </>
  );
}
