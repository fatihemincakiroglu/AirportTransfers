// ─────────────────────────────────────────────────────────────
//  Rezervasyon akışındaki koşul ve bilgi metinleri (DEV-03, DEV-08, araç kartları).
//  Tek kaynak: fiyat kartı, özet kutusu ve son adım aynı metni kullanır. SSS cevapları
//  (i18n.ts / faqContent.ts) bu metinlerle tutarlı tutulmalı: 24 saat ücretsiz iptal,
//  60 dk bekleme, gece 00–06 +%20 (saatlik +%30), buluşma Ankunftshalle'de isim tabelasıyla.
// ─────────────────────────────────────────────────────────────
import { NIGHT_SURCHARGE_TRANSFER, NIGHT_SURCHARGE_HOURLY } from "./config";

type L = "de" | "en";
const pct = (x: number) => Math.round(x * 100);

/** Fiyatın yanında gösterilen koşullar (kısa) */
export function priceConditions(lang: L, hourly = false): string[] {
  const night = pct(hourly ? NIGHT_SURCHARGE_HOURLY : NIGHT_SURCHARGE_TRANSFER);
  return lang === "de"
    ? [
        "Festpreis pro Fahrzeug, inkl. MwSt. – Gepäck ohne Aufpreis",
        `Nachttarif 00–06 Uhr: +${night} %, bereits im Preis enthalten`,
        "60 Min. Wartezeit nach der Landung inklusive",
        "Kostenlose Stornierung bis 24 Std. vor Abholung",
      ]
    : [
        "Fixed price per vehicle, incl. VAT – no charge for luggage",
        `Night tariff 00–06: +${night}%, already included in the price`,
        "60 min waiting time after landing included",
        "Free cancellation up to 24 h before pickup",
      ];
}

/** Araç kartı: bagaj kapasitesi türüyle */
export function luggageLabel(lang: L, bags: number): string {
  return lang === "de"
    ? `${bags} grosse Koffer + Handgepäck`
    : `${bags} large suitcases + hand luggage`;
}

/** Son adım: buluşma ve onay bilgisi */
export function nextSteps(lang: L, airportPickup: boolean): { title: string; items: [string, string][] } {
  const de = lang === "de";
  const meet: [string, string] = airportPickup
    ? [de ? "Treffpunkt" : "Meeting point",
       de ? "Ankunftshalle direkt hinter der Gepäckausgabe – der Fahrer wartet mit Namensschild. Über Ihre Flugnummer wissen wir, ob Sie in Ankunft 1 oder 2 ankommen. Bitte nicht zum Taxistand gehen."
          : "Arrival hall right after baggage claim – the driver waits with a name sign. Your flight number tells us whether you arrive at Arrival 1 or 2. Please do not go to the taxi rank."]
    : [de ? "Treffpunkt" : "Meeting point",
       de ? "Der Fahrer holt Sie zur gebuchten Zeit an der angegebenen Abholadresse ab."
          : "The driver picks you up at the booked time at the pickup address you entered."];
  return {
    title: de ? "So geht es weiter" : "What happens next",
    items: [
      [de ? "Bestätigung" : "Confirmation",
       de ? "Sofort eine Eingangsbestätigung per E-Mail, die Buchungsbestätigung mit Referenz in der Regel innert 2 Minuten."
          : "An acknowledgement by email right away, the booking confirmation with reference usually within 2 minutes."],
      meet,
      ...(airportPickup
        ? [[de ? "Flugverspätung" : "Flight delay",
            de ? "Wir verfolgen Ihren Flug und passen die Abholung an. 60 Min. nach der tatsächlichen Landung sind inklusive."
               : "We track your flight and adjust the pickup. 60 min after the actual landing are included."] as [string, string]]
        : []),
      [de ? "Änderung & Storno" : "Changes & cancellation",
       de ? "Bis 24 Std. vorher kostenlos – per Antwort auf die Bestätigung oder per WhatsApp mit Ihrer Referenz."
          : "Free of charge up to 24 h before – reply to the confirmation or send us your reference via WhatsApp."],
    ],
  };
}
