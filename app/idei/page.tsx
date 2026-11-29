import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { IdeasBrowser } from "./IdeasBrowser";

export const metadata = pageMeta("Idei pentru Tecuci", "Ideile propuse de locuitorii din Tecuci: filtrează pe categorii și cartiere, votează ce contează și urmărește ce face primăria cu ele.", "/idei/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Centrul platformei" title="Idei pentru Tecuci" intro="Susține ideile cu care ești de acord. Cele care trec de 100 de voturi primesc un răspuns oficial de la primărie.">
        <Link href="/propune/" className="btn btn-primary mt-6"><Plus className="size-4" aria-hidden />Propune o idee</Link>
      </PageHero>
      <Suspense fallback={<div className="container-x py-20 text-ardezie">Se încarcă ideile…</div>}><IdeasBrowser /></Suspense>
    </>
  );
}
