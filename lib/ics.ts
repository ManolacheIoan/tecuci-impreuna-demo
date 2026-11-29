import type { CivicEvent } from "@/content/types";

/** Generează un fișier .ics (iCalendar) pentru un eveniment și îl descarcă. Orele sunt ora României. */
export function downloadIcs(e: CivicEvent) {
  const dt = (s: string) => s.replace(/[-:]/g, "").slice(0, 13) + "00";
  const escTxt = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  const now = new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Viitorul Tecuciului (demo)//RO", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${e.id}@tecuci-impreuna-demo`, `DTSTAMP:${now}`,
    `DTSTART;TZID=Europe/Bucharest:${dt(e.start)}`, `DTEND;TZID=Europe/Bucharest:${dt(e.end)}`,
    `SUMMARY:${escTxt(e.title)}`, `DESCRIPTION:${escTxt(e.description + " (eveniment demo)")}`, `LOCATION:${escTxt(e.place + ", Tecuci")}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const a = document.createElement("a");
  a.href = url; a.download = `${e.id}.ics`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
