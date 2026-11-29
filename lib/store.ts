"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Announcement, AnnouncementType, Comment, Idea, IdeaStatus, Report, ReportStatus } from "@/content/types";

export type StatusChange = { status: IdeaStatus; note: string; date: string };
export type Volunteer = { name: string; areas: string[]; availability: string[]; date: string };

type State = {
  hydrated: boolean;
  votes: string[];
  localIdeas: Idea[];
  localReports: Report[];
  localComments: Record<string, Comment[]>;
  localAnnouncements: Announcement[];
  statusChanges: Record<string, StatusChange[]>;
  responses: Record<string, string>;
  reportStatus: Record<string, ReportStatus>;
  subscriptions: AnnouncementType[];
  newsletter: string | null;
  attending: string[];
  budgetVotes: string[];
  user: { name: string } | null;
  volunteer: Volunteer | null;
  fontScale: number; // 0 = normal, 1..3 mărit, -1 micșorat
  contrast: boolean;
  dismissedAlerts: string[];
};

type Actions = {
  toggleVote: (id: string) => boolean;
  addIdea: (idea: Idea) => void;
  addReport: (r: Report) => void;
  addComment: (ideaId: string, c: Comment) => void;
  addAnnouncement: (a: Announcement) => void;
  changeStatus: (ideaId: string, ch: StatusChange) => void;
  setResponse: (ideaId: string, text: string) => void;
  setReportStatus: (id: string, s: ReportStatus) => void;
  toggleSubscription: (t: AnnouncementType) => void;
  setNewsletter: (email: string | null) => void;
  toggleAttending: (id: string) => void;
  toggleBudgetVote: (id: string, max: number) => boolean;
  login: (name: string) => void;
  logout: () => void;
  setVolunteer: (v: Volunteer | null) => void;
  setFontScale: (n: number) => void;
  toggleContrast: () => void;
  dismissAlert: (id: string) => void;
  resetDemo: () => void;
};

const initial: State = {
  hydrated: false,
  votes: [], localIdeas: [], localReports: [], localComments: {}, localAnnouncements: [],
  statusChanges: {}, responses: {}, reportStatus: {}, subscriptions: [], newsletter: null,
  attending: [], budgetVotes: [], user: null, volunteer: null, fontScale: 0, contrast: false, dismissedAlerts: [],
};

const toggle = (arr: string[], id: string) => (arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]);

export const useApp = create<State & Actions>()(
  persist(
    (set, get) => ({
      ...initial,
      toggleVote: (id) => { const on = !get().votes.includes(id); set({ votes: toggle(get().votes, id) }); return on; },
      addIdea: (idea) => set({ localIdeas: [idea, ...get().localIdeas] }),
      addReport: (r) => set({ localReports: [r, ...get().localReports] }),
      addComment: (ideaId, c) => set({ localComments: { ...get().localComments, [ideaId]: [...(get().localComments[ideaId] ?? []), c] } }),
      addAnnouncement: (a) => set({ localAnnouncements: [a, ...get().localAnnouncements] }),
      changeStatus: (ideaId, ch) => set({ statusChanges: { ...get().statusChanges, [ideaId]: [...(get().statusChanges[ideaId] ?? []), ch] } }),
      setResponse: (ideaId, text) => set({ responses: { ...get().responses, [ideaId]: text } }),
      setReportStatus: (id, s) => set({ reportStatus: { ...get().reportStatus, [id]: s } }),
      toggleSubscription: (t) => set({ subscriptions: toggle(get().subscriptions, t) as AnnouncementType[] }),
      setNewsletter: (email) => set({ newsletter: email }),
      toggleAttending: (id) => set({ attending: toggle(get().attending, id) }),
      toggleBudgetVote: (id, max) => {
        const cur = get().budgetVotes;
        if (!cur.includes(id) && cur.length >= max) return false;
        set({ budgetVotes: toggle(cur, id) });
        return true;
      },
      login: (name) => set({ user: { name } }),
      logout: () => set({ user: null }),
      setVolunteer: (v) => set({ volunteer: v }),
      setFontScale: (n) => set({ fontScale: Math.max(-1, Math.min(3, n)) }),
      toggleContrast: () => set({ contrast: !get().contrast }),
      dismissAlert: (id) => set({ dismissedAlerts: [...get().dismissedAlerts, id] }),
      resetDemo: () => set({ ...initial, hydrated: true, fontScale: get().fontScale, contrast: get().contrast }),
    }),
    {
      name: "tecuci-impreuna-demo",
      version: 1,
      skipHydration: true,
      partialize: ({ hydrated: _h, ...rest }) => { void _h; return rest; },
      onRehydrateStorage: () => () => useApp.setState({ hydrated: true }),
    },
  ),
);
