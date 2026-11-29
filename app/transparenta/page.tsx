import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { Dashboard } from "./Dashboard";

export const metadata = pageMeta("Transparență", "Cifrele platformei Viitorul Tecuciului: idei pe categorii și status, voturi pe lună, timp de răspuns, zone active și rata de rezolvare a problemelor.", "/transparenta/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Transparență" title="Ce se întâmplă cu ideile voastre" intro="Toate cifrele sunt publice. În acest demo, ele sunt exemple (date demo)." />
      <Dashboard />
    </>
  );
}
