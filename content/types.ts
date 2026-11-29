export type CategoryId =
  | "siguranta" | "curatenie" | "parcuri" | "drumuri" | "transport" | "tineret"
  | "cultura" | "educatie" | "sanatate" | "turism" | "digitalizare" | "altele";

export type ZoneId = "centru" | "nord" | "sud" | "est" | "vest" | "gara";

export type IdeaStatus = "noua" | "vot" | "analizata" | "aprobata" | "lucru" | "realizata" | "respinsa";

export type TimelineEntry = { date: string; status: IdeaStatus; note: string; byCityHall?: boolean };

export type Comment = { id: string; author: string; date: string; text: string; local?: boolean };

export type Idea = {
  id: string;
  title: string;
  summary: string;
  problem: string;
  solution: string;
  beneficiaries: string;
  category: CategoryId;
  zone: ZoneId;
  author: string;
  date: string; // ISO yyyy-mm-dd
  votes: number;
  status: IdeaStatus;
  lat: number;
  lng: number;
  image?: string; // cheie din content/images.ts
  rejectReason?: string;
  officialResponse?: string;
  budget?: string;
  deadline?: string;
  progress?: number; // 0–100 pentru ideile aprobate / în lucru
  timeline?: TimelineEntry[];
  comments?: Comment[];
  trackingCode?: string;
  local?: boolean;
  contactName?: string;
};

export type AnnouncementType = "lucrari" | "utilitati" | "deseuri" | "consultare" | "rezultate" | "eveniment";

export type Announcement = {
  id: string;
  title: string;
  excerpt: string;
  body: string[];
  type: AnnouncementType;
  date: string;
  priority?: "important" | "urgent";
  zone?: ZoneId;
  local?: boolean;
};

export type ReportType = "groapa" | "bec" | "gunoi" | "caini" | "mobilier" | "altele";
export type ReportStatus = "primita" | "lucru" | "rezolvata";

export type Report = {
  id: string;
  type: ReportType;
  description: string;
  zone: ZoneId;
  lat: number;
  lng: number;
  date: string;
  status: ReportStatus;
  resolvedInDays?: number;
  local?: boolean;
};

export type EventType = "curatenie" | "plantare" | "intalnire" | "festival" | "sport" | "voluntariat";

export type CivicEvent = {
  id: string;
  title: string;
  description: string;
  type: EventType;
  start: string; // ISO datetime local
  end: string;
  place: string;
  zone: ZoneId;
  volunteer?: boolean;
  image?: string;
  going: number;
};

export type BudgetProject = {
  id: string;
  title: string;
  description: string;
  category: CategoryId;
  zone: ZoneId;
  cost: string;
  votes: number;
};
