"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { C, fleet, routes, routeTripPrice, FIXED_PRICES, FIXED_PRICE_PERIODS, airportName, transferPrice, hourlyPrice, HOURLY, NIGHT_SURCHARGE_TRANSFER, NIGHT_SURCHARGE_HOURLY, KM_RATE, BASE_FARE, INCLUDED_KM } from "../../config";
import { luggageLabel } from "../../bookingInfo";
import { tx } from "../../i18nX";
import { useLang } from "../../providers";
import { TopBar, SiteHeader, SiteFooter, FloatingButtons, PageHero, localName } from "../../components";

/** Fiyat tablosundaki örnek mesafeler (gündüz tarifesi) */
const SAMPLE_KM = [10, 25, 50, 100, 150, 250];

// Bölüm başlığı: küçük harf aralıklı etiket + eriyen altın çizgi (site imzası)
// Modül seviyesinde — her render'da yeniden oluşmaz (react-hooks/static-components)
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-baseline gap-4">
      <h2 className="min-w-0 text-[11px] font-bold uppercase tracking-[0.22em] sm:shrink-0" style={{ color: C.pine }}>
        {children}
      </h2>
      <span aria-hidden className="h-px flex-1" style={{ background: `linear-gradient(90deg, ${C.gold}66, transparent 70%)` }} />
    </div>
  );
}

/** Arama için sadeleştirme: küçük harf, aksansız, boşluk/tire yok (zurich = Zürich) */
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s\-.]/g, "");

export default function PreiseClient() {
  const { lang, P } = useLang();
  const X = tx[lang];
  const PR = X.prices;
  const [q, setQ] = useState("");
  const routeRows = useMemo(
    () => routes
      .map((r) => ({ r, name: typeof r.to === "string" ? r.to : r.to[lang], alt: typeof r.to === "string" ? r.to : `${r.to.de} ${r.to.en}` }))
      .sort((a, b) => a.name.localeCompare(b.name, lang)),
    [lang],
  );
  const shown = q.trim() ? routeRows.filter((x) => fold(x.alt).includes(fold(q.trim()))) : routeRows;
  const fixedNames = FIXED_PRICES.map((f) => f.names[0]).join(", ");
  const today = new Date().toISOString().slice(0, 10);
  const dt = (d: string) => d.split("-").reverse().join(".");
  const periodNote = FIXED_PRICE_PERIODS.filter((f) => f.to >= today)
    .map((f) => ` ${f.names[0]} ${dt(f.from)}–${dt(f.to)}: ${lang === "de" ? "Sonderpreis" : "special price"} E ${f.business_class_e} / V ${f.business_family_v}.`).join("");
  const bookHref = (name: string) => `${P("/buchung")}?${new URLSearchParams({ from: airportName(lang), to: name }).toString()}`;



  return (
    <div className="min-h-screen" style={{ background: C.ivory, color: C.ink }}>
      <TopBar />
      <SiteHeader active="preise" />

      <PageHero title={PR.title} crumb={PR.crumb} />

      <section className="mx-auto max-w-7xl px-5 py-10 md:py-14">
        <p className="max-w-2xl leading-relaxed text-stone-600">{PR.sub}</p>

        {/* 3 ilke — kart yok, sakin üç sütun */}
        <div className="mt-10 grid gap-8 border-y border-stone-200/80 py-8 md:grid-cols-3">
          {[PR.f1, PR.f2, PR.f3].map(([tt, dd], i) => (
            <div key={i}>
              <h2 className="flex items-center gap-2.5 text-sm font-bold" style={{ color: C.pine }}>
                <span aria-hidden className="h-1.5 w-1.5 rounded-full" style={{ background: C.gold }} />
                {tt}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{dd}</p>
            </div>
          ))}
        </div>

        {/* ── Araç sınıfları ── */}
        <div className="mt-14">
          <SectionLabel>{PR.classesTitle}</SectionLabel>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {fleet.map((v) => (
              <a
                key={v.car}
                href={P("/buchung")}
                className="group flex flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-28 items-center justify-center">
                  <Image
                    src={v.img}
                    alt={v.car}
                    width={230}
                    height={115}
                    className="max-h-28 w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="mt-5 text-base font-bold" style={{ color: C.pine }}>{localName(v.name, lang)}</h3>
                <p className="mt-0.5 text-xs text-stone-500">{v.car} · 👥 {v.pax} · 🧳 {luggageLabel(lang, v.bags)}</p>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-stone-500">{lang === "de" ? "ab" : "from"}</span>
                  <span className="font-display text-3xl font-semibold" style={{ color: C.pine }}>
                    CHF {BASE_FARE[v.id].toFixed(2)}
                  </span>
                </p>
                <p className="text-xs text-stone-400">{lang === "de" ? `Mindestpreis bis ca. ${INCLUDED_KM} km · Langstrecke ca. CHF ${KM_RATE[v.id].toFixed(2)}/km` : `Minimum fare up to approx. ${INCLUDED_KM} km · long distance approx. CHF ${KM_RATE[v.id].toFixed(2)}/km`}</p>
              </a>
            ))}
          </div>
        </div>

        {/* ── P3: Hedefe göre sabit fiyatlar — arama + satırdan rezervasyon ── */}
        <div className="mt-16" id="festpreise">
          <SectionLabel>{lang === "de" ? "Festpreise ab Flughafen Zürich nach Ziel" : "Fixed prices from Zurich Airport by destination"}</SectionLabel>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            {lang === "de"
              ? `Tagespreis pro Fahrzeug, in beide Richtungen gleich. ${routes.length} Ziele – suchen Sie Ihren Ort und buchen Sie direkt aus der Liste.`
              : `Daytime price per vehicle, the same in both directions. ${routes.length} destinations – search for your town and book straight from the list.`}
          </p>
          <div className="mt-5 max-w-md">
            <label htmlFor="route-search" className="sr-only">{lang === "de" ? "Ort suchen" : "Search destination"}</label>
            <input
              id="route-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
              placeholder={lang === "de" ? "Ort suchen, z. B. Luzern, Davos, Zermatt" : "Search a town, e.g. Lucerne, Davos, Zermatt"}
              className="w-full rounded-full border border-stone-300 bg-white px-5 py-3 text-[15px] outline-none transition-colors focus:border-[#C9A24B] focus:ring-2 focus:ring-[#C9A24B]/30"
            />
          </div>
          <div className="mt-5 max-h-[560px] overflow-auto rounded-2xl bg-white shadow-md ring-1 ring-black/5">
            <table className="w-full text-sm">
              <thead className="sticky top-0 z-10">
                <tr style={{ background: C.pine }}>
                  <th className="px-2.5 py-3 sm:px-4 text-left text-[11px] font-extrabold uppercase tracking-wider text-white">{lang === "de" ? "Ziel" : "Destination"}</th>
                  <th className="hidden px-2.5 py-3 sm:px-4 text-right text-[11px] font-extrabold uppercase tracking-wider text-white sm:table-cell">km</th>
                  {fleet.map((v) => (
                    <th key={v.id} className={`px-2.5 py-3 sm:px-4 text-right text-[11px] font-extrabold uppercase tracking-wider text-white ${v.id === "premium_s" ? "hidden md:table-cell" : ""}`}>{typeof v.name === "string" ? v.name : v.name[lang]}</th>
                  ))}
                  <th className="px-2.5 py-3 sm:px-4" aria-label={lang === "de" ? "Buchen" : "Book"} />
                </tr>
              </thead>
              <tbody>
                {shown.map(({ r, name }, i) => (
                  <tr key={r.slug} className={i % 2 ? "bg-[#FBF9F3]" : "bg-white"}>
                    <td className="px-2.5 py-2.5 sm:px-4 font-bold" style={{ color: C.pine }}>
                      <a href={P(`/${r.slug}`)} className="hover:underline">{name}</a>
                    </td>
                    <td className="hidden px-2.5 py-2.5 sm:px-4 text-right tabular-nums text-stone-500 sm:table-cell">{r.km}</td>
                    {fleet.map((v) => (
                      <td key={v.id} className={`px-2.5 py-2.5 sm:px-4 text-right tabular-nums text-stone-700 ${v.id === "premium_s" ? "hidden md:table-cell" : ""}`}>
                        {routeTripPrice(r, v.id).toFixed(2)}
                      </td>
                    ))}
                    <td className="px-2 py-2 text-right sm:px-3">
                      <a href={bookHref(name)} className="inline-block whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] sm:px-4 sm:text-[11px] font-extrabold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5" style={{ background: C.pine }}>
                        {lang === "de" ? "Buchen" : "Book"}
                      </a>
                    </td>
                  </tr>
                ))}
                {!shown.length && (
                  <tr><td colSpan={6} className="px-4 py-6 text-center text-sm text-stone-600">
                    {lang === "de" ? "Dieser Ort ist nicht in der Liste – " : "This place is not on the list – "}
                    <a href={P("/buchung")} className="font-bold underline" style={{ color: C.pine }}>{lang === "de" ? "Preis für jede Adresse berechnen" : "calculate the price for any address"}</a>
                  </td></tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-stone-500">
            {lang === "de"
              ? `Preise in CHF, inkl. MwSt. Nachts 00–06 Uhr +${Math.round(NIGHT_SURCHARGE_TRANSFER * 100)} %. ${fixedNames} (E- und V-Klasse): Festpreis rund um die Uhr.${periodNote}`
              : `Prices in CHF, incl. VAT. At night 00–06 +${Math.round(NIGHT_SURCHARGE_TRANSFER * 100)}%. ${fixedNames} (E and V Class): fixed price around the clock.${periodNote}`}
          </p>
        </div>

        {/* ── Rota tablosu ── */}
        {/* Kilometertarif: sabit fiyat (ilk INCLUDED_KM km) + aşan km × km ücreti; örnek mesafeler */}
        <div className="mt-16">
          <SectionLabel>{lang === "de" ? "So berechnet sich Ihr Festpreis" : "How your fixed price is calculated"}</SectionLabel>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            {lang === "de"
              ? `Für unsere Strecken gilt ein fester Preis pro Fahrzeug. Für andere Adressen richtet sich der Preis nach der tatsächlichen Fahrstrecke: Mindestpreis bis ca. ${INCLUDED_KM} km, danach ein Kilometerpreis, der mit der Distanz leicht sinkt – für jede Adresse in der Schweiz und den Nachbarländern.`
              : `Our routes have a fixed price per vehicle. For other addresses the price depends on the actual driving route: minimum fare up to approx. ${INCLUDED_KM} km, then a kilometre rate that decreases slightly with distance – for any address in Switzerland and neighbouring countries.`}
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-md ring-1 ring-black/5">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ background: C.pine }}>
                  <th className="px-5 py-3 text-left text-[11px] font-extrabold uppercase tracking-wider text-white">{lang === "de" ? "Distanz" : "Distance"}</th>
                  
                  {fleet.map((v) => (
                    <th key={v.id} className="px-5 py-3 text-right text-[11px] font-extrabold uppercase tracking-wider text-white">{typeof v.name === "string" ? v.name : v.name[lang]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SAMPLE_KM.map((km, i) => (
                  <tr key={km} className={i % 2 ? "bg-[#FBF9F3]" : "bg-white"}>
                    <td className="px-5 py-3 font-bold" style={{ color: C.pine }}>{km <= INCLUDED_KM ? `0–${INCLUDED_KM} km` : `${km} km`}</td>
                    {fleet.map((v) => (
                      <td key={v.id} className="px-5 py-3 text-right tabular-nums text-stone-700">
                        <b>CHF {transferPrice(km, v.id).toFixed(2)}</b>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-stone-500">
            {lang === "de"
              ? `Mindestpreis bis ca. ${INCLUDED_KM} km: ${fleet.map((v) => `${typeof v.name === "string" ? v.name : v.name.de} CHF ${BASE_FARE[v.id].toFixed(2)}`).join(" · ")}. Kilometerpreis auf Langstrecken ca.: ${fleet.map((v) => `${typeof v.name === "string" ? v.name : v.name.de} CHF ${KM_RATE[v.id].toFixed(2)}`).join(" · ")}. Alle Preise pro Fahrzeug, inkl. MwSt., Meet & Greet, Flugverfolgung, 60 Min. Wartezeit und Kindersitzen.`
              : `Minimum fare up to approx. ${INCLUDED_KM} km: ${fleet.map((v) => `${typeof v.name === "string" ? v.name : v.name.en} CHF ${BASE_FARE[v.id].toFixed(2)}`).join(" · ")}. Kilometre rate on long trips approx.: ${fleet.map((v) => `${typeof v.name === "string" ? v.name : v.name.en} CHF ${KM_RATE[v.id].toFixed(2)}`).join(" · ")}. All prices per vehicle, incl. VAT, meet & greet, flight tracking, 60 min waiting time and child seats.`}
          </p>
          <a href={P("/buchung")} className="mt-6 inline-block rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-wider transition-transform hover:-translate-y-0.5" style={{ background: C.gold, color: C.pine }}>
            {lang === "de" ? "Preis für meine Adresse berechnen" : "Calculate the price for my address"} →
          </a>
        </div>

        {/* Saatlik tarife + gece tarifesi */}
        <div className="mt-14 grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <div className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
            <p className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: C.gold }}>
              {lang === "de" ? "Stundenbuchung" : "Hourly booking"}
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight" style={{ color: C.pine }}>
              {lang === "de" ? "Chauffeur zur freien Verfügung" : "Chauffeur at your disposal"}
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              {lang === "de"
                ? `Erste Stunde CHF ${HOURLY.firstHour}, jede weitere Stunde CHF ${HOURLY.extraHour}. Inklusive ${HOURLY.kmPerHour} km pro Stunde; bei längeren Strecken gilt der Kilometerpreis der Fahrzeugklasse. Beispiele für 3 Stunden:`
                : `First hour CHF ${HOURLY.firstHour}, each additional hour CHF ${HOURLY.extraHour}. Includes ${HOURLY.kmPerHour} km per hour; for longer distances the class kilometre rate applies. Examples for 3 hours:`}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {fleet.map((v) => (
                <div key={v.id} className="rounded-xl px-4 py-3" style={{ background: "#FBF7EE" }}>
                  <p className="text-xs font-bold text-stone-500">{typeof v.name === "string" ? v.name : v.name[lang]}</p>
                  <p className="font-mono text-lg font-extrabold" style={{ color: C.pine }}>CHF {hourlyPrice(3, v.id)}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl p-6 text-white" style={{ background: C.pine }}>
            <p className="text-[11px] font-bold uppercase tracking-[0.15em]" style={{ color: C.gold }}>
              {lang === "de" ? "Nachttarif" : "Night tariff"}
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight">00:00 – 06:00</h2>
            <p className="mt-2 text-sm text-white/80">
              {lang === "de"
                ? `Für Fahrten mit Abholung zwischen Mitternacht und 6 Uhr gilt ein Zuschlag von ${Math.round(NIGHT_SURCHARGE_TRANSFER * 100)} % (Stundenbuchungen ${Math.round(NIGHT_SURCHARGE_HOURLY * 100)} %). Er wird bei der Buchung sofort im Preis angezeigt – keine Überraschung am Ziel.`
                : `For pickups between midnight and 6 am a surcharge of ${Math.round(NIGHT_SURCHARGE_TRANSFER * 100)} % applies (hourly bookings ${Math.round(NIGHT_SURCHARGE_HOURLY * 100)} %). It is shown in the price immediately when booking – no surprise at the destination.`}
            </p>
            <p className="mt-3 text-xs text-white/60">
              {lang === "de" ? "Tagsüber, am Wochenende und an Feiertagen: keine Zuschläge." : "Daytime, weekends and public holidays: no surcharges."}
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
      <FloatingButtons />
    </div>
  );
}
