import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eventPages, findEventPage } from "../../../eventPages";
import { swissEvents } from "../../../eventsContent";
import { routes, fleet, routeTripPrice, transferPrice, CITY_CENTER, WHATSAPP_NUMBER, altFor } from "../../../config";
import { blogPosts } from "../../../blogContent";
import { teaserOf } from "../../../blogTaxonomy";
import { langAlternates, localizePath } from "../../../paths";
import EventClient, { type EventView } from "./event-client";

type Params = { params: Promise<{ lang: string; slug: string }> };

const L = (lang: string): "de" | "en" => (lang === "de" ? "de" : "en");

/** Görünen yol: /de/events/<slug> · /en/events/<slug> */
const pathOf = (lang: "de" | "en", slug: string) => `/${lang}${localizePath(`/events/${slug}`, lang)}`;

export function generateStaticParams() {
  return eventPages.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const e = findEventPage(slug);
  if (!e) return { title: "Event Transfer | Zürich Airport Taxi" };
  const c = e[L(lang)];
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: pathOf(L(lang), slug), languages: langAlternates(`/events/${slug}`) },
    openGraph: { title: c.title, description: c.description, images: [e.img] },
  };
}

export default async function Page({ params }: Params) {
  const { lang, slug } = await params;
  const e = findEventPage(slug);
  if (!e) notFound();
  const l = L(lang);
  const c = e[l];
  const route = e.routeKey ? routes.find((r) => r.slug === e.routeKey) : undefined;
  const nameOf = (r: (typeof routes)[number]) => (typeof r.to === "string" ? r.to : r.to[l]);

  // Araç fiyatları: rezervasyonla aynı kural (sabit/dönemsel fiyat ya da km tarifesi), etkinliğin ilk günüyle
  const vehicles = fleet.map((v) => ({
    id: v.id,
    name: typeof v.name === "string" ? v.name : v.name[l],
    car: v.car,
    pax: v.pax,
    bags: v.bags,
    img: v.img,
    price: route ? routeTripPrice(route, v.id, null, e.start) : transferPrice(CITY_CENTER.km, v.id),
  }));

  const view: EventView = {
    slug: e.slug,
    name: e.name,
    img: e.img,
    imgAlt: altFor(e.img, e.name),
    start: e.start,
    bookTo: e.bookTo,
    calcTo: e.calcTo,
    calcCoords: e.calcCoords ?? null,
    km: route?.km ?? CITY_CENTER.km,
    min: route?.min ?? CITY_CENTER.min,
    destName: route ? nameOf(route) : l === "de" ? "Zürich Zentrum" : "Zurich city centre",
    priceIsCity: !route,
    vehicles,
    content: c,
    related: e.related
      .map((k) => routes.find((r) => r.slug === k))
      .filter((r): r is NonNullable<typeof r> => !!r)
      .map((r) => ({ key: r.slug, name: nameOf(r), price: routeTripPrice(r, "business_class_e") })),
    guides: e.guides
      .map((s) => blogPosts.find((p) => p.slug === s))
      .filter((p): p is NonNullable<typeof p> => !!p)
      .map((p) => teaserOf(p, l)),
    others: eventPages.filter((x) => x.slug !== e.slug).map((x) => ({ slug: x.slug, name: x.name, img: x.img, teaser: x[l].dates[0][1] })),
  };

  const faq: [string, string][] = [...c.faq, ...templateFaq(view, l)];
  const url = pathOf(l, slug);
  const card = swissEvents.find((s) => s.slug === e.card);
  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      serviceType: "Airport transfer",
      name: l === "de" ? `Transfer Flughafen Zürich – ${e.name} ${e.year}` : `Zurich Airport transfer – ${e.name} ${e.year}`,
      description: c.description,
      areaServed: "Switzerland",
      provider: {
        "@type": "LocalBusiness",
        name: "ZRH Airport Taxi",
        telephone: `+${WHATSAPP_NUMBER}`,
        address: { "@type": "PostalAddress", streetAddress: "Ifangstrasse 12, Stock 2", postalCode: "8302", addressLocality: "Kloten", addressCountry: "CH" },
      },
      offers: { "@type": "Offer", priceCurrency: "CHF", price: vehicles[0].price.toFixed(2) },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `/${l}` },
        { "@type": "ListItem", position: 2, name: "Events", item: `/${l}${localizePath("/events", l)}` },
        { "@type": "ListItem", position: 3, name: card ? (typeof card.name === "string" ? card.name : card.name[l]) : e.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];

  return (
    <>
      {jsonLd.map((obj, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(obj) }} />
      ))}
      <EventClient e={view} faq={faq} />
    </>
  );
}

/** Her etkinlik sayfasında ortak iki soru (fiyat + buluşma) */
function templateFaq(e: EventView, l: "de" | "en"): [string, string][] {
  const p = (i: number) => `CHF ${e.vehicles[i].price.toFixed(2)}`;
  const where = e.priceIsCity ? (l === "de" ? "in die Zürcher Innenstadt" : "to central Zurich") : (l === "de" ? `nach ${e.destName}` : `to ${e.destName}`);
  return l === "de"
    ? [
        [
          `Was kostet der Transfer vom Flughafen Zürich ${where} zum ${e.name}?`,
          `Ab ${p(0)} in der Business Class (Mercedes E-Klasse), ${p(1)} in der Business & Family Class (V-Klasse, bis 7 Personen) und ${p(2)} in der Premium Class (S-Klasse) – Festpreis pro Fahrzeug inklusive Gepäck und Wartezeit bei Ankunft.${e.priceIsCity ? " Der genaue Preis richtet sich nach Ihrer Adresse." : ""} Den Preis für Ihr Datum zeigt der Rechner auf dieser Seite.`,
        ],
        [
          "Wo treffe ich meinen Fahrer am Flughafen Zürich?",
          "Ihr Chauffeur erwartet Sie in der Ankunftshalle mit einem Namensschild. Er verfolgt Ihren Flug; 60 Minuten Wartezeit nach der Landung sind im Festpreis enthalten.",
        ],
      ]
    : [
        [
          `How much is the transfer from Zurich Airport ${where} for ${e.name}?`,
          `From ${p(0)} in Business Class (Mercedes E-Class), ${p(1)} in Business & Family Class (V-Class, up to 7 people) and ${p(2)} in Premium Class (S-Class) – a fixed price per vehicle including luggage and arrival waiting time.${e.priceIsCity ? " The exact price depends on your address." : ""} The calculator on this page shows the price for your date.`,
        ],
        [
          "Where do I meet my driver at Zurich Airport?",
          "Your chauffeur waits for you in the arrivals hall with a name sign. He tracks your flight; 60 minutes of waiting after landing are included in the fixed price.",
        ],
      ];
}
