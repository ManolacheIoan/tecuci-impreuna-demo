"use client";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Heart, MapPin, Check } from "lucide-react";
import { site, zoneById } from "@/content/site";
import type { Idea } from "@/content/types";
import { useApp } from "@/lib/store";
import { vote } from "@/data";
import { cn, fmtDate, fmtNum } from "@/lib/utils";
import { CategoryBadge, StatusPill, Photo } from "./ui";
import { IdeaArt } from "./art";
import { ideaHref } from "./map";

export function ThresholdBar({ votes, compact }: { votes: number; compact?: boolean }) {
  const pct = Math.min(100, Math.round((votes / site.threshold) * 100));
  const passed = votes >= site.threshold;
  return (
    <div>
      <div className={cn("h-2 overflow-hidden rounded-full bg-crem", compact && "h-1.5")}
        role="progressbar" aria-valuemin={0} aria-valuemax={site.threshold} aria-valuenow={Math.min(votes, site.threshold)} aria-label={`Progres spre pragul de ${site.threshold} de voturi`}>
        <motion.div className={cn("h-full rounded-full", passed ? "bg-salvie-d" : "bg-tera")}
          initial={{ width: 0 }} whileInView={{ width: pct + "%" }} viewport={{ once: true }} transition={{ duration: 0.9, ease: "easeOut" }} />
      </div>
      {!compact && (
        <p className="mt-1.5 text-[0.85rem] text-ardezie">
          {passed ? <>Pragul de {site.threshold} de voturi a fost atins</> : <>Încă {site.threshold - votes} voturi până la răspunsul oficial</>}
        </p>
      )}
    </div>
  );
}

export function VoteButton({ idea, size = "md" }: { idea: Idea; size?: "md" | "lg" }) {
  const voted = useApp((s) => s.votes.includes(idea.id));
  const hydrated = useApp((s) => s.hydrated);
  const [burst, setBurst] = useState(0);
  const reduce = useReducedMotion();
  const closed = idea.status === "respinsa" || idea.status === "realizata";
  const onClick = () => { if (vote(idea.id)) setBurst((b) => b + 1); };
  return (
    <button
      type="button" onClick={onClick} disabled={!hydrated || closed} aria-pressed={voted}
      aria-label={`${closed ? "Vot închis" : voted ? "Susții" : "Susțin"}: ideea „${idea.title}”, ${idea.votes} voturi${voted ? " (apasă din nou ca să retragi votul)" : ""}`}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-full border-2 font-semibold transition-colors disabled:cursor-not-allowed",
        size === "lg" ? "min-h-13 px-6 text-lg" : "min-h-11 px-4",
        closed ? "border-linie bg-crem text-ardezie" : voted ? "border-tera-d bg-tera-d text-white" : "border-tera-d/40 bg-white text-tera-d hover:border-tera-d hover:bg-tera-50",
      )}
    >
      <span className="relative grid place-items-center">
        <motion.span key={burst} initial={reduce || !burst ? false : { scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 14 }}>
          {voted ? <Heart className="size-5 fill-current" aria-hidden /> : <Heart className="size-5" aria-hidden />}
        </motion.span>
        <AnimatePresence>
          {burst > 0 && !reduce && (
            <motion.span key={"r" + burst} className="absolute size-5 rounded-full border-2 border-tera" initial={{ scale: 0.6, opacity: 0.9 }} animate={{ scale: 2.6, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} aria-hidden />
          )}
        </AnimatePresence>
      </span>
      <span>{closed ? "Vot închis" : voted ? "Susții" : "Susțin"}</span>
      <span className={cn("tabular-nums", voted && !closed ? "text-white/90" : "text-ink")} aria-hidden>{fmtNum(idea.votes)}</span>
    </button>
  );
}

export function IdeaCard({ idea, showImage = true, level = 3 }: { idea: Idea; showImage?: boolean; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  const href = ideaHref(idea);
  return (
    <article className="card group relative flex h-full flex-col overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-lg">
      {showImage && <span className="tape left-1/2 -top-1.5 -translate-x-1/2 rotate-[-3deg]" aria-hidden />}
      {showImage && (idea.status === "realizata" || idea.status === "aprobata") && (
        <span aria-hidden className={cn("absolute right-3 top-3 z-[6] rotate-[-10deg] rounded-md border-[3px] bg-white/85 px-2 py-0.5 font-display text-[0.72rem] font-extrabold uppercase tracking-[0.14em]", idea.status === "realizata" ? "border-tera-d text-tera-d" : "border-salvie-d text-salvie-d")}>{idea.status === "realizata" ? "Realizat" : "Aprobat"}</span>
      )}
      {showImage && (
        idea.image
          ? <Photo k={idea.image as never} className="aspect-[16/8]" sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" />
          : <IdeaArt category={idea.category} className="aspect-[16/8]" />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge id={idea.category} />
          <StatusPill status={idea.status} />
        </div>
        <H className="h3 text-[1.2rem] text-ink">
          <Link href={href} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-focus-within:underline">{idea.title}</Link>
        </H>
        <p className="line-clamp-2 text-[0.97rem] text-ardezie">{idea.summary}</p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.85rem] text-ardezie">
          <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" aria-hidden />{zoneById[idea.zone].label}</span>
          <span>{idea.author}</span>
          <span>{fmtDate(idea.date, true)}</span>
        </p>
        <div className="mt-auto space-y-3 pt-2">
          {idea.status === "vot" || idea.status === "noua" ? <ThresholdBar votes={idea.votes} /> : idea.progress !== undefined && idea.status !== "realizata" ? (
            <div>
              <div className="h-2 overflow-hidden rounded-full bg-crem"><div className="h-full rounded-full bg-salvie-d" style={{ width: idea.progress + "%" }} /></div>
              <p className="mt-1.5 text-[0.85rem] text-ardezie">Progres implementare: {idea.progress}%</p>
            </div>
          ) : idea.status === "realizata" ? (
            <p className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-emerald-800"><Check className="size-4" aria-hidden />Realizată</p>
          ) : null}
          <div className="relative z-10"><VoteButton idea={idea} /></div>
        </div>
      </div>
    </article>
  );
}
