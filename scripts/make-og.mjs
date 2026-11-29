// Generează public/og.jpg (1200×630) din SVG. Rulare: node scripts/make-og.mjs
import sharp from "sharp";
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f1f3"/><stop offset="1" stop-color="#faf8f5"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<g transform="translate(90 120) scale(3.2)"><path d="M24 44s15-13.2 15-25A15 15 0 0 0 9 19c0 11.8 15 25 15 25Z" fill="#0F4C5C"/><path d="M24 31c-6.5-1.2-9.5-6.3-8.5-13 6.6.4 10 4.9 8.5 13Z" fill="#5E9E7A"/><path d="M24 31c.8-6.7 4.6-10.8 10.5-11.2-.3 6.6-4 10.6-10.5 11.2Z" fill="#E07A4F"/><circle cx="24" cy="12.5" r="2.2" fill="#fff"/></g>
<text x="90" y="380" font-family="Helvetica, Arial, sans-serif" font-size="84" font-weight="800" fill="#0F4C5C">Viitorul Tecuciului</text>
<text x="90" y="450" font-family="Helvetica, Arial, sans-serif" font-size="36" fill="#4a5865">Propune o idee, votează ce contează, vezi ce se schimbă.</text>
<rect x="90" y="510" width="640" height="52" rx="26" fill="#0a3843"/>
<text x="118" y="545" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#fff">Demo de platformă civică · realizat de Manotek</text>
<g fill="none" stroke="#0F4C5C" stroke-width="5" stroke-linecap="round" opacity=".18" transform="translate(760 90)"><path d="M20 400V200h110v200M150 400V140h90v260M260 400V250l60-45 60 45v150M0 400h420"/></g>
</svg>`;
await sharp(Buffer.from(svg)).jpeg({ quality: 85 }).toFile("public/og.jpg");
console.log("public/og.jpg");
