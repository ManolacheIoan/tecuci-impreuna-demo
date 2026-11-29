import type { BudgetProject } from "./types";

/** Bugetare participativă — exemple (DATE DEMO). Costurile sunt de completat de primărie. */
export const budgetMaxVotes = 3;

export const budgetStages = [
  { id: "depunere", label: "Depunere", period: "[propunere: martie]", text: "Locuitorii depun proiecte pe platformă." },
  { id: "verificare", label: "Verificare", period: "[propunere: aprilie]", text: "Specialiștii primăriei verifică dacă proiectele pot fi realizate și estimează costul." },
  { id: "vot", label: "Vot", period: "[propunere: mai]", text: "Fiecare locuitor votează până la 3 proiecte." },
  { id: "implementare", label: "Implementare", period: "[propunere: iunie – decembrie]", text: "Proiectele câștigătoare sunt realizate, iar progresul e publicat aici." },
];

export const budgetProjects: BudgetProject[] = [
  { id: "B-01", title: "Parc de cartier cu aparate de fitness în aer liber", description: "Aparate simple, pentru toate vârstele, pe un spațiu verde neamenajat.", category: "tineret", zone: "nord", cost: "[propunere: X lei]", votes: 412 },
  { id: "B-02", title: "Rasteluri pentru biciclete la școli", description: "Rasteluri acoperite la toate școlile și liceele din oraș.", category: "transport", zone: "centru", cost: "[propunere: X lei]", votes: 286 },
  { id: "B-03", title: "Grădină senzorială pentru copii", description: "Un colț de parc cu plante aromatice, texturi și sunete, accesibil copiilor cu dizabilități.", category: "parcuri", zone: "est", cost: "[propunere: X lei]", votes: 251 },
  { id: "B-04", title: "Bibliotecă în aer liber în parc", description: "Căsuțe cu cărți la schimb și bănci de lectură la umbră.", category: "cultura", zone: "centru", cost: "[propunere: X lei]", votes: 198 },
  { id: "B-05", title: "Iluminat solar pe aleile din parcuri", description: "Stâlpi cu panouri solare pe aleile fără lumină.", category: "siguranta", zone: "sud", cost: "[propunere: X lei]", votes: 344 },
  { id: "B-06", title: "Fântâni de apă potabilă", description: "Cinci cișmele moderne în parcuri și pe traseele cele mai circulate.", category: "sanatate", zone: "gara", cost: "[propunere: X lei]", votes: 173 },
];
