import type { Announcement } from "./types";

/** Anunțuri-exemplu (DATE DEMO). Nu sunt anunțuri oficiale. */
export const announcements: Announcement[] = [
  {
    id: "intrerupere-apa-cartier-nord-2-decembrie",
    title: "Întrerupere programată a apei în Cartierul Nord",
    excerpt: "Marți, 2 decembrie, între orele 9:00 și 15:00, din cauza lucrărilor la rețea.",
    body: [
      "Marți, 2 decembrie, între orele 9:00 și 15:00, furnizarea apei va fi oprită în Cartierul Nord pentru lucrări de înlocuire a unei conducte.",
      "Vă recomandăm să vă faceți o rezervă de apă din timp. După repornire, apa poate fi tulbure câteva minute: lăsați robinetul deschis până se limpezește.",
      "Pentru informații suplimentare, contactați operatorul de apă. [Datele de contact — de completat]",
    ],
    type: "utilitati", date: "2026-11-27", priority: "urgent", zone: "nord",
  },
  {
    id: "program-colectare-deseuri-sarbatori",
    title: "Programul de colectare a deșeurilor în perioada sărbătorilor",
    excerpt: "Colectarea se mută cu o zi în săptămânile de Crăciun și Anul Nou.",
    body: [
      "În săptămânile 22–26 decembrie și 29 decembrie – 2 ianuarie, colectarea deșeurilor se face cu o zi mai târziu decât de obicei.",
      "Brazii naturali se pot lăsa lângă punctele de colectare între 7 și 15 ianuarie. Vă rugăm să îndepărtați ornamentele.",
    ],
    type: "deseuri", date: "2026-11-25", priority: "important",
  },
  {
    id: "consultare-publica-strategie-spatii-verzi",
    title: "Consultare publică: planul pentru spațiile verzi",
    excerpt: "Spune-ne ce parcuri vrei renovate primele. Consultarea este deschisă până pe 20 decembrie.",
    body: [
      "Te invităm să participi la consultarea publică despre viitorul spațiilor verzi din oraș.",
      "Poți trimite sugestii pe platformă, în secțiunea Idei, la categoria „Parcuri și spații verzi”, sau poți veni la întâlnirea publică din 10 decembrie.",
      "Toate propunerile primite vor fi centralizate și publicate. [Detaliile consultării — de completat]",
    ],
    type: "consultare", date: "2026-11-20", priority: "important",
  },
  {
    id: "lucrari-asfaltare-zona-garii",
    title: "Lucrări de asfaltare în Zona Gării",
    excerpt: "Între 1 și 12 decembrie circulația va fi restricționată pe o bandă. Urmați indicatoarele.",
    body: [
      "Între 1 și 12 decembrie se fac lucrări de asfaltare în Zona Gării. Circulația se va desfășura pe o singură bandă, dirijată prin semafoare temporare.",
      "Accesul pietonal la gară rămâne deschis. Vă mulțumim pentru răbdare.",
    ],
    type: "lucrari", date: "2026-11-24", zone: "gara",
  },
  {
    id: "rezultate-vot-idei-octombrie",
    title: "Rezultatele votului din octombrie: 3 idei trec pragul de 100 de voturi",
    excerpt: "Ideile vor primi un răspuns oficial în maximum 30 de zile.",
    body: [
      "În octombrie, trei idei au depășit pragul de 100 de voturi: sensul giratoriu de lângă gară, centrul pentru tineret și parcul pentru câini.",
      "Conform angajamentului de transparență [propunere], fiecare idee va primi un răspuns oficial în maximum 30 de zile. Le poți urmări pe pagina fiecărei idei.",
    ],
    type: "rezultate", date: "2026-11-03",
  },
  {
    id: "targ-de-craciun-centru",
    title: "Târgul de Crăciun se deschide în centru",
    excerpt: "Tarabe cu produse locale, colinde și activități pentru copii, în fiecare seară.",
    body: [
      "Târgul de Crăciun se deschide în centrul orașului, cu produse de la meșteri și producători locali, colinde și ateliere pentru copii.",
      "Programul complet va fi publicat în secțiunea Evenimente. [Datele exacte — de completat]",
    ],
    type: "eveniment", date: "2026-11-18",
  },
  {
    id: "intrerupere-curent-cartier-est",
    title: "Întrerupere de curent pentru lucrări de mentenanță în Cartierul Est",
    excerpt: "Joi, 4 decembrie, între orele 10:00 și 13:00.",
    body: [
      "Distribuitorul de energie anunță oprirea curentului electric joi, 4 decembrie, între orele 10:00 și 13:00, pentru lucrări de mentenanță.",
      "Vă recomandăm să deconectați aparatele sensibile înainte de oprire.",
    ],
    type: "utilitati", date: "2026-11-22", zone: "est",
  },
  {
    id: "colectare-deseuri-voluminoase",
    title: "Colectarea gratuită a deșeurilor voluminoase",
    excerpt: "Mobilă veche, saltele și electrocasnice se colectează gratuit, pe cartiere.",
    body: [
      "În luna decembrie se organizează colectarea gratuită a deșeurilor voluminoase, după un program pe cartiere.",
      "Scoateți obiectele în fața blocului sau a casei în seara dinaintea zilei de colectare din zona voastră. [Programul pe cartiere — de completat]",
    ],
    type: "deseuri", date: "2026-11-12",
  },
  {
    id: "lucrari-trotuare-cartier-sud",
    title: "Încep lucrările la trotuarele din Cartierul Sud",
    excerpt: "Lucrările vor dura aproximativ trei săptămâni, pe tronsoane.",
    body: [
      "Încep lucrările de refacere a trotuarelor din Cartierul Sud. Se lucrează pe tronsoane, ca accesul la locuințe să rămână posibil.",
      "Vă rugăm să nu parcați pe tronsoanele semnalizate.",
    ],
    type: "lucrari", date: "2026-11-06", zone: "sud",
  },
  {
    id: "intalnire-cetateni-cartier-vest",
    title: "Întâlnire cu cetățenii din Cartierul Vest",
    excerpt: "Discutăm despre ideile din cartier și despre prioritățile anului viitor.",
    body: [
      "Vă invităm la o întâlnire deschisă despre ideile propuse pentru Cartierul Vest și despre prioritățile anului viitor.",
      "Participarea este liberă. Detalii în secțiunea Evenimente.",
    ],
    type: "eveniment", date: "2026-10-29", zone: "vest",
  },
];
