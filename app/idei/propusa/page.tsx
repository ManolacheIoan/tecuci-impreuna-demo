"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { IdeaDetail } from "@/components/IdeaDetail";

/** Ideile trimise din formular (salvate local) nu au pagină statică; le afișăm după ?id=. */
function Inner() {
  const id = useSearchParams().get("id") ?? "";
  return <IdeaDetail id={id} />;
}
export default function Page() {
  return <Suspense><Inner /></Suspense>;
}
