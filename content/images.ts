/**
 * Fotografii stock (Unsplash License) — ilustrative, NU sunt din Tecuci.
 * Fișierele sunt în public/images/<cheie>-800.webp și -1600.webp. Sursele în CREDITS.md.
 */
export const images = {
  piata: { alt: "Piață pietonală însorită într-un oraș european mic, cu terase" },
  parc: { alt: "Alee asfaltată într-un parc, mărginită de copaci" },
  banca: { alt: "Bancă de lemn pe o pajiște verde dintr-un parc" },
  biciclete: { alt: "Bicicliști pe o pistă de biciclete dintr-un oraș" },
  plantare: { alt: "Mâini care plantează un puiet de copac" },
  joaca: { alt: "Loc de joacă colorat, cu tobogane, într-un cartier de blocuri" },
  iluminat: { alt: "Stâlp de iluminat stradal la apus" },
  targ: { alt: "Tarabe într-o piață în aer liber" },
  eveniment: { alt: "Public la un concert în aer liber, văzut din spate" },
} as const;

export type ImageKey = keyof typeof images;
