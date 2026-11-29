/**
 * Strat de servicii. Acum lucrează peste datele din content/ și peste localStorage (lib/store).
 * Pentru varianta reală, aceste funcții se înlocuiesc cu apeluri la un API (fetch), păstrând aceleași semnături.
 */
import { ideas as baseIdeas } from "@/content/ideas";
import { announcements as baseAnnouncements } from "@/content/announcements";
import { reports as baseReports } from "@/content/reports";
import { events } from "@/content/events";
import { comments as baseComments } from "@/content/comments";
import { budgetProjects } from "@/content/budget";
import { site, statusFlow } from "@/content/site";
import type { Announcement, Comment, Idea, IdeaStatus, Report, TimelineEntry } from "@/content/types";
import { useApp } from "@/lib/store";

type S = ReturnType<typeof useApp.getState>;

const DAY = 86400000;
export const TODAY = new Date("2026-11-29T12:00:00");
const addDays = (iso: string, d: number) => new Date(new Date(iso).getTime() + d * DAY).toISOString().slice(0, 10);

const autoNotes: Record<IdeaStatus, string> = {
  noua: "Ideea a fost trimisă pe platformă.",
  vot: "Ideea a fost verificată și publicată. Comunitatea o poate susține.",
  analizata: "Ideea a trecut de 100 de voturi și a fost trimisă spre analiză la primărie.",
  aprobata: "Primăria a aprobat ideea pentru implementare.",
  lucru: "Au început lucrările.",
  realizata: "Ideea a fost realizată.",
  respinsa: "Ideea nu poate fi realizată acum. Motivul este explicat mai jos.",
};
const offsets = [0, 2, 24, 50, 80, 150];

/** Cronologia unei idei: pașii automați + schimbările făcute din panoul primăriei. */
export function buildTimeline(idea: Idea, changes: S["statusChanges"][string] = []): TimelineEntry[] {
  const path: IdeaStatus[] = idea.status === "respinsa"
    ? ["noua", "vot", "analizata", "respinsa"]
    : statusFlow.slice(0, statusFlow.indexOf(idea.status) + 1);
  const auto = idea.timeline ?? path.map((s, i) => ({
    date: addDays(idea.date, s === "respinsa" ? 40 : offsets[i]),
    status: s, note: autoNotes[s], byCityHall: i >= 2,
  })).filter((t) => new Date(t.date) <= TODAY || t.status === idea.status);
  return [...auto, ...changes.map((c) => ({ date: c.date, status: c.status, note: c.note, byCityHall: true }))];
}

function decorate(idea: Idea, s: S): Idea {
  const changes = s.statusChanges[idea.id];
  const status = changes?.length ? changes[changes.length - 1].status : idea.status;
  return {
    ...idea,
    status,
    votes: idea.votes + (s.votes.includes(idea.id) ? 1 : 0),
    officialResponse: s.responses[idea.id] ?? idea.officialResponse,
    comments: [...(baseComments[idea.id] ?? []), ...(s.localComments[idea.id] ?? [])],
    timeline: buildTimeline(idea, changes),
  };
}

export function getIdeas(s: S = useApp.getState()): Idea[] {
  return [...s.localIdeas, ...baseIdeas].map((i) => decorate(i, s));
}
export function getIdea(id: string, s: S = useApp.getState()): Idea | undefined {
  const raw = baseIdeas.find((i) => i.id === id) ?? s.localIdeas.find((i) => i.id === id);
  return raw && decorate(raw, s);
}
export const getBaseIdea = (id: string) => baseIdeas.find((i) => i.id === id);
export const baseIdeaIds = () => baseIdeas.map((i) => i.id);

export type SortKey = "voturi" | "noi" | "tendinte" | "prag";
export function sortIdeas(list: Idea[], key: SortKey): Idea[] {
  const age = (i: Idea) => Math.max(1, (TODAY.getTime() - new Date(i.date).getTime()) / DAY);
  const copy = [...list];
  switch (key) {
    case "noi": return copy.sort((a, b) => b.date.localeCompare(a.date));
    case "tendinte": return copy.sort((a, b) => b.votes / (age(b) + 10) - a.votes / (age(a) + 10));
    case "prag": return copy
      .filter((i) => i.votes < site.threshold && (i.status === "vot" || i.status === "noua"))
      .sort((a, b) => b.votes - a.votes);
    default: return copy.sort((a, b) => b.votes - a.votes);
  }
}

export function vote(id: string): boolean { return useApp.getState().toggleVote(id); }

export function makeTrackingCode(): string {
  return "TI-" + new Date().getFullYear() + "-" + Math.floor(1000 + Math.random() * 9000);
}

export function proposeIdea(input: Omit<Idea, "id" | "votes" | "status" | "date" | "trackingCode" | "local">): Idea {
  const trackingCode = makeTrackingCode();
  const idea: Idea = {
    ...input, id: "local-" + Date.now().toString(36), votes: 0, status: "noua",
    date: new Date().toISOString().slice(0, 10), trackingCode, local: true,
  };
  useApp.getState().addIdea(idea);
  return idea;
}

export function addComment(ideaId: string, author: string, text: string): Comment {
  const c: Comment = { id: "l" + Date.now(), author, text, date: new Date().toISOString().slice(0, 10), local: true };
  useApp.getState().addComment(ideaId, c);
  return c;
}

export function getAnnouncements(s: S = useApp.getState()): Announcement[] {
  return [...s.localAnnouncements, ...baseAnnouncements].sort((a, b) => b.date.localeCompare(a.date));
}
export const getBaseAnnouncements = () => baseAnnouncements;

export function getReports(s: S = useApp.getState()): Report[] {
  return [...s.localReports, ...baseReports].map((r) => ({ ...r, status: s.reportStatus[r.id] ?? r.status }));
}
export function submitReport(r: Omit<Report, "id" | "date" | "status" | "local">): Report {
  const all = getReports();
  const next = Math.max(...all.map((x) => Number(x.id.slice(2)) || 0)) + 1;
  const rep: Report = { ...r, id: "R-" + next, date: new Date().toISOString().slice(0, 10), status: "primita", local: true };
  useApp.getState().addReport(rep);
  return rep;
}

export const getEvents = () => [...events].sort((a, b) => a.start.localeCompare(b.start));
export const getBudgetProjects = (s: S = useApp.getState()) =>
  budgetProjects.map((p) => ({ ...p, votes: p.votes + (s.budgetVotes.includes(p.id) ? 1 : 0) }));

/** Statistici agregate pentru acasă și transparență. */
export function getStats(s: S = useApp.getState()) {
  const ideas = getIdeas(s);
  const reps = getReports(s);
  const votes = ideas.reduce((n, i) => n + i.votes, 0);
  const solved = reps.filter((r) => r.status === "rezolvata");
  const resolvedIdeas = ideas.filter((i) => i.status === "realizata").length;
  const avgFix = solved.length ? solved.reduce((n, r) => n + (r.resolvedInDays ?? 3), 0) / solved.length : 0;
  return {
    ideas: ideas.length,
    votes,
    solved: solved.length + resolvedIdeas,
    people: 1280 + s.votes.length + s.localIdeas.length, // DATE DEMO
    reports: reps.length,
    solvedReports: solved.length,
    avgFixDays: Math.round(avgFix * 10) / 10,
  };
}

export { site };
