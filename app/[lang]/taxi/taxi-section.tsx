"use client";

import { C, routes, fleet, routeTripPrice, cityCenterPrice, chfText } from "../../config";
import { useLang } from "../../providers";
import { Eyebrow, localName } from "../../components";
import { TAXI_PRICE_ROWS, taxiText, taxiFaq } from "./taxi-content";

/** /taxi sayfasına özel bölüm: fiyat tablosu, 3 kart, taksi durağı karşılaştırması, kısa SSS */
export default function TaxiSection() {
  const { lang, P } = useLang();
  const T = taxiText[lang];
  const rows = TAXI_PRICE_ROWS.map((key) => {
    if (key === "city") {
      return { key, name: T.cityName, href: null as string | null, prices: fleet.map((v) => cityCenterPrice(v.id)) };
    }
    const r = routes.find((x) => x.slug === key)!;
    return { key, name: localName(r.to, lang), href: P(`/${r.slug}`), prices: fleet.map((v) => routeTripPrice(r, v.id)) };
  });
  const faq = taxiFaq(lang, chfText(cityCenterPrice("business_class_e")));

  return (
    <>
      {/* ── Fiyat tablosu (taxi zurich airport price) ── */}
      <section id="taxi-preise" className="mx-auto max-w-7xl px-5 pt-16 md:pt-24">
        <Eyebrow>{T.priceEyebrow}</Eyebrow>
        <h2 className="font-display mt-2 text-3xl font-semibold md:text-4xl" style={{ color: C.pine }}>{T.priceTitle}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-stone-600">{T.priceSub}</p>
        <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-md ring-1 ring-black/5">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: C.pine }}>
                <th className="px-3 py-3 text-left text-[11px] font-extrabold uppercase tracking-wider text-white sm:px-5">{T.colDest}</th>
                {fleet.map((v) => (
                  <th key={v.id} className={`px-3 py-3 text-right text-[11px] font-extrabold uppercase tracking-wider text-white sm:px-5 ${v.id === "premium_s" ? "hidden md:table-cell" : ""}`}>
                    {localName(v.name, lang)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.key} className={i % 2 ? "bg-[#FBF9F3]" : "bg-white"}>
                  <td className="px-3 py-3 font-bold sm:px-5" style={{ color: C.pine }}>
                    {r.href ? <a href={r.href} className="hover:underline">{r.name}</a> : r.name}
                  </td>
                  {r.prices.map((p, j) => (
                    <td key={j} className={`px-3 py-3 text-right tabular-nums text-stone-700 sm:px-5 ${fleet[j].id === "premium_s" ? "hidden md:table-cell" : ""}`}>
                      CHF {p.toFixed(2)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-stone-500">{T.priceNote}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#buchen" className="rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-wider transition-transform hover:-translate-y-0.5" style={{ background: C.gold, color: C.pine }}>
            {T.cta} →
          </a>
          <a href={`${P("/preise")}#festpreise`} className="rounded-full border px-6 py-3 text-sm font-bold transition-colors hover:bg-white" style={{ borderColor: C.pine, color: C.pine }}>
            {T.allPrices} ↗
          </a>
        </div>
      </section>

      {/* ── 3 kart: from / to / Kloten ── */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pt-14 md:grid-cols-3">
        {T.cards.map(([h, d]) => (
          <div key={h} className="rounded-2xl bg-white p-6 shadow-md ring-1 ring-black/5">
            <h2 className="font-display text-xl font-semibold" style={{ color: C.pine }}>{h}</h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">{d}</p>
          </div>
        ))}
      </section>

      {/* ── ZRH airport taxi vs taksi durağı ── */}
      <section className="mx-auto max-w-7xl px-5 pt-14">
        <h2 className="font-display text-2xl font-semibold md:text-3xl" style={{ color: C.pine }}>{T.vsTitle}</h2>
        <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-md ring-1 ring-black/5">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                {T.vsCols.map((c, i) => (
                  <th key={i} className="px-3 py-3 text-left text-[11px] font-extrabold uppercase tracking-wider sm:px-5" style={{ color: i === 1 ? C.gold : C.pine }}>{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {T.vs.map(([k, a, b]) => (
                <tr key={k} className="border-b border-stone-100 last:border-0">
                  <td className="px-3 py-3 font-bold sm:px-5" style={{ color: C.pine }}>{k}</td>
                  <td className="px-3 py-3 text-stone-800 sm:px-5">✓ {a}</td>
                  <td className="px-3 py-3 text-stone-500 sm:px-5">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ── Kısa SSS ── */}
      <section className="mx-auto max-w-7xl px-5 pt-14">
        <h2 className="font-display text-2xl font-semibold md:text-3xl" style={{ color: C.pine }}>{T.faqTitle}</h2>
        <div className="mt-5 divide-y divide-stone-200 rounded-2xl bg-white shadow-md ring-1 ring-black/5">
          {faq.map(([q, a]) => (
            <details key={q} className="group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold" style={{ color: C.pine }}>
                {q}
                <span className="shrink-0 transition-transform group-open:rotate-45" style={{ color: C.gold }}>+</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
