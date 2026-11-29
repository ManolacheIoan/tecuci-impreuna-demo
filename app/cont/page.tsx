import type { Metadata } from "next";
import { PageHero } from "@/components/ui";
import { Account } from "./Account";

export const metadata: Metadata = { title: "Contul meu", description: "Ideile tale, voturile, notificările și setările de abonare (demo).", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contul meu" title="Contul meu" intro="Ideile tale, voturile, notificările și abonările, într-un singur loc." />
      <Account />
    </>
  );
}
