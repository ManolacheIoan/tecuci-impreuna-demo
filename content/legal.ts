/** Texte legale — EXEMPLU, de verificat de un jurist și de responsabilul GDPR al primăriei. */
export type LegalDoc = { slug: string; title: string; intro: string; sections: { h: string; p: string[] }[] };

export const legal: Record<string, LegalDoc> = {
  confidentialitate: {
    slug: "confidentialitate", title: "Politica de confidențialitate (GDPR)",
    intro: "Cum colectăm, folosim și protejăm datele tale personale pe platforma Viitorul Tecuciului.",
    sections: [
      { h: "Cine este operatorul datelor", p: ["Operatorul datelor ar fi [Primăria Municipiului Tecuci — de completat], cu sediul la [adresa — de completat]. Responsabilul cu protecția datelor (DPO): [de completat]."] },
      { h: "Ce date colectăm", p: ["Prenumele și numele (public apare doar prenumele și inițiala numelui).", "Opțional: adresa de e-mail și numărul de telefon, ca să te anunțăm despre ideea ta.", "Conținutul ideilor, comentariilor și sesizărilor, inclusiv locația pe hartă și pozele trimise."] },
      { h: "De ce le folosim", p: ["Pentru analizarea ideilor și sesizărilor, pentru a-ți trimite răspunsuri și notificări la care te-ai abonat și pentru statistici anonime. Temeiul legal: consimțământul tău și interesul public (art. 6 alin. 1 lit. a și e din GDPR)."] },
      { h: "Cât timp le păstrăm", p: ["[Perioada de păstrare — de completat], după care datele se șterg sau se anonimizează."] },
      { h: "Drepturile tale", p: ["Ai dreptul de acces, rectificare, ștergere, restricționare, portabilitate și opoziție, precum și dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP)."] },
      { h: "În acest demo", p: ["Demo-ul nu are server. Tot ce introduci (voturi, idei, comentarii, sesizări) se salvează doar în browserul tău (localStorage) și nu este trimis nicăieri. Poți șterge oricând datele din „Contul meu” → „Resetează demo”."] },
    ],
  },
  cookies: {
    slug: "cookies", title: "Politica de cookies",
    intro: "Ce informații păstrează platforma în browserul tău.",
    sections: [
      { h: "Ce folosim", p: ["Platforma folosește doar stocare locală strict necesară (localStorage), pentru a ține minte voturile, preferințele de text și contrast și abonările tale.", "Nu folosim cookie-uri de publicitate și nu folosim instrumente de urmărire (tracking)."] },
      { h: "Harta", p: ["Harta este afișată cu ajutorul OpenStreetMap. La încărcarea hărții, browserul tău descarcă imagini de pe serverele OpenStreetMap, care pot vedea adresa IP, conform politicii lor."] },
      { h: "Varianta reală", p: ["Dacă se adaugă statistici de trafic, acestea vor fi anonime, iar un banner de consimțământ va apărea înainte de orice cookie neesențial. [de completat]"] },
    ],
  },
  termeni: {
    slug: "termeni", title: "Termeni și condiții",
    intro: "Regulile de folosire a platformei Viitorul Tecuciului.",
    sections: [
      { h: "Cine poate folosi platforma", p: ["Orice persoană care locuiește, muncește sau învață în Tecuci, de la 14 ani în sus. [Condițiile exacte — de completat]"] },
      { h: "Conținutul publicat", p: ["Ești responsabil pentru ce publici. Ideile și comentariile trebuie să respecte regulile comunității. Moderatorii pot ascunde conținutul care le încalcă, cu explicarea motivului."] },
      { h: "Ce înseamnă un vot", p: ["Votul arată sprijinul comunității și nu obligă primăria la realizarea ideii. Primăria se angajează să răspundă oficial ideilor care trec de pragul stabilit [propunere]."] },
      { h: "Modificări", p: ["Termenii pot fi actualizați. Modificările importante vor fi anunțate pe platformă."] },
    ],
  },
  reguli: {
    slug: "reguli", title: "Regulile comunității",
    intro: "Puține reguli, ca platforma să rămână un loc plăcut și util pentru toți.",
    sections: [
      { h: "1. Respect", p: ["Vorbim politicos, chiar și când nu suntem de acord. Fără insulte, fără limbaj vulgar."] },
      { h: "2. Fără politică", p: ["Platforma este apolitică. Nu promovăm partide, candidați, sloganuri sau culori politice."] },
      { h: "3. Fără atacuri la persoană", p: ["Criticăm idei, nu oameni. Nu publicăm numele, pozele sau datele altor persoane."] },
      { h: "4. Idei concrete", p: ["O idee bună spune problema, soluția și cine beneficiază. Ideile foarte asemănătoare se unesc."] },
      { h: "5. Un vot de persoană", p: ["Fără conturi multiple, fără voturi cumpărate sau automate."] },
      { h: "6. Moderare", p: ["Moderatorii verifică ideile înainte de publicare și pot ascunde comentarii care încalcă regulile. Fiecare decizie este explicată."] },
    ],
  },
  accesibilitate: {
    slug: "accesibilitate", title: "Declarație de accesibilitate",
    intro: "Ne dorim ca platforma să poată fi folosită de oricine, inclusiv de vârstnici și de persoanele cu dizabilități.",
    sections: [
      { h: "Standardul urmărit", p: ["Platforma urmărește nivelul AA din Ghidul de Accesibilitate pentru Conținutul Web (WCAG) 2.1."] },
      { h: "Ce am făcut", p: ["Butoane A+ și A− pentru mărirea textului și mod de contrast ridicat.", "Navigare completă din tastatură, inclusiv pe hartă (Tab între marcaje, Enter pentru detalii), la vot și în formulare.", "Text alternativ pentru imagini, etichete clare și mesaje de eroare explicite.", "Listă text ca alternativă pentru hartă și tabele pentru grafice.", "Respectăm setarea „reducere mișcare” a dispozitivului."] },
      { h: "Limitări cunoscute", p: ["Imaginile hărții (OpenStreetMap) nu pot fi citite de cititoarele de ecran; de aceea oferim lista alternativă. [Alte limitări — de completat după audit]"] },
      { h: "Feedback", p: ["Dacă întâmpini o problemă de accesibilitate, scrie-ne la [adresa de contact — de completat]. Răspundem în cel mult [X] zile lucrătoare."] },
    ],
  },
};
