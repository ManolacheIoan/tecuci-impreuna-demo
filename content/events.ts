import type { CivicEvent } from "./types";

/** Evenimente comunitare — exemple (DATE DEMO). Orele sunt ora României. */
export const events: CivicEvent[] = [
  {
    id: "plantare-copaci-decembrie", title: "Plantăm copaci pe aliniamentele din Cartierul Vest",
    description: "Ultima plantare a toamnei. Uneltele și puieții sunt asigurați. Vino îmbrăcat lejer și adu-ți o sticlă de apă.",
    type: "plantare", start: "2026-12-06T10:00", end: "2026-12-06T13:00", place: "Punct de întâlnire: Cartierul Vest [locul exact — de completat]",
    zone: "vest", volunteer: true, image: "plantare", going: 46,
  },
  {
    id: "intalnire-cetateni-spatii-verzi", title: "Întâlnire publică: viitorul spațiilor verzi",
    description: "Discuție deschisă despre parcurile orașului. Prezentăm ideile primite pe platformă și ascultăm propunerile voastre.",
    type: "intalnire", start: "2026-12-10T17:30", end: "2026-12-10T19:30", place: "Centru [sala — de completat]",
    zone: "centru", going: 32,
  },
  {
    id: "targ-de-craciun", title: "Târgul de Crăciun și aprinderea luminilor",
    description: "Colinde, produse locale, ateliere pentru copii și aprinderea luminilor de sărbătoare.",
    type: "festival", start: "2026-12-13T17:00", end: "2026-12-13T21:00", place: "Centrul orașului",
    zone: "centru", image: "eveniment", going: 214,
  },
  {
    id: "cros-de-iarna", title: "Crosul de iarnă al orașului",
    description: "Alergare de 3 km sau 5 km, pentru toate vârstele. Fiecare participant primește o medalie.",
    type: "sport", start: "2026-12-20T10:00", end: "2026-12-20T12:00", place: "Parcul din centru",
    zone: "centru", image: "parc", going: 88,
  },
  {
    id: "colectare-brazi", title: "Voluntari pentru colectarea brazilor",
    description: "Ajutăm la strângerea brazilor de Crăciun, care vor fi transformați în mulci pentru parcuri.",
    type: "voluntariat", start: "2027-01-10T09:00", end: "2027-01-10T12:00", place: "Zona Gării [punctul de întâlnire — de completat]",
    zone: "gara", volunteer: true, going: 19,
  },
  {
    id: "atelier-digital-varstnici", title: "Atelier: telefonul pe înțelesul tuturor",
    description: "Elevi voluntari îi ajută pe vârstnici să folosească telefonul: apeluri video, mesaje, programări online.",
    type: "voluntariat", start: "2027-01-17T11:00", end: "2027-01-17T13:00", place: "Biblioteca [de completat]",
    zone: "nord", volunteer: true, going: 24,
  },
  {
    id: "turneu-baschet-3x3", title: "Turneu de baschet 3x3 pentru liceeni",
    description: "Echipe de câte trei, meciuri scurte, premii pentru primele trei echipe. Înscrierea se face pe loc.",
    type: "sport", start: "2027-02-07T10:00", end: "2027-02-07T15:00", place: "Sala de sport [de completat]",
    zone: "sud", going: 57,
  },
  {
    id: "curatenie-de-primavara", title: "Curățenia de primăvară în toate cartierele",
    description: "Ziua în care tot orașul face curat. Puncte de întâlnire în fiecare cartier, saci și mănuși asigurate.",
    type: "curatenie", start: "2027-04-03T09:00", end: "2027-04-03T13:00", place: "Puncte de întâlnire în fiecare cartier",
    zone: "nord", volunteer: true, image: "parc", going: 163,
  },
];
