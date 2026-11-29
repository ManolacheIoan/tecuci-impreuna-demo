import type { Report } from "./types";

/** Probleme raportate — exemple (DATE DEMO). */
export const reports: Report[] = [
  { id: "R-1041", type: "groapa", description: "Groapă mare pe carosabil, lângă trecerea de pietoni. Se adună apă când plouă.", zone: "sud", lat: 45.8381, lng: 27.4229, date: "2026-11-26", status: "primita" },
  { id: "R-1040", type: "bec", description: "Două becuri arse pe aleea dintre blocuri. Seara e complet întuneric.", zone: "nord", lat: 45.8597, lng: 27.4311, date: "2026-11-25", status: "lucru" },
  { id: "R-1039", type: "gunoi", description: "Saci de moloz lăsați lângă containere de câteva zile.", zone: "vest", lat: 45.8469, lng: 27.4109, date: "2026-11-24", status: "lucru" },
  { id: "R-1038", type: "mobilier", description: "Bancă ruptă în parc, cu șuruburi ieșite. Poate răni copiii.", zone: "centru", lat: 45.8497, lng: 27.4304, date: "2026-11-22", status: "rezolvata", resolvedInDays: 2 },
  { id: "R-1037", type: "caini", description: "Haită de 5–6 câini lângă școală, dimineața.", zone: "est", lat: 45.8514, lng: 27.4459, date: "2026-11-21", status: "lucru" },
  { id: "R-1036", type: "groapa", description: "Capac de canal lipsă pe trotuar.", zone: "gara", lat: 45.8421, lng: 27.4392, date: "2026-11-19", status: "rezolvata", resolvedInDays: 1 },
  { id: "R-1035", type: "bec", description: "Stâlp de iluminat care pâlpâie toată noaptea.", zone: "centru", lat: 45.8480, lng: 27.4272, date: "2026-11-17", status: "rezolvata", resolvedInDays: 4 },
  { id: "R-1034", type: "gunoi", description: "Gunoi aruncat pe malul pârâului, în spatele garajelor.", zone: "nord", lat: 45.8632, lng: 27.4263, date: "2026-11-15", status: "rezolvata", resolvedInDays: 6 },
  { id: "R-1033", type: "mobilier", description: "Coș de gunoi smuls de pe stâlp, în stația de autobuz.", zone: "vest", lat: 45.8451, lng: 27.4150, date: "2026-11-13", status: "rezolvata", resolvedInDays: 3 },
  { id: "R-1032", type: "altele", description: "Indicator de trecere de pietoni căzut.", zone: "est", lat: 45.8488, lng: 27.4430, date: "2026-11-11", status: "rezolvata", resolvedInDays: 2 },
  { id: "R-1031", type: "groapa", description: "Asfalt surpat la intrarea în parcare.", zone: "centru", lat: 45.8471, lng: 27.4291, date: "2026-11-08", status: "rezolvata", resolvedInDays: 9 },
  { id: "R-1030", type: "bec", description: "Iluminat oprit pe toată strada de trei seri.", zone: "sud", lat: 45.8365, lng: 27.4278, date: "2026-11-06", status: "rezolvata", resolvedInDays: 3 },
  { id: "R-1029", type: "gunoi", description: "Containere pline, nevidate de o săptămână.", zone: "gara", lat: 45.8404, lng: 27.4411, date: "2026-11-04", status: "rezolvata", resolvedInDays: 2 },
  { id: "R-1028", type: "caini", description: "Câine rănit, fără stăpân, lângă piață.", zone: "centru", lat: 45.8476, lng: 27.4311, date: "2026-11-02", status: "rezolvata", resolvedInDays: 1 },
  { id: "R-1027", type: "mobilier", description: "Leagăn rupt la locul de joacă.", zone: "nord", lat: 45.8589, lng: 27.4282, date: "2026-10-30", status: "rezolvata", resolvedInDays: 5 },
  { id: "R-1026", type: "groapa", description: "Mai multe gropi pe drumul de acces spre cartier.", zone: "vest", lat: 45.8492, lng: 27.4071, date: "2026-10-27", status: "rezolvata", resolvedInDays: 12 },
  { id: "R-1025", type: "altele", description: "Creanga unui copac atârnă peste trotuar, după furtună.", zone: "sud", lat: 45.8395, lng: 27.4205, date: "2026-10-24", status: "rezolvata", resolvedInDays: 1 },
  { id: "R-1024", type: "gunoi", description: "Mobilă veche abandonată pe spațiul verde.", zone: "est", lat: 45.8527, lng: 27.4440, date: "2026-10-21", status: "rezolvata", resolvedInDays: 4 },
];
