// ─────────────────────────────────────────────────────────────
//  /taxi açılış sayfası (Google Ads "taxi zurich airport" anahtar kelime grubu).
//  Ana sayfanın aynısı + anahtar kelimeye özel başlık, fiyat tablosu, 3 kart ve kısa SSS.
//  Anahtar kelimeler: taxi zurich airport, zurich airport taxi, airport taxi zurich,
//  taxi from zurich airport, zrh airport taxi, zurich taxi airport, taxi to zurich airport,
//  taxi zurich airport price, airport taxi zurich kloten.
//  Fiyatlar metne elle yazılmaz: config'ten gelir.
// ─────────────────────────────────────────────────────────────
import { NIGHT_SURCHARGE_TRANSFER } from "../../config";

const night = Math.round(NIGHT_SURCHARGE_TRANSFER * 100);

/** Fiyat tablosundaki hedefler (sırayla); "city" = Zürich HB */
export const TAXI_PRICE_ROWS = [
  "city",
  "zurich-airport-to-winterthur",
  "zurich-airport-to-zug",
  "zurich-airport-to-luzern",
  "zurich-airport-to-basel",
  "zurich-airport-to-bern",
  "zurich-airport-to-st-moritz",
  "zurich-airport-to-zermatt",
] as const;

export const taxiMeta = {
  en: {
    title: "Taxi Zurich Airport – Fixed-Price Airport Taxi ZRH, 24/7",
    description: "Zurich Airport taxi at a fixed price: taxi from and to Zurich Airport (ZRH), Mercedes, meet & greet in the arrival hall, 60 min waiting. Based in Kloten. See prices and book in 1 minute.",
  },
  de: {
    title: "Taxi Zürich Flughafen – Flughafentaxi ZRH zum Festpreis, 24/7",
    description: "Taxi Zürich Flughafen zum Festpreis: Taxi vom und zum Flughafen Zürich (ZRH), Mercedes, Meet & Greet in der Ankunftshalle, 60 Min. Wartezeit. Sitz in Kloten. Preise ansehen, in 1 Minute buchen.",
  },
};

export const taxiText = {
  en: {
    h1: "Taxi Zurich Airport",
    h1sub: "Fixed-price airport taxi – ZRH, 24/7",
    priceEyebrow: "Taxi Zurich Airport price",
    priceTitle: "Zurich Airport taxi prices – fixed before you book",
    priceSub: "The price is set per vehicle when you book – no meter, no traffic surcharge, luggage included. Same price for a taxi from Zurich Airport and a taxi to Zurich Airport.",
    cityName: "Zurich city centre (main station)",
    colDest: "From / to Zurich Airport",
    allPrices: "All 61 destinations and prices",
    priceNote: `Daytime prices in CHF incl. VAT, per vehicle. 00:00–06:00 +${night}%, shown in the price immediately.`,
    cards: [
      ["Taxi from Zurich Airport", "Your driver waits in the arrival hall right after baggage claim with a name sign. We track your flight; 60 minutes of waiting after the actual landing are included."],
      ["Taxi to Zurich Airport", "Pickup at your hotel, home or office at the agreed time. Send us your flight number and address – we suggest a pickup time with enough buffer for check-in."],
      ["Airport taxi Zurich Kloten", "We are based in Kloten, a few minutes from the terminal, and drive around the clock – including early-morning departures and the last arrivals of the night."],
    ] as [string, string][],
    vsTitle: "ZRH airport taxi or taxi rank?",
    vs: [
      ["Price", "Fixed price confirmed before the ride", "Taximeter – the price is known at the end"],
      ["Waiting", "Driver waits for you in the arrival hall", "Queue at the rank"],
      ["Vehicle", "Mercedes E, V or S Class – up to 7 passengers", "Whichever car is next"],
      ["Booking", "Online in 1 minute, confirmation by email", "No booking possible"],
    ] as [string, string, string][],
    vsCols: ["", "ZRH Airport Taxi", "Taxi rank"],
    faqTitle: "Zurich Airport taxi – quick answers",
    cta: "Check my price",
  },
  de: {
    h1: "Taxi Zürich Flughafen",
    h1sub: "Flughafentaxi zum Festpreis – ZRH, 24/7",
    priceEyebrow: "Taxi Zürich Flughafen Preis",
    priceTitle: "Preise Flughafentaxi Zürich – fix vor der Buchung",
    priceSub: "Der Preis gilt pro Fahrzeug und steht bei der Buchung fest – kein Taxameter, kein Stauzuschlag, Gepäck inklusive. Gleicher Preis für das Taxi vom und zum Flughafen Zürich.",
    cityName: "Zürich Innenstadt (Hauptbahnhof)",
    colDest: "Ab / bis Flughafen Zürich",
    allPrices: "Alle 61 Ziele und Preise",
    priceNote: `Tagespreise in CHF inkl. MwSt., pro Fahrzeug. 00:00–06:00 Uhr +${night} %, sofort im Preis angezeigt.`,
    cards: [
      ["Taxi vom Flughafen Zürich", "Ihr Fahrer wartet in der Ankunftshalle direkt hinter der Gepäckausgabe mit Namensschild. Wir verfolgen Ihren Flug; 60 Minuten Wartezeit nach der tatsächlichen Landung sind inklusive."],
      ["Taxi zum Flughafen Zürich", "Abholung am Hotel, zu Hause oder im Büro zur vereinbarten Zeit. Senden Sie uns Flugnummer und Adresse – wir schlagen eine Abholzeit mit genug Puffer für den Check-in vor."],
      ["Flughafentaxi Zürich Kloten", "Wir sitzen in Kloten, wenige Minuten vom Terminal, und fahren rund um die Uhr – auch zu frühen Abflügen und nach den letzten Landungen der Nacht."],
    ] as [string, string][],
    vsTitle: "Flughafentaxi ZRH oder Taxistand?",
    vs: [
      ["Preis", "Festpreis, vor der Fahrt bestätigt", "Taxameter – Preis erst am Ziel bekannt"],
      ["Warten", "Fahrer wartet in der Ankunftshalle", "Schlange am Taxistand"],
      ["Fahrzeug", "Mercedes E-, V- oder S-Klasse – bis 7 Personen", "Das nächste freie Auto"],
      ["Buchung", "Online in 1 Minute, Bestätigung per E-Mail", "Keine Vorausbuchung"],
    ] as [string, string, string][],
    vsCols: ["", "ZRH Airport Taxi", "Taxistand"],
    faqTitle: "Taxi Flughafen Zürich – kurze Antworten",
    cta: "Meinen Preis prüfen",
  },
};

/** Kısa SSS (sayfada + FAQPage şeması). Şehir fiyatı çağıran tarafından eklenir. */
export function taxiFaq(lang: "de" | "en", cityPrice: string): [string, string][] {
  return lang === "de"
    ? [
        ["Was kostet ein Taxi vom Flughafen Zürich in die Stadt?", `Zum Hauptbahnhof Zürich CHF ${cityPrice} in der Business Class (Mercedes E-Klasse), als Festpreis pro Fahrzeug inkl. MwSt.`],
        ["Ist der Preis pro Person?", "Nein, pro Fahrzeug. In der V-Klasse fahren bis zu 7 Personen zum selben Preis."],
        ["Wo treffe ich den Fahrer am Flughafen Zürich?", "In der öffentlichen Ankunftshalle direkt hinter der Gepäckausgabe, mit Namensschild. Bitte nicht zum Taxistand gehen."],
        ["Fahren Sie nachts zum Flughafen Zürich?", `Ja, rund um die Uhr. Zwischen 00:00 und 06:00 Uhr gilt ein Nachttarif von +${night} %, der bei der Buchung sofort im Preis steht.`],
        ["Kann ich kostenlos stornieren?", "Ja, bis 24 Stunden vor der Abholung – per Antwort auf die Bestätigung oder per WhatsApp."],
      ]
    : [
        ["How much is a taxi from Zurich Airport to the city?", `To Zurich main station CHF ${cityPrice} in Business Class (Mercedes E-Class), as a fixed price per vehicle incl. VAT.`],
        ["Is the price per person?", "No, per vehicle. Up to 7 people travel for the same price in the V-Class."],
        ["Where do I meet the driver at Zurich Airport?", "In the public arrival hall right after baggage claim, with a name sign. Please do not go to the taxi rank."],
        ["Do you drive to Zurich Airport at night?", `Yes, around the clock. Between 00:00 and 06:00 a night tariff of +${night}% applies, shown in the price immediately when you book.`],
        ["Can I cancel free of charge?", "Yes, up to 24 hours before pickup – reply to the confirmation or send us a WhatsApp."],
      ];
}
