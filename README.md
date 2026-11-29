# Tecuci Împreună — demo de platformă civică

Demo frontend al unei platforme prin care locuitorii din **Municipiul Tecuci** propun idei, le votează, raportează probleme și văd ce face primăria cu ele. Propunere realizată de **Manotek (Ioan Manolache)**.

> Demo — propunere de platformă civică pentru Municipiul Tecuci, realizată de Manotek. Nu este un site oficial al Primăriei. Toate datele sunt exemple.

- Live: https://manolacheioan.github.io/tecuci-impreuna-demo/
- Prezentare pentru primărie: https://manolacheioan.github.io/tecuci-impreuna-demo/prezentare/

## Numele platformei — 3 variante

1. **Tecuci Împreună** *(ales)* — cald, incluziv, apolitic; spune exact ce face platforma: locuitori și primărie, împreună. Se potrivește cu sloganul „Tecuciul pe care îl construim împreună”.
2. **Vocea Tecuciului** — puternic, dar poate suna a protest sau a presă locală, iar platforma e despre colaborare, nu doar despre a te plânge.
3. **TecuciDecide** — modern, bun pentru bugetarea participativă, dar promite prea mult („decide”) față de rolul consultativ al votului.

## Stack

Next.js 16 (App Router, export static) · TypeScript · Tailwind CSS 4 · Zustand (stare salvată în localStorage) · Leaflet + OpenStreetMap + markercluster · Recharts · Framer Motion (respectă `prefers-reduced-motion`) · lucide-react · fonturi Plus Jakarta Sans și Inter prin `next/font`.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npm run typecheck && npm run build   # export static în out/
```

Publicarea se face automat pe GitHub Pages la fiecare push pe `main` (`.github/workflows/pages.yml`, `BASE_PATH=/tecuci-impreuna-demo`).

## Cum modifici conținutul (folderul `content/`)

| Fișier | Ce conține |
|---|---|
| `content/site.ts` | numele, contactul Manotek, pragul de voturi (100), termenul de răspuns (30 de zile), mesajul primarului, bugetul simbolic, categoriile (culoare și iconiță), zonele de pe hartă, statusurile |
| `content/ideas.ts` | cele 33 de idei-exemplu. Copiază un obiect, schimbă `id` (unic, fără diacritice), titlul, textele, categoria, zona, voturile, statusul și coordonatele |
| `content/comments.ts` | comentariile-exemplu, după `id`-ul ideii |
| `content/announcements.ts` | anunțurile. `priority: "urgent"` le afișează și în banda de alertă din header |
| `content/events.ts` | evenimentele (`start`/`end` în format `2026-12-06T10:00`, ora României). `volunteer: true` le arată și pe pagina Voluntariat |
| `content/reports.ts` | problemele raportate |
| `content/budget.ts` | proiectele de bugetare participativă și calendarul etapelor |
| `content/legal.ts` | textele de confidențialitate, cookies, termeni, reguli și accesibilitate |
| `content/images.ts` | lista pozelor (fișierele sunt în `public/images/`, sursele în `CREDITS.md`) |

Textele între paranteze drepte, de exemplu `[de completat]`, sunt afișate automat ca etichete „de completat” pe site.

**Poze noi:** pune JPG-ul în `public/images/`, rulează `node scripts/optimize-images.mjs public/images /tmp/sheet.jpg` (generează `-800.webp` și `-1600.webp` și șterge JPG-ul), apoi adaugă cheia în `content/images.ts`.

## Arhitectură

- `data/index.ts` — **stratul de servicii**: `getIdeas()`, `getIdea()`, `vote()`, `proposeIdea()`, `addComment()`, `submitReport()`, `getAnnouncements()`, `getStats()` etc. Acum lucrează peste `content/` și localStorage. Pentru varianta reală, se înlocuiesc cu apeluri `fetch` către un API, cu aceleași semnături.
- `data/hooks.ts` — hook-uri React peste servicii.
- `lib/store.ts` — starea locală (Zustand + persist): voturi, idei, raportări, comentarii, abonări, participări, voturi de buget, acțiunile din panoul primăriei, preferințele de accesibilitate.
- `components/` — componente reutilizabile (card de idee, buton de vot, hartă, grafice, formulare, header, footer, bara de jos pe mobil).
- Ideile trimise din formular nu au pagină statică; se afișează la `/idei/propusa/?id=…`.

## Ce trebuie adăugat pentru varianta reală

| Componentă | Ce presupune | Estimare |
|---|---|---|
| Backend și bază de date | API (de exemplu Node/NestJS sau Supabase) + PostgreSQL/PostGIS: idei, voturi, comentarii, sesizări, anunțuri, evenimente, audit | 3–4 săptămâni |
| Autentificare | cod unic prin SMS sau e-mail (fără parole), opțional ROeID; un vot de persoană, limitare anti-abuz, captcha | 1–1,5 săptămâni |
| Moderare și panou real | roluri (moderator, departament, administrator), flux de aprobare, notificări către departamente, jurnal de acțiuni | 2 săptămâni |
| Notificări | e-mail (newsletter, schimbări de status), opțional SMS și push | 1 săptămână |
| Încărcare poze | stocare (S3-compatibil), redimensionare, eliminarea datelor EXIF/GPS, moderare | 0,5–1 săptămână |
| GDPR și legal | registrul prelucrărilor, DPIA, politici finale verificate de jurist/DPO, export și ștergere date la cerere, banner de consimțământ dacă se adaugă statistici | 1 săptămână (+ timpul juristului) |
| Găzduire | server în UE (sau cloud guvernamental), HTTPS, backup zilnic, monitorizare, domeniu (ex. `implicare.tecuci.ro`) | 0,5 săptămâni + cost lunar |
| Accesibilitate și securitate | audit WCAG 2.1 AA cu utilizatori reali, test de securitate (OWASP) | 1 săptămână |
| Instruire și lansare | instruirea echipei primăriei, ghid scris, comunicare de lansare | 0,5–1 săptămână |

**Total estimat: aproximativ 10–14 săptămâni** pentru o primă versiune de producție, pornind de la acest demo (interfața e deja gata și structurată pentru API).

## Tot ce este „[de completat]” sau „[propunere]”

**De completat de primărie**
- Mesajul primarului (`site.mayorMessage`, pe prima pagină).
- Răspunsurile oficiale la ideile analizate, aprobate, în lucru, realizate și respinse (`officialResponse` în `content/ideas.ts`).
- Motivul real al respingerii pentru ideea demo „Fântână arteziană nouă în centru”.
- Bugetele estimate ale ideilor aprobate și costurile proiectelor de bugetare participativă (`[propunere: X lei]`).
- Datele de contact ale operatorului de apă (anunțul despre întreruperea apei), datele exacte ale Târgului de Crăciun, programul colectării deșeurilor voluminoase, detaliile consultării publice.
- Locurile exacte ale evenimentelor (sală, bibliotecă, puncte de întâlnire).
- Texte legale: operatorul datelor, adresa, DPO, perioada de păstrare, condițiile exacte de utilizare, limitările de accesibilitate după audit, adresa pentru feedback și termenul de răspuns.
- Pe /prezentare: costurile și termenele ofertei Manotek.

**Propuneri (de discutat și aprobat)**
- Pragul de 100 de voturi și răspunsul oficial în maximum 30 de zile.
- Bugetul simbolic pentru bugetarea participativă (`[propunere: X lei]`) și calendarul etapelor (martie–decembrie).
- Angajamentele primăriei de pe pagina Despre (status public, raport trimestrial, întâlniri anuale în cartiere).
- Zonele de pe hartă (Centru, Cartierul Nord/Sud/Est/Vest, Zona Gării) sunt generice și desenate aproximativ, doar orientativ.

## Reguli respectate

Fără stema sau sigla oficială, fără numele sau fotografia primarului ori a altor persoane reale; platformă apolitică; doar iconițe lucide-react, fără emoji; toate datele sunt marcate „date demo”; pozele (Unsplash) sunt marcate „Foto ilustrativă” și nu sunt prezentate ca fiind din Tecuci.
