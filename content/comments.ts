import type { Comment } from "./types";

/** Comentarii-exemplu, moderate (DATE DEMO). Cheia este id-ul ideii. */
export const comments: Record<string, Comment[]> = {
  "iluminat-strazi-laterale-cartier-nord": [
    { id: "c1", author: "Mirela S.", date: "2026-04-14", text: "Foarte bine! Mă întorc seara de la serviciu și chiar e întuneric." },
    { id: "c2", author: "Paul G.", date: "2026-04-20", text: "Senzorii de prezență sunt o idee bună, se economisește curent." },
    { id: "c3", author: "Ana T.", date: "2026-06-02", text: "Am văzut că au început lucrările. Mulțumim!" },
  ],
  "pista-biciclete-centru-gara": [
    { id: "c1", author: "Răzvan O.", date: "2026-03-25", text: "Fiul meu merge cu bicicleta la liceu. Ar fi mult mai sigur." },
    { id: "c2", author: "Diana P.", date: "2026-04-02", text: "Ar fi util și un rastel acoperit la gară." },
  ],
  "camere-video-parc-central": [
    { id: "c1", author: "Nicu B.", date: "2026-05-06", text: "Susțin, dar să fie clar cine are acces la imagini." },
    { id: "c2", author: "Elena P.", date: "2026-05-07", text: "Corect. Am adăugat în descriere că imaginile ajung doar la dispecerat." },
  ],
  "loc-de-joaca-modern-cartier-est": [
    { id: "c1", author: "Cătălina R.", date: "2026-03-05", text: "Copiii mei se joacă zilnic acolo. Suprafața moale e esențială." },
    { id: "c2", author: "Tudor A.", date: "2026-09-12", text: "Arată superb acum. Mulțumim tuturor celor care au votat!" },
  ],
  "parc-pentru-caini": [
    { id: "c1", author: "Simona V.", date: "2026-06-20", text: "Ar fi minunat. Acum nu am unde să-mi las câinele să alerge." },
  ],
  "festival-de-vara-pentru-tineri": [
    { id: "c1", author: "Matei C.", date: "2026-05-30", text: "Trupa noastră de la liceu ar cânta cu plăcere!" },
    { id: "c2", author: "Iulia D.", date: "2026-06-04", text: "Să fie și ceva pentru copiii mai mici, ziua." },
  ],
  "plantare-copaci-aliniamente": [
    { id: "c1", author: "Gheorghe M.", date: "2026-03-15", text: "Eu pot uda copacii de pe strada mea. Cum mă înscriu?" },
    { id: "c2", author: "Ana-Maria G.", date: "2026-03-16", text: "Prin secțiunea Voluntariat. Vă mulțumesc!" },
  ],
  "fantana-arteziana-centru": [
    { id: "c1", author: "Liviu F.", date: "2026-05-02", text: "Înțeleg motivul. Poate o variantă mai mică, cu apă recirculată?" },
  ],
  "toalete-publice-centru": [
    { id: "c1", author: "Viorica H.", date: "2026-07-25", text: "Pentru noi, cei în vârstă, e foarte important." },
  ],
  "cinema-in-aer-liber": [
    { id: "c1", author: "Sabina L.", date: "2026-06-06", text: "Am fi prezenți cu toată familia!" },
  ],
};
