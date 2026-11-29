import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ideas } from "@/content/ideas";
import { IdeaDetail } from "@/components/IdeaDetail";
import { pageMeta } from "@/lib/utils";

export const dynamicParams = false;
export function generateStaticParams() { return ideas.map((i) => ({ id: i.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const i = ideas.find((x) => x.id === id);
  if (!i) return {};
  return pageMeta(i.title, `${i.summary} Idee propusă de un locuitor pe platforma Viitorul Tecuciului (demo).`, `/idei/${i.id}/`);
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!ideas.some((i) => i.id === id)) notFound();
  return <IdeaDetail id={id} />;
}
