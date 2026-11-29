"use client";
import { useMemo } from "react";
import { useApp } from "@/lib/store";
import { getAnnouncements, getBudgetProjects, getIdea, getIdeas, getReports, getStats } from "./index";

/** Hook-uri React peste stratul de servicii. Se recalculează când se schimbă starea locală. */
export function useIdeas() {
  const s = useApp();
  return useMemo(() => getIdeas(s), [s]);
}
export function useIdea(id: string) {
  const s = useApp();
  return useMemo(() => getIdea(id, s), [id, s]);
}
export function useAnnouncements() {
  const s = useApp();
  return useMemo(() => getAnnouncements(s), [s]);
}
export function useReports() {
  const s = useApp();
  return useMemo(() => getReports(s), [s]);
}
export function useStats() {
  const s = useApp();
  return useMemo(() => getStats(s), [s]);
}
export function useBudgetProjects() {
  const s = useApp();
  return useMemo(() => getBudgetProjects(s), [s]);
}
