import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { CityMap } from "./CityMap";

export const metadata = pageMeta("Harta orașului", "Harta interactivă a Tecuciului cu ideile locuitorilor și problemele raportate, pe categorii și cartiere.", "/harta/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Harta orașului" title="Tecuciul pe hartă" intro="Toate ideile și problemele raportate, într-un singur loc. Alege categoriile care te interesează." />
      <CityMap />
    </>
  );
}
