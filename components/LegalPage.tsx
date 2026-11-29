import { legal } from "@/content/legal";
import { PageHero, DemoTag } from "./ui";
import { pageMeta } from "@/lib/utils";

export const legalMeta = (slug: string) => pageMeta(legal[slug].title, legal[slug].intro, `/${slug}/`);

const rich = (t: string) => t.split(/(\[[^\]]+\])/).map((p, k) => (p.startsWith("[") ? <span key={k} className="tbd">{p}</span> : p));

export function LegalPage({ slug }: { slug: string }) {
  const d = legal[slug];
  return (
    <>
      <PageHero eyebrow="Informații legale" title={d.title} intro={d.intro}>
        <p className="mt-4"><DemoTag>text exemplu — de verificat</DemoTag></p>
      </PageHero>
      <div className="container-x max-w-3xl py-10">
        <div className="card space-y-8 p-6 md:p-10">
          {d.sections.map((s) => (
            <section key={s.h}>
              <h2 className="h3 text-xl text-petrol">{s.h}</h2>
              {s.p.length > 1 ? <ul className="mt-2 list-disc space-y-1.5 pl-5">{s.p.map((p) => <li key={p}>{rich(p)}</li>)}</ul> : <p className="mt-2">{rich(s.p[0])}</p>}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
