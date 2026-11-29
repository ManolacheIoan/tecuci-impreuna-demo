import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { ProposeForm } from "./ProposeForm";

export const metadata = pageMeta("Propune o idee", "Ai o idee pentru Tecuci? Propune-o în câțiva pași simpli: titlu, descriere, locație pe hartă și poză.", "/propune/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Propune o idee" title="Ce ai schimba în Tecuci?" intro="Durează cam 3 minute. Ideea ta va fi verificată și publicată pentru vot." />
      <div className="container-x py-10"><ProposeForm /></div>
    </>
  );
}
