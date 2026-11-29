import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileTabBar } from "@/components/MobileTabBar";
import { Providers } from "@/components/Providers";
import { site } from "@/content/site";
import { SITE_URL, og } from "@/lib/utils";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const hand = Caveat({ subsets: ["latin", "latin-ext"], variable: "--font-caveat", display: "swap", weight: ["500", "700"] });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-jakarta", display: "swap", weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: `${site.name} — Tecuciul pe care îl construim împreună`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: `${site.author.name} (${site.author.company})` }],
  openGraph: og(`${site.name} — Tecuciul pe care îl construim împreună`, "/", site.description),
  twitter: { card: "summary_large_image" },
  alternates: { canonical: SITE_URL + "/" },
};

export const viewport: Viewport = { themeColor: "#0F4C5C", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE_URL + "/#website", url: SITE_URL + "/", name: site.name, inLanguage: "ro-RO", description: site.description, publisher: { "@id": SITE_URL + "/#org" } },
    { "@type": "Organization", "@id": SITE_URL + "/#org", name: "Manotek", founder: site.author.name, email: site.author.email, telephone: "+40762699637", url: SITE_URL + "/" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${inter.variable} ${jakarta.variable} ${hand.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <Header />
          <main id="continut" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
          <MobileTabBar />
        </Providers>
      </body>
    </html>
  );
}
