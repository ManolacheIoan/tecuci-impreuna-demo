import { PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/utils";
import { AnnouncementsBrowser } from "./AnnouncementsBrowser";

export const metadata = pageMeta("Anunțuri și noutăți", "Anunțuri de interes public în Tecuci: lucrări pe străzi, întreruperi de apă și curent, colectarea deșeurilor, consultări publice și evenimente.", "/anunturi/");

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Anunțuri și noutăți" title="Ce trebuie să știi" intro="Lucrări, întreruperi, colectarea deșeurilor, consultări publice și rezultate. Toate exemplele de aici sunt demo." />
      <AnnouncementsBrowser />
    </>
  );
}
