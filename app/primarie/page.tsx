import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { AdminPanel } from "./AdminPanel";

export const metadata: Metadata = { title: "Pentru primărie (demo)", description: "Demo de interfață de administrare: moderare idei, schimbare status, răspuns oficial, publicare anunțuri.", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Pentru primărie" title="Panoul echipei primăriei" intro="Cum ar lucra zilnic echipa: verifică ideile noi, actualizează statusurile, răspunde oficial și publică anunțuri." />
      <AdminPanel />
    </>
  );
}
