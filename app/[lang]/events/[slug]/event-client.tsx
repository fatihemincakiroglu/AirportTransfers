"use client";

import Image from "next/image";
import type { ReactNode } from "react";

import { C, airportName, type VehicleId } from "../../../config";
import { luggageLabel } from "../../../bookingInfo";
import { t } from "../../../i18n";
import { useLang } from "../../../providers";
import { TopBar, SiteHeader, SiteFooter, FloatingButtons } from "../../../components";
import PriceCalc from "../../../price-calc";
import type { EventLang } from "../../../eventPages";
import type { PostTeaser } from "../../../blogTaxonomy";

/** Sunucunun hazırladığı tek etkinlik görünümü (yalnızca istenen dil) */
export type EventView = {
  slug: string;
  name: string;
  img: string;
  imgAlt: string;
  start: string;
  bookTo: string;
  calcTo: string;
  calcCoords: { lat: number; lon: number } | null;
  km: number;
  min: number;
  destName: string;
  /** Fiyat şehir merkezi örneği mi (sabit rota yok) */
  priceIsCity: boolean;
  vehicles: { id: VehicleId; name: string; car: string; pax: number; bags: number; img: string; price: number }[];
  content: EventLang;
  related: { key: string; name: string; price: number }[];
  guides: PostTeaser[];
  others: { slug: string; name: string; img: string; teaser: string }[];
};

function H2({ children }: { children: ReactNode }) {
  return <h2 className="font-display mt-12 text-2xl font-semibold" style={{ color: C.pine }}>{children}</h2>;
}

const fmtDur = (min: number, de: boolean) => {
  if (min < 60) return de ? `${min} Min.` : `${min} mins`;
  const h = Math.floor(min / 60), m = min % 60;
  return de ? `${h} Std.${m ? ` ${m} Min.` : ""}` : `${h} h${m ? ` ${m} mins` : ""}`;
};

export default function EventClient({ e, faq }: { e: EventView; faq: [string, string][] }) {
  const { lang, P } = useLang();
  const L = t[lang];
  const de = lang === "de";
  const c = e.content;
  const chf = (n: number) => `CHF ${n.toFixed(2)}`;
  const ca = e.priceIsCity ? (de ? "ca. " : "approx. ") : "";

  /** Rezervasyon: havalimanı → etkinlik yeri, etkinliğin ilk günüyle ön-dolu */
  const bookHref = `${P("/buchung")}?${new URLSearchParams({ from: airportName(lang, true), to: e.bookTo, date: e.start }).toString()}`;

  const steps: [string, string][] = de
    ? [
        ["Preis sehen und buchen", "Wählen Sie Fahrzeug und Datum; der Festpreis steht vor der Buchung fest. Sie erhalten eine Bestätigung per E-Mail."],
        ["Empfang am Flughafen Zürich", "Ihr Chauffeur verfolgt den Flug und wartet mit Namensschild in der Ankunftshalle. 60 Minuten Wartezeit nach der Landung sind inklusive."],
        [`Direkt zum ${e.name}`, "Der Fahrer übernimmt das Gepäck und bringt Sie ohne Umwege zu Ihrem Hotel oder zum vereinbarten Absetzpunkt. Die Rückfahrt buchen Sie einfach dazu."],
      ]
    : [
        ["See the price and book", "Choose vehicle and date; the fixed price is set before you book. You receive a confirmation by email."],
        ["Welcome at Zurich Airport", "Your chauffeur tracks the flight and waits with a name sign in the arrivals hall. 60 minutes of waiting after landing are included."],
        [`Straight to ${e.name}`, "The driver takes care of your luggage and drives you directly to your hotel or the agreed drop-off point. Simply add the return trip."],
      ];

  return (
    <div className="min-h-screen" style={{ background: C.ivory, color: C.ink }}>
      <TopBar />
      <SiteHeader active="events" />

      {/* Başlık */}
      <section style={{ background: C.ivory }}>
        <div className="mx-auto max-w-4xl px-5 pb-8 pt-8">
          <nav className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            <a href={P("/")} className="transition-colors hover:text-[#0C2E25]">{L.nav.home}</a>
            <span className="text-stone-300">/</span>
            <a href={P("/events")} className="transition-colors hover:text-[#0C2E25]">Events</a>
            <span className="text-stone-300">/</span>
            <span style={{ color: C.pine }}>{e.name}</span>
          </nav>
          <span className="mt-3 block h-0.5 w-10" style={{ background: C.gold }} />
          <h1 className="font-display mt-3 text-3xl font-semibold leading-tight md:text-5xl" style={{ color: C.pine }}>{c.h1}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-700">{c.teaser}</p>
          <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-600">
            <span>📅 {c.dates[0][1]}</span>
            <span>📍 {c.venue}</span>
            <span>🛣 {ca}{Math.round(e.km)} km · {ca}{fmtDur(e.min, de)}</span>
            <span className="rounded-full px-3 py-0.5 text-xs font-extrabold uppercase" style={{ background: C.gold, color: C.pine }}>
              {de ? `ab ${chf(e.vehicles[0].price)} pro Fahrzeug` : `from ${chf(e.vehicles[0].price)} per vehicle`}
            </span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={bookHref} className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-extrabold uppercase tracking-wide transition-transform hover:-translate-y-0.5" style={{ background: C.pine, color: C.gold }}>
              {de ? "Transfer buchen" : "Book your transfer"} →
            </a>
          </div>
        </div>
        <div aria-hidden className="mx-auto h-px max-w-4xl px-5">
          <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${C.gold} 0%, ${C.gold}66 30%, transparent 75%)` }} />
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-14 pt-8">
        <div className="space-y-4 leading-relaxed text-stone-700">
          {c.intro.map((p, i) => <p key={i}>{p}</p>)}
        </div>

        {/* Tarihler */}
        <H2>{de ? `Daten ${e.start.slice(0, 4)}` : `Dates ${e.start.slice(0, 4)}`}</H2>
        <dl className="mt-5 divide-y divide-stone-200 overflow-hidden rounded-2xl bg-white ring-1 ring-black/5">
          {c.dates.map(([k, v]) => (
            <div key={k} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] sm:gap-4">
              <dt className="text-sm font-bold" style={{ color: C.pine }}>{k}</dt>
              <dd className="text-sm text-stone-700">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-stone-500">
          {de ? "Angaben gemäss Veranstalter; Änderungen vorbehalten." : "Details as published by the organiser; subject to change."}
        </p>

        <div className="relative mt-10 h-56 overflow-hidden rounded-2xl shadow-md md:h-72" style={{ backgroundColor: C.pine }}>
          <Image src={e.img} alt={e.imgAlt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
        </div>

        {/* Transfer seçenekleri */}
        <H2>{de ? "Transfer ab Flughafen Zürich" : "Transfer from Zurich Airport"}</H2>
        <div className="mt-4 space-y-4 leading-relaxed text-stone-700">
          {c.transfer.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </article>

      {/* Araçlar */}
      <section className="border-y border-stone-200 bg-white">
        <div className="mx-auto max-w-5xl px-5 py-12">
          <h2 className="font-display text-2xl font-semibold md:text-3xl" style={{ color: C.pine }}>
            {de ? "Fahrzeuge und Festpreise" : "Vehicles and fixed prices"}
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            {de
              ? `Flughafen Zürich → ${e.destName}, pro Fahrzeug, inkl. MwSt.${e.priceIsCity ? " Richtpreis für ca. 12 km; der genaue Preis richtet sich nach Ihrer Adresse." : ""}`
              : `Zurich Airport → ${e.destName}, per vehicle, incl. VAT.${e.priceIsCity ? " Guide price for approx. 12 km; the exact price depends on your address." : ""}`}
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {e.vehicles.map((v) => (
              <div key={v.id} className="flex flex-col rounded-2xl bg-stone-50 p-6 ring-1 ring-black/5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: C.goldText }}>{v.name}</p>
                <p className="mt-1 text-lg font-extrabold" style={{ color: C.pine }}>{v.car}</p>
                <div className="relative mt-3 h-28">
                  <Image src={v.img} alt={v.car} fill sizes="(max-width: 768px) 100vw, 300px" className="object-contain" />
                </div>
                <p className="mt-3 text-sm text-stone-600">
                  👤 {de ? `bis ${v.pax} Personen` : `up to ${v.pax} passengers`} · 🧳 {luggageLabel(de ? "de" : "en", v.bags)}
                </p>
                <p className="mt-3 font-mono text-2xl font-extrabold" style={{ color: C.pine }}>
                  <span className="mr-1 text-xs font-bold uppercase text-stone-500">{de ? "ab" : "from"}</span>{chf(v.price)}
                </p>
                <a href={bookHref} className="mt-4 inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-extrabold uppercase tracking-wide" style={{ background: C.gold, color: C.pine }}>
                  {de ? "Buchen" : "Book"} →
                </a>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-stone-500">
            {de
              ? "Zwischen 00:00 und 06:00 Uhr gilt auf Kilometertarif-Strecken ein Nachtzuschlag von 20 %. Meet & Greet, Flugverfolgung, Kindersitze und Skitaschen sind inklusive."
              : "Between midnight and 6 am a 20 % night surcharge applies on kilometre-tariff routes. Meet & greet, flight tracking, child seats and ski bags are included."}
          </p>
        </div>
      </section>

      {/* Fiyat hesaplayıcı */}
      <section className="mx-auto max-w-4xl px-5">
        <PriceCalc
          defaultTo={e.calcTo}
          toCoords={e.calcCoords ?? undefined}
          title={de ? `Preis für Ihr Datum: ${e.name}` : `Price for your date: ${e.name}`}
          source={`event:${e.slug}`}
        />
      </section>

      <article className="mx-auto max-w-3xl px-5 pb-14">
        <H2>{de ? "Tipps für Ihre Anreise" : "Tips for your trip"}</H2>
        <ul className="mt-4 space-y-2.5">
          {c.tips.map((tip, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-stone-700">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: C.gold }} />
              <span>{tip}</span>
            </li>
          ))}
        </ul>

        <H2>{de ? "So läuft Ihr Transfer" : "How your transfer works"}</H2>
        <ol className="mt-5 space-y-4">
          {steps.map(([title, text], i) => (
            <li key={i} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-extrabold" style={{ background: C.pine, color: C.gold }}>{i + 1}</span>
              <span>
                <b className="block" style={{ color: C.pine }}>{title}</b>
                <span className="mt-1 block text-sm leading-relaxed text-stone-600">{text}</span>
              </span>
            </li>
          ))}
        </ol>

        <H2>{de ? "Häufige Fragen" : "Frequently asked questions"}</H2>
        <div className="mt-5 divide-y divide-stone-200 rounded-2xl bg-white px-5 ring-1 ring-black/5">
          {faq.map(([q, a], i) => (
            <details key={i} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold" style={{ color: C.pine }}>
                {q}
                <span className="shrink-0 transition-transform group-open:rotate-45" style={{ color: C.gold }}>＋</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-stone-600">{a}</p>
            </details>
          ))}
        </div>

        {/* İlgili rotalar + rehberler */}
        <div className="mt-12 rounded-2xl p-6 md:p-8" style={{ background: "#FBF7EE", boxShadow: `inset 3px 0 0 ${C.gold}` }}>
          <h2 className="font-display text-2xl font-semibold" style={{ color: C.pine }}>
            {de ? "Passende Strecken" : "Related routes"}
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-3">
            {e.related.map((r) => (
              <li key={r.key}>
                <a href={P(`/${r.key}`)} className="block rounded-xl bg-white px-4 py-3 ring-1 ring-black/5 transition-shadow hover:shadow-md">
                  <span className="block text-sm font-bold" style={{ color: C.pine }}>{de ? `Flughafen Zürich → ${r.name}` : `Zurich Airport → ${r.name}`}</span>
                  <span className="mt-0.5 block text-xs text-stone-500">{de ? "ab" : "from"} {chf(r.price)}</span>
                </a>
              </li>
            ))}
          </ul>
          {e.guides.length > 0 && (
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {e.guides.map((p) => (
                <li key={p.slug}>
                  <a href={P(`/blog/${p.slug}`)} className="group flex h-full gap-3.5 rounded-xl bg-white p-3 ring-1 ring-black/5 transition-shadow hover:shadow-md">
                    <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg" style={{ backgroundColor: C.pine }}>
                      <Image src={p.img} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-bold leading-snug group-hover:underline" style={{ color: C.pine }}>{p.title}</span>
                      <span className="mt-1 block text-[11px] text-stone-500">🕐 {p.minutes} {L.blogSec.minRead}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-stone-500">
          {de
            ? `ZRH Airport Taxi ist ein unabhängiger Transferdienst und weder Veranstalter noch offizieller Partner von ${e.name}. Tickets und Akkreditierungen erhalten Sie beim Veranstalter.`
            : `ZRH Airport Taxi is an independent transfer service and neither the organiser nor an official partner of ${e.name}. Tickets and accreditation are available from the organiser.`}
        </p>
      </article>

      {/* Diğer etkinlikler */}
      <section className="border-t border-stone-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 md:py-16">
          <div className="flex items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold md:text-3xl" style={{ color: C.pine }}>
              {de ? "Weitere Event-Transfers" : "More event transfers"}
            </h2>
            <a href={P("/events")} className="text-[12px] font-extrabold uppercase tracking-[0.15em] hover:underline" style={{ color: C.goldText }}>
              {de ? "Alle Events" : "All events"}
            </a>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {e.others.map((s) => (
              <a key={s.slug} href={P(`/events/${s.slug}`)} className="group flex flex-col overflow-hidden rounded-2xl bg-stone-50 ring-1 ring-black/5 transition-shadow hover:shadow-lg">
                <span className="relative block h-32 overflow-hidden" style={{ backgroundColor: C.pine }}>
                  <Image src={s.img} alt="" fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </span>
                <span className="flex flex-1 flex-col p-4">
                  <span className="text-[16px] font-extrabold leading-snug group-hover:underline" style={{ color: C.pine }}>{s.name}</span>
                  <span className="mt-1.5 text-sm leading-relaxed text-stone-600">{s.teaser}</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter compact />
      <FloatingButtons />
    </div>
  );
}
