import type { Metadata } from "next";
import { WHATSAPP_NUMBER, GOOGLE_BUSINESS_URL, COMPANY_MAPS_URL, PRICE_RANGE, cityCenterPrice, chfText } from "../../config";
import { langAlternates, localizePath } from "../../paths";
import Home from "../home-client";
import { taxiMeta, taxiFaq } from "./taxi-content";

type Params = { params: Promise<{ lang: string }> };
const L = (lang: string) => (lang === "de" ? "de" : "en") as "de" | "en";

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const m = taxiMeta[L(lang)];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: {
      canonical: `/${lang}${localizePath("/taxi", lang as never)}`,
      languages: langAlternates("/taxi"),
    },
    openGraph: { title: m.title, description: m.description },
  };
}

export default async function Page({ params }: Params) {
  const { lang } = await params;
  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "TaxiService",
      name: "ZRH Airport Taxi",
      sameAs: [GOOGLE_BUSINESS_URL, COMPANY_MAPS_URL],
      telephone: `+${WHATSAPP_NUMBER}`,
      priceRange: PRICE_RANGE,
      address: { "@type": "PostalAddress", streetAddress: "Ifangstrasse 12, Stock 2", postalCode: "8302", addressLocality: "Kloten", addressCountry: "CH" },
      areaServed: [{ "@type": "Airport", name: "Zurich Airport", iataCode: "ZRH" }, { "@type": "Country", name: "Switzerland" }],
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: taxiFaq(L(lang), chfText(cityCenterPrice("business_class_e"))).map(([q, a]) => ({
        "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
  return (
    <>
      {jsonLd.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <Home variant="taxi" />
    </>
  );
}
