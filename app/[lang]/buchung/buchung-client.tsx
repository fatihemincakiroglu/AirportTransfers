"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { C, routes, fleet, MAX_PAX, KM_RATE, transferPrice, routeKmPrice, cityCenterPrice, hourlyPrice, fixedPrice, fixedTripPrice, isNightTime, NIGHT_SURCHARGE_TRANSFER, NIGHT_SURCHARGE_HOURLY, airportName, chfText, isZrhAirportText } from "../../config";
import { priceConditions, luggageLabel, nextSteps } from "../../bookingInfo";
import { t } from "../../i18n";
import { tx } from "../../i18nX";
import { useLang } from "../../providers";
import {
  TopBar, SiteHeader, SiteFooter, FloatingButtons,
  localName, inputCls, labelCls, ExtrasCounter,
  waHref, PlaceField, SelectField, fieldWrap, fieldInput, todayISO, minTimeFor, isPastDateTime, isTooSoonDateTime, TrustLine,
} from "../../components";
import { mirrorPurchase, markSubmitted, type Receipt } from "../../lib/purchase-mirror";
import { dlBookingId, getAttribution, pushEvent, newId, safeLocation, AIRPORT_LOCATION, splitVat, routeId, captureIdentity } from "../../lib/analytics";
import { clientRouteKm } from "../../lib/distance-client";
import { resolveTrip } from "../../lib/trip";
import { coordHints } from "../../lib/placeCoords";
import { isValidEmail, phoneIssue } from "../../lib/validation";
import { DIAL_CODES, POPULAR_DIAL, dialOf, flagOf, countryNamer } from "../../lib/dialCodes";

const PAY_TYPES = ["online", "card", "cash", "twint"] as const; // D.payOptions sırasıyla (Stripe, kart, nakit, TWINT)
const ONLINE_PAY = 0; // Stripe Checkout seçeneğinin dizini
const STEP_NAMES = { 1: "route", 2: "vehicle", 3: "contact" } as const;

/** Harita için: ülke yazılmamışsa İsviçre varsayılır (dünya geneli adresler olduğu gibi kalır) */
const withCountry = (s: string) => (s.includes(",") ? s : `${s}, Switzerland`);

// Talep referans numarası (tıklama anında üretilir)
const makeRef = () => "#" + Math.random().toString(16).slice(2, 10).toUpperCase();

export default function Buchung() {
  const { lang, P } = useLang();
  const XH = tx[lang].hourly; // saatlik kiralama etiketleri (URL ön-doldurma için)
  const AIRPORT = airportName(lang, true); // varsayılan alış noktası: EN "Zurich Airport", DE "Flughafen Zürich"
  const ZRH = airportName(lang);
  const X = tx[lang];
  const XS = X.stops;  // ara durak etiketi
  const [stops, setStops] = useState<string[]>([]); // URL'den gelen ara duraklar
  const [doneRef, setDoneRef] = useState<string | null>(null); // talep gönderildi ekranı (referans no)
  const draftRef = useRef<string | null>(null); // son adımda oluşturulan taslak referansı
  // 3 saatlik boşluk kuralı: seçilen saatte araç dolu mu?
  const [slot, setSlot] = useState<{ busy: boolean; nextFree: string | null; reason: string | null }>({ busy: false, nextFree: null, reason: null });

  const [sending, setSending] = useState(false);
  // Gönderim anında alışa 60 dk'dan az kaldıysa / geçmişe düştüyse: online talep yerine WhatsApp
  // (engel, hangi tarih/saat için verildiğini tutar; tarih/saat değişince kendiliğinden kalkar)
  // Gönderim sunucuda başarısız oldu (hata kodu) → onay ekranı yerine hata + WhatsApp
  const [submitError, setSubmitError] = useState<{ code: string; ref: string } | null>(null);
  const [blockedAt, setBlockedAt] = useState<{ kind: "too_soon" | "past_datetime"; at: string } | null>(null);
  // Stripe'tan dönüş: ödeme başarılıysa onay ekranı, iptalse uyarı
  const [payResult] = useState(() => {
    if (typeof window === "undefined") return { paidRef: null as string | null, canceled: false };
    const q = new URLSearchParams(window.location.search);
    return { paidRef: q.get("paid"), canceled: q.get("canceled") === "1" };
  });

  /**
   * Talebi kaydeder ve Stripe ödeme sayfasına yönlendirir.
   * Ödeme yapılandırılmamışsa eski akışa (kayıt + bildirim) düşer.
   */
  const submitBooking = async () => {
    if (!ready || sending) return;
    // Form doldurulurken süre geçmiş olabilir: sunucuya gitmeden yakala
    if (isPastDateTime(date, time)) { setSubmitBlocked("past_datetime"); return; }
    if (isTooSoonDateTime(date, time)) { setSubmitBlocked("too_soon"); return; }
    setSubmitBlocked(null);
    setSending(true);
    const r = draftRef.current ?? makeRef();
    // Ölçüm kimliği (GA client id, _fbp/_fbc) — sunucu yalnızca onay varsa saklar
    const measurement = await captureIdentity();
    const payload = { ...bookingPayload(r, "site"), measurement };

    // Ölçüm: booking_submit YALNIZCA sunucu talebi kabul ettikten sonra basılır (kaybolan talepler
    // Ads'te dönüşüm sayılmasın). booking_id ile aynı talep iki kez sayılmaz — satış DEĞİL.
    const submitted = () => { markSubmitted(dlBookingId(r)); pushEvent("booking_submit", {
      booking: { booking_id: dlBookingId(r), booking_type: bookingType, ...(searchIdRef.current ? { search_id: searchIdRef.current } : {}), ...money(total), booking_channel: "web" },
    }, { idPrefix: "submit" }); };
    // Sunucu/ağ hatası: müşteriye hata + WhatsApp gösterilir, booking_error basılır
    const failed = (code: string) => {
      pushEvent("booking_error", {
        booking: { booking_id: dlBookingId(r), booking_type: bookingType, step: STEP_NAMES[3], booking_channel: "web" },
        error: { error_code: code, error_type: "submit" },
      }, { idPrefix: "error" });
      setSubmitError({ code, ref: r });
      setSending(false);
    };
    setSubmitError(null);

    // Yalnızca "Online bezahlen" seçildiyse Stripe; araç içi ödemelerde talep doğrudan iletilir.
    // Fiyat henüz hesaplanamadıysa online ödeme açılmaz (tutar belirsiz) — talep iletilir, fiyat kabulde bildirilir.
    if (pay === ONLINE_PAY && !priceUnknown) {
      try {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => null);
        if (data?.error === "too_soon" || data?.error === "past_datetime") {
          setSubmitBlocked(data.error);
          setSending(false);
          return;
        }
        if (res.ok && data?.ok && data.url) {
          // booking_submit burada BASILMAZ: online ödemede ödeme doğrulandıktan sonra onay sayfasında basılır (T12)
          window.location.assign(data.url); // Stripe ödeme sayfası
          return;
        }
      } catch {
        /* ödeme başlatılamadı — talep araç içi ödeme olarak iletilmeyi dener */
      }
      // Stripe açılamadı: kayıt "ödeme bekliyor" olarak iletilir, e-posta ödendi demez
      payload.payment = lang === "de" ? "Online (Zahlung ausstehend)" : "Online (payment pending)";
    }

    let res: Response;
    let data: { ok?: boolean; error?: string; receipt?: Receipt } | null;
    try {
      res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      data = await res.json().catch(() => null);
    } catch {
      failed("NETWORK"); // bağlantı koptu: talep sunucuya ulaşmadı
      return;
    }
    if (data?.error === "too_soon" || data?.error === "past_datetime") {
      setSubmitBlocked(data.error);
      setSending(false);
      return;
    }
    // Onay ekranı YALNIZCA sunucu kaydı doğruladığında
    if (!res.ok || data?.ok !== true) {
      failed(`API_${res.status}${data?.error ? `_${data.error}` : ""}`);
      return;
    }
    submitted();
    mirrorPurchase(data.receipt); // Satın Alma: sunucu makbuzuyla, rezervasyon başına bir kez
    setSending(false);
    setDoneRef(r);
  };

  // Talebi panele kaydeder (WhatsApp/e-posta akışını etkilemez; sessizce çalışır)
  // v: araç seçimi setState ile aynı render'da henüz "chosen"a yansımadığından açıkça geçilir (taslak kaydı)
  const bookingPayload = (ref: string, channel: "site" | "taslak", v: (typeof fleet)[number] | null = chosen) => {
    const pickup = showCustom ? custom!.from : reversed ? n : ZRH;
    const dropoff = showCustom ? custom!.to : reversed ? ZRH : n;
    return {
        ref, channel, lang,
        pickup,
        dropoff,
        stops: stops.join(" | "),
        date, time,
        // Sunucu tarafı fiyat doğrulaması için (sabit rota / saatlik: fiyat yeniden hesaplanır)
        // places: müşterinin listeden seçtiği noktaların koordinatları (sunucu doğrulayarak kullanır)
        pricing: {
          routeKey: route?.slug ?? null, vehicleId: v?.id ?? null, hours: hourly ? hourlyHours : null, km: quote?.km ?? null,
          places: showCustom ? coordHints([pickup, dropoff, ...stops]) : {},
        },
        pax: Number(f.pax) || null,
        luggage: Number(f.pax) || null, // bagaj sorulmuyor; yolcu sayısı kadar varsayılır
        vehicle: v ? `${localName(v.name, lang)} · ${v.car}` : null,
        price: (v ? priceFor(v) : 0) || null,
        // Kayda giden değer görünen addan bağımsız: kartta "Stripe" yazar ama kayıt eskisi gibi
        // "Online bezahlen"/"Pay online" gider (mail.ts, metninde "stripe" geçen ödemeyi ÖDENMİŞ sayar).
        payment: PAY_TYPES[pay] === "online" ? (lang === "de" ? "Online bezahlen" : "Pay online") : (D.payOptions[pay]?.[0] ?? null),
        firstName: f.name, lastName: f.surname, email: f.email, phone: !f.phone.trim() ? "" : /^\s*(\+|00)/.test(f.phone) ? f.phone.trim() : `${dial} ${f.phone.trim()}`,
        flight: f.flight, nameboard: f.nameboard,
        extras: [
          extras.baby ? `${D.baby[0]}: ${extras.baby}` : "",
          extras.child ? `${D.child[0]}: ${extras.child}` : "",
          extras.ski ? `${D.ski[0]}: ${extras.ski}` : "",
        ].filter(Boolean).join(", "),
    // Tam adres / otel adı ayrı alandan gelir; panel, e-posta ve takvimde görünsün diye notun başına eklenir
    notes: [f.address.trim() ? `${ADDR.prefix}: ${f.address.trim()}` : "", f.notes.trim()].filter(Boolean).join("\n"),
    // Reklam kaynağı (ilk giriş: gclid/gbraid/wbraid, kampanya, açılış sayfası) — offline dönüşüm için sunucuda saklanır
    attribution: typeof window !== "undefined" ? getAttribution() : {},
    };
  };

  const saveBooking = (ref: string, channel: "site" | "taslak", v: (typeof fleet)[number] | null = chosen) => {
    try {
      const body = JSON.stringify(bookingPayload(ref, channel, v));
      // sendBeacon: yeni sekme açılırken isteğin kesilmemesi için
      if (navigator.sendBeacon) {
        navigator.sendBeacon("/api/bookings", new Blob([body], { type: "application/json" }));
      } else {
        fetch("/api/bookings", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true });
      }
    } catch {
      /* kayıt başarısız olsa da rezervasyon akışı devam eder */
    }
  };
  const L = t[lang];
  const B = L.booking;
  const D = L.detail;

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [routeIdx, setRouteIdx] = useState<number | null>(null);
  // Adım 1 formu — ana sayfadaki kartla aynı alanlar (serbest uçlar + duraklar)
  const [trip, setTrip] = useState({ from: AIRPORT, to: "" });
  const [hourly, setHourly] = useState(false); // saatlik kiralama (URL'den)
  const [hourlyHours, setHourlyHours] = useState<number | null>(null);
  // Telefon ülke kodu: seçim ÜLKEYE göre tutulur (+1, +7, +44 gibi kodları birden çok ülke paylaşır);
  // kayda "+41 79 …" olarak gider.
  const [phoneCc, setPhoneCc] = useState("CH");
  const dial = dialOf(phoneCc);
  const dialOptions = useMemo(() => {
    const nameOf = countryNamer(lang);
    const opt = (cc: string) => ({ cc, label: `${flagOf(cc)} ${nameOf(cc)} (${dialOf(cc)})` });
    const all = DIAL_CODES.map(([cc]) => opt(cc)).sort((a, b) => a.label.slice(5).localeCompare(b.label.slice(5), lang));
    return { popular: POPULAR_DIAL.map(opt), all };
  }, [lang]);
  // Ölçüm: kabul edilen arama kimliği; adım 2'ye ilk geçişte booking_search + results basılır
  const searchIdRef = useRef<string | null>(null);
  const pendingSearchRef = useRef(false);
  const setTripField = (k: "from" | "to", v: string) => setTrip((s) => ({ ...s, [k]: v }));
  const swapTrip = () => setTrip((s) => ({ from: s.to, to: s.from }));
  const setStop = (i: number, v: string) => setStops((a) => a.map((x, j) => (j === i ? v : x)));
  const removeStop = (i: number) => setStops((a) => a.filter((_, j) => j !== i));
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const setSubmitBlocked = (kind: "too_soon" | "past_datetime" | null) => setBlockedAt(kind ? { kind, at: `${date} ${time}` } : null);
  const submitBlocked = blockedAt && blockedAt.at === `${date} ${time}` ? blockedAt.kind : null;
  const [car, setCar] = useState<number | null>(null);
  const [pay, setPay] = useState(0);
  const [extras, setExtras] = useState({ baby: 0, child: 0, ski: 0 });
  const [f, setF] = useState({
    name: "", surname: "", email: "", phone: "",
    flight: "", nameboard: "", pax: "2", luggage: "2", notes: "", address: "",
  });
  // Tam adres / otel adı alanı (adres aramasında bulunamayan detaylar için)
  const ADDR = lang === "de"
    ? { label: "Genaue Adresse oder Hotelname", ph: "z. B. Hotel Schweizerhof, Bahnhofplatz 7 – Eingang Seite Bahnhof", hint: "Optional – hilft dem Fahrer, Sie direkt vor der Tür abzuholen.", prefix: "Genaue Adresse" }
    : { label: "Exact address or hotel name", ph: "e.g. Hotel Schweizerhof, Bahnhofplatz 7 – station-side entrance", hint: "Optional – helps the driver pick you up right at the door.", prefix: "Exact address" };
  const [accepted, setAccepted] = useState(false);
  const set = (k: string, v: string) => setF((s) => ({ ...s, [k]: v }));
  const [reversed, setReversed] = useState(false);
  // İki ucu da havalimanı olmayan özel güzergâh (Uster → Basel gibi)
  const [custom, setCustom] = useState<{ from: string; to: string } | null>(null);

  const bump = (k: "baby" | "child" | "ski", d: number) =>
    setExtras((s) => ({ ...s, [k]: Math.max(0, Math.min(4, s[k] + d)) }));

  // ── Ana sayfa arama formundan gelen verilerle ön-doldurma ──
  // /buchung?from=Basel&to=Flughafen…&date=…&time=…&pax=2&kids=0
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    if (![...sp.keys()].length) return;
    const g = (k: string) => (sp.get(k) ?? "").trim();
    const from = g("from"), to = g("to"), d = g("date"), tm = g("time");

    // ── Saatlik kiralama modu (ana sayfa formundan) ──
    if (g("mode") === "hourly") {
      const h = g("hours") || "2";
      const paxH = parseInt(g("pax") || "0", 10) || 0;
      /* eslint-disable react-hooks/set-state-in-effect */
      if (d) setDate(d);
      if (tm) setTime(tm);
      if (paxH) setF((s) => ({ ...s, pax: String(Math.min(7, paxH)) }));
      setCustom({ from: ZRH, to: `${XH.bookingLabel} · ${h}h` });
      setHourly(true);
      setHourlyHours(parseInt(h, 10) || null);
      const hourlyTimeOk = Boolean(d && tm) && !isPastDateTime(d, tm) && !isTooSoonDateTime(d, tm);
      if (hourlyTimeOk) pendingSearchRef.current = true;
      setF((s) => ({ ...s, notes: XH.bookingNote(h) }));
      if (hourlyTimeOk) setStep(2);
      return;
    }
    const paxN = parseInt(g("pax") || "0", 10) || 0;
    const kidsN = parseInt(g("kids") || "0", 10) || 0;

    const stopsParam = g("stops");

    // ── Önce tüm hedef durum hesaplanır, sonra TEK blokta uygulanır ──
    const { idx, rev, custom: customPlan } = resolveTrip(from, to);
    let notes = customPlan ? `${from || "?"} → ${to || "?"}` : "";
    // Rota ya da iki uçlu özel güzergâh + zaman belliyse doğrudan araç seçimine geç
    // Geçmiş / alışa 60 dk'dan az: 1. adımda kalır, uyarı ve WhatsApp orada görünür
    const timeOk = Boolean(d && tm) && !isPastDateTime(d, tm) && !isTooSoonDateTime(d, tm);
    const step2 = timeOk && (idx >= 0 || Boolean(customPlan && from && to));

    // URL → state senkronu mount'ta bir kez çalışır; React tüm bu çağrıları
    // tek render'da toplar (otomatik batching). Bu, dokümante edilmiş
    // "harici sistemle senkron" istisnasıdır.
    const stopList = stopsParam ? stopsParam.split(" | ").map((x) => x.trim()).filter(Boolean) : [];
    if (stopList.length) {
      const line = `${XS.label} ${stopList.join(", ")}`;
      notes = notes ? `${notes}\n${line}` : line;
      setStops(stopList);
    }

    if (d) setDate(d);
    if (tm) setTime(tm);
    if (paxN) setF((s) => ({ ...s, pax: String(Math.min(7, paxN + kidsN)) }));
    if (kidsN) setExtras((s) => ({ ...s, child: Math.min(4, kidsN) }));
    if (customPlan) setCustom(customPlan);
    if (notes) setF((s) => ({ ...s, notes }));
    if (idx >= 0) setRouteIdx(idx);
    if (rev) setReversed(true);
    if (from || to) setTrip({ from: from || AIRPORT, to });
    if (step2) { pendingSearchRef.current = true; setStep(2); }
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [XH, XS]);

  // Seçilen tarih/saat için müsaitlik sorgusu (harici sistemle senkron)
  useEffect(() => {
    let alive = true;
    /* eslint-disable react-hooks/set-state-in-effect */
    if (!date || !time) {
      setSlot({ busy: false, nextFree: null, reason: null });
      return;
    }
    (async () => {
      try {
        const res = await fetch(`/api/availability?date=${encodeURIComponent(date)}&time=${encodeURIComponent(time)}`);
        const d = await res.json();
        if (alive) setSlot({ busy: !!d.busy, nextFree: d.nextFree ?? null, reason: d.reason ?? null });
        if (alive && d.busy) {
          pushEvent("booking_error", {
            booking: { booking_type: hourly ? "hourly" : "transfer", step: STEP_NAMES[step], booking_channel: "web" },
            error: { error_code: "SLOT_UNAVAILABLE", error_type: "availability" },
          }, { idPrefix: "error" });
        }
      } catch {
        if (alive) setSlot({ busy: false, nextFree: null, reason: null });
      }
    })();
    /* eslint-enable react-hooks/set-state-in-effect */
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hourly/step yalnızca hata olayının etiketi; yeniden sorgu gerektirmez
  }, [date, time]);

  const route = routeIdx !== null ? routes[routeIdx] : null;
  const n = route ? localName(route.to, lang) : "";
  const origin = L.routesSec.origin;
  // Seçilen yöne göre A/B uçları (fiyat iki yönde de aynı)

  // Harita için varış zinciri: duraklar + varış ("to:" sözdizimi waypoint verir)
  const chain = (stopsArr: string[], dest: string) =>
    [...stopsArr.map((x) => withCountry(x)), dest].join(" to:");
  const showCustom = !route && custom !== null;
  // Özel güzergâh: mesafe TARAYICIDA hesaplanır (Photon + OSRM, yedek kuş uçuşu) → tarife üç araç için.
  // Sunucu ödeme tutarını aynı zincirle doğrular; erişemezse bu km'yi kabul eder.
  const [quote, setQuote] = useState<{ km: number; prices: Record<string, number> } | null>(null);
  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- harici mesafe servisleriyle senkron; koşul değişince eski teklif temizlenir */
    if (!showCustom || hourly || !custom?.from || !custom?.to) { setQuote(null); return; }
    /* eslint-enable react-hooks/set-state-in-effect */
    let alive = true;
    const ctrl = new AbortController();
    const t = setTimeout(async () => {
      const km = await clientRouteKm(reversed ? custom.to : custom.from, reversed ? custom.from : custom.to, stops, ctrl.signal);
      if (!alive) return;
      if (km === null) { setQuote(null); return; }
      setQuote({ km, prices: Object.fromEntries(fleet.map((v) => [v.id, transferPrice(km, v.id, time)])) });
    }, 150);
    return () => { alive = false; ctrl.abort(); clearTimeout(t); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- yalnızca uç noktalar, duraklar ve saat değişince
  }, [showCustom, hourly, custom?.from, custom?.to, reversed, time, stops.join("|")]);
  const cFrom = showCustom ? (reversed ? custom!.to : custom!.from) : "";
  const cTo = showCustom ? (reversed ? custom!.from : custom!.to) : "";
  const pickupLabel = showCustom ? (cFrom || "—") : reversed ? n : origin;
  const dropoffLabel = showCustom ? (cTo || "—") : reversed ? (origin as string) : n;
  const airportPickup = !hourly && isZrhAirportText(String(pickupLabel ?? ""));
  const dur = route
    ? lang === "de"
      ? route.min < 60 ? `${route.min} Min.` : `${Math.floor(route.min / 60)} Std.${route.min % 60 ? ` ${route.min % 60} Min.` : ""}`
      : route.min < 60 ? `${route.min} mins` : `${Math.floor(route.min / 60)} h${route.min % 60 ? ` ${route.min % 60} mins` : ""}`
    : "";

  const sorted = [...fleet].sort((a, b) => KM_RATE[a.id] - KM_RATE[b.id]);
  const chosen = car !== null ? sorted[car] : null;
  const hasTrip = route !== null || (showCustom && !!custom!.from && !!custom!.to);
  const night = isNightTime(time);
  /**
   * Araç fiyatı (KDV dahil, yolculuk saatine göre gece zammıyla):
   *  sabit rota → km tarifesi · saatlik → saatlik tarife · özel güzergâh → tahmini taban × araç oranı
   */
  // Tek fiyat tablosu: hedef sabit fiyatlıysa (ör. Interlaken, Lenzerheide) adres ve saatten bağımsız tutar
  const routeName = route ? (typeof route.to === "string" ? route.to : `${route.to.de} ${route.to.en}`) : "";
  const fixedFor = (v: (typeof fleet)[number]): number | null =>
    route ? fixedPrice(routeName, v.id, date) : showCustom ? fixedTripPrice(cFrom, cTo, v.id, date) : null;
  const fixedCustom = showCustom && fixedFor(chosen ?? sorted[0]) !== null;
  const priceFor = (v: (typeof fleet)[number]): number => {
    if (!hasTrip) return 0;
    if (hourly) return hourlyPrice(hourlyHours ?? 1, v.id, time);
    const fx = fixedFor(v);
    if (fx !== null) return fx;
    if (route) return routeKmPrice(route, v.id, time);
    if (quote?.prices[v.id] !== undefined) return quote.prices[v.id]; // gerçek yol mesafesi tarifesi
    return 0; // mesafe (henüz) yok → fiyat gösterilmez, kabulde tarifeye göre hesaplanır
  };
  const priceUnknown = hasTrip && !hourly && !route && quote === null && !fixedCustom;
  const basePrice = chosen ? priceFor(chosen) : hasTrip ? priceFor(sorted[0]) : 0; // ölçüm: tahmini değer için
  const total = hasTrip && chosen ? priceFor(chosen) : 0;

  // ── Ölçüm yardımcıları (kişisel veri yok; özel adres yalnızca type:"address") ──
  const bookingType = hourly ? "hourly" : "transfer";
  const priceFinal = route !== null || hourly || quote !== null || fixedCustom; // sabit rota, tek fiyat, saatlik ve mesafesi bulunan özel güzergâh = kesin
  const tripLocations = () => {
    if (hourly) return { pickup: AIRPORT_LOCATION };
    if (route) return reversed
      ? { pickup: safeLocation(n), destination: AIRPORT_LOCATION }
      : { pickup: AIRPORT_LOCATION, destination: safeLocation(n) };
    return { pickup: safeLocation(cFrom), destination: safeLocation(cTo) };
  };
  const money = (gross: number) => {
    if (!priceFinal) return { price_status: "estimated" as const, estimated_value: Math.round(gross * 100) / 100, currency: "CHF" };
    const m = splitVat(gross);
    return { price_status: "final" as const, currency: "CHF", gross_value: m.gross, net_value: m.net, tax_value: m.tax, shipping_value: 0 };
  };
  const vehicleItem = (v: (typeof sorted)[number], index: number, gross: number) => ({
    item_id: `${bookingType}_${v.id}`,
    item_name: hourly ? "Hourly Chauffeur" : "Private Transfer",
    item_category: bookingType,
    item_category2: v.id.replace(/_[a-z]$/, ""),
    item_variant: v.id,
    item_list_id: "booking_vehicle_results",
    item_list_name: "Available Vehicles",
    index,
    quantity: 1,
    ...(priceFinal ? { price: splitVat(gross).net, gross_unit_value: splitVat(gross).gross, tax_unit_value: splitVat(gross).tax } : {}),
  });
  const vehicleObj = (v: (typeof sorted)[number], gross: number) => ({
    vehicle_id: v.id, vehicle_name: v.car, vehicle_class: v.id.replace(/_[a-z]$/, ""),
    passenger_capacity: v.pax, luggage_capacity: v.bags,
    ...(priceFinal ? { price: Math.round(gross * 100) / 100, currency: "CHF" } : {}),
  });
  const routeObj = route ? { route: { route_id: routeId(route.slug), origin_id: "zrh_airport", destination_id: safeLocation(n).location_id } } : {};

  const pastTime = isPastDateTime(date, time); // geçmiş tarih/saat: ileri gidilemez
  const tooSoon = isTooSoonDateTime(date, time); // alışa 60 dk'dan az: online rezervasyon yok, WhatsApp
  const step1Ready = (hourly || (trip.from.trim() && trip.to.trim())) && date && time && !pastTime && !tooSoon;
  const tooSoonNotice = () => (
    <div className="mt-3 rounded-2xl border p-4" style={{ borderColor: "#FDE68A", background: "#FFFBEB" }}>
      <p className="text-sm font-bold" style={{ color: "#92400E" }}>
        ⚠ {lang === "de" ? "Kurzfristige Fahrt – bitte per WhatsApp anfragen" : "Short-notice ride – please request via WhatsApp"}
      </p>
      <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "#92400E" }}>
        {lang === "de"
          ? "Online-Buchungen sind bis spätestens 1 Stunde vor Abholung möglich. Für kurzfristigere Fahrten schreiben Sie uns direkt – wir prüfen sofort, ob ein Fahrzeug frei ist."
          : "Online bookings are possible up to 1 hour before pickup. For shorter notice, message us directly – we'll check right away whether a vehicle is available."}
      </p>
      <a
        href={waHref(`${lang === "de" ? "Kurzfristige Anfrage" : "Short-notice request"} — ${date} ${time} · ${showCustom ? `${custom!.from} → ${custom!.to}` : reversed ? `${n} → ${ZRH}` : `${ZRH} → ${n}`}`)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white"
        style={{ background: "#25D366" }}
      >
        💬 {lang === "de" ? "Per WhatsApp anfragen" : "Request via WhatsApp"}
      </a>
    </div>
  );

  // Gönderim hatasında WhatsApp mesajı: tüm rezervasyon bilgileri önceden doldurulur
  const failedWaText = (ref: string) => {
    const p = bookingPayload(ref, "site");
    const de = lang === "de";
    return [
      de ? "Buchungsanfrage (Website-Fehler)" : "Booking request (website error)",
      p.ref ? `${de ? "Referenz" : "Reference"}: ${p.ref}` : "",
      `${p.pickup} → ${p.dropoff}`,
      p.stops ? `${de ? "Zwischenstopps" : "Stops"}: ${p.stops}` : "",
      `${de ? "Datum" : "Date"}: ${p.date} ${p.time}`,
      p.vehicle ? `${de ? "Fahrzeug" : "Vehicle"}: ${p.vehicle}` : "",
      p.price ? `${de ? "Preis" : "Price"}: CHF ${Number(p.price).toFixed(2)}` : "",
      p.pax ? `${de ? "Personen" : "Passengers"}: ${p.pax}` : "",
      p.flight ? `${de ? "Flug" : "Flight"}: ${p.flight}` : "",
      p.extras ? `${de ? "Extras" : "Extras"}: ${p.extras}` : "",
      `${de ? "Name" : "Name"}: ${p.firstName} ${p.lastName}`,
      `${de ? "Telefon" : "Phone"}: ${p.phone}`,
      `E-Mail: ${p.email}`,
      p.payment ? `${de ? "Zahlung" : "Payment"}: ${p.payment}` : "",
      p.notes ? `${de ? "Notiz" : "Note"}: ${p.notes}` : "",
    ].filter(Boolean).join("\n");
  };

  // Adım 2'ye yeni bir aramayla gelindiğinde: booking_search → booking_results_view (araç listesi)
  useEffect(() => {
    if (step !== 2 || !pendingSearchRef.current || !hasTrip) return;
    pendingSearchRef.current = false;
    const searchId = newId("srch");
    searchIdRef.current = searchId;
    const loc = tripLocations();
    pushEvent("booking_search", {
      booking: {
        booking_type: bookingType, search_id: searchId, ...loc,
        pickup_date: date, pickup_time: time,
        passengers: Number(f.pax) || 1, children: extras.child, stops_count: stops.length,
        ...(hourly && hourlyHours ? { duration_hours: hourlyHours } : {}),
        return_trip: false,
        ...(priceFinal ? {} : { price_status: "estimated", estimated_value: basePrice, currency: "CHF" }),
        booking_channel: "web",
      },
      ...routeObj,
    }, { id: `search_${searchId}` });
    const prices = sorted.map((v) => priceFor(v));
    pushEvent("booking_results_view", {
      booking: { booking_type: bookingType, search_id: searchId, booking_channel: "web" },
      results: {
        available_vehicle_count: sorted.length, currency: "CHF", results_version: 1,
        ...(route ? { distance_km: route.km, duration_minutes: route.min } : {}),
        ...(priceFinal ? { lowest_price: Math.min(...prices), highest_price: Math.max(...prices) } : {}),
      },
      ecommerce: {
        currency: "CHF", item_list_id: "booking_vehicle_results", item_list_name: "Available Vehicles",
        items: sorted.map((v, i) => vehicleItem(v, i, priceFor(v))),
      },
    }, { id: `results_${searchId}_1` });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- yalnızca adım 2'ye geçiş anında, o anki durumla
  }, [step, hasTrip]);

  // Araç seçimi → vehicle_select + booking_begin, sonra adım 3
  const selectVehicle = (i: number) => {
    const v = sorted[i];
    const gross = priceFor(v);
    const searchId = searchIdRef.current;
    const base = { booking_type: bookingType, ...(searchId ? { search_id: searchId } : {}), ...money(gross), booking_channel: "web" };
    pushEvent("vehicle_select", {
      booking: base, vehicle: vehicleObj(v, gross), ...routeObj,
      ecommerce: { currency: "CHF", ...(priceFinal ? { value: splitVat(gross).net, tax: splitVat(gross).tax } : {}),
        item_list_id: "booking_vehicle_results", item_list_name: "Available Vehicles", items: [vehicleItem(v, i, gross)] },
    }, { idPrefix: "vehicle_sel" });
    pushEvent("booking_begin", {
      booking: base, ...routeObj,
      ecommerce: { currency: "CHF", ...(priceFinal ? { value: splitVat(gross).net, tax: splitVat(gross).tax } : {}), items: [vehicleItem(v, i, gross)] },
    }, { idPrefix: "begin" });
    setCar(i);
    go(3, v); // seçilen araç taslağa hemen yazılsın
  };

  // Ödeme yöntemi seçimi → booking_payment_info (UI seçimi; doğrulanmış ödeme değil)
  const selectPay = (i: number) => {
    setPay(i);
    if (!chosen) return;
    pushEvent("booking_payment_info", {
      booking: { booking_type: bookingType, ...(searchIdRef.current ? { search_id: searchIdRef.current } : {}), ...money(total), booking_channel: "web" },
      payment: { selected_payment_type: PAY_TYPES[i] ?? "other" },
      ecommerce: { currency: "CHF", ...(priceFinal ? { value: splitVat(total).net, tax: splitVat(total).tax } : {}), items: [vehicleItem(chosen, car ?? 0, total)] },
    }, { idPrefix: "payment_info" });
  };

  // Adım 1 → 2: serbest uçları rotayla eşleştir, özel güzergâh/durak notlarını kur
  const applyTrip = () => {
    if (!step1Ready) return;
    if (!hourly) {
      const from = trip.from.trim();
      const to = trip.to.trim();
      const r = resolveTrip(from, to);
      setRouteIdx(r.idx >= 0 ? r.idx : null);
      setReversed(r.rev);
      setCustom(r.custom);
      setCar(null);
      const cleanStops = stops.map((x) => x.trim()).filter(Boolean);
      setStops(cleanStops);
      const lines = [
        r.custom ? `${from} → ${to}` : "",
        cleanStops.length ? `${XS.label} ${cleanStops.join(", ")}` : "",
      ].filter(Boolean);
      setF((s) => ({ ...s, notes: lines.join("\n") }));
    }
    pendingSearchRef.current = true;
    go(2);
  };
  // İletişim doğrulaması: ad, soyad, geçerli e-posta (@ ve alan adı); telefon yalnızca boş olmamalı (biçim/uzunluk sınırı yok)
  const emailOk = isValidEmail(f.email);
  const phoneProblem = phoneIssue(f.phone);
  const touched = { email: f.email.trim().length > 0, phone: f.phone.trim().length > 0 };
  const ready = accepted && f.name.trim() && f.surname.trim() && emailOk && !phoneProblem && !slot.busy; // uçuş numarası isteğe bağlı
  const VAL = lang === "de"
    ? { email: "Bitte eine gültige E-Mail-Adresse eingeben (z. B. name@domain.ch)." }
    : { email: "Please enter a valid email address (e.g. name@domain.com)." };


  const go = (s: 1 | 2 | 3, v: (typeof fleet)[number] | null = chosen) => {
    // Son adıma geçerken talebi şimdiden kaydet: müşteri tarayıcıyı
    // kapatsa bile kayıt panelde kalır (ödemeye geçince güncellenir).
    if (s === 3 && !draftRef.current) {
      const r = makeRef();
      draftRef.current = r;
      saveBooking(r, "taslak", v);
    }
    setStep(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen" style={{ background: C.ivory, color: C.ink }}>
      <TopBar />
      <SiteHeader />

      {/* Başlık + adım göstergesi — fildişi zeminde kesintisiz */}
      <section style={{ background: C.ivory }}>
        <div className="mx-auto max-w-7xl px-5 pb-6 pt-4 md:pb-8 md:pt-8">
          <nav className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-stone-400">
            <a href={P("/")} className="transition-colors hover:text-[#0C2E25]">{L.nav.home}</a>
            <span className="text-stone-300">/</span>
            <span style={{ color: C.pine }}>{B.title}</span>
          </nav>
          {/* Görünür başlık + örnek sabit fiyatlar + güven satırı (T8): "Fixed Prices" reklam bağlantısı buraya geliyor */}
          {step === 1 && (
            <>
              <h1 className="font-display mt-3 text-2xl font-semibold leading-tight md:text-4xl" style={{ color: C.pine }}>
                {lang === "de" ? "Flughafentaxi Zürich buchen – zum Festpreis" : "Book your Zurich Airport Taxi – Fixed Price"}
              </h1>
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 text-xs [scrollbar-width:none]">
                <span className="shrink-0 self-center font-bold uppercase tracking-wider text-stone-500">{lang === "de" ? "Beispiele:" : "Examples:"}</span>
                {[
                  { label: lang === "de" ? "Zürich Stadt" : "Zurich City", price: cityCenterPrice("business_class_e") },
                  ...routes.filter((r) => ["zurich-airport-to-zug", "zurich-airport-to-luzern", "zurich-airport-to-zermatt"].includes(r.slug))
                    .map((r) => ({ label: localName(r.to, lang), price: r.price })),
                ].map((x) => (
                  <span key={x.label} className="shrink-0 rounded-full bg-white px-3 py-1.5 font-semibold text-stone-700 ring-1 ring-black/10">
                    {x.label} <b style={{ color: C.pine }}>CHF {chfText(x.price)}</b>
                  </span>
                ))}
              </div>
              <TrustLine className="mt-2" />
            </>
          )}
          {step !== 1 && <h1 className="sr-only">{lang === "de" ? "Flughafentaxi Zürich buchen – zum Festpreis" : "Book your Zurich Airport Taxi – Fixed Price"}</h1>}

          {/* Stepper */}
          <ol className="mt-4 flex flex-wrap gap-2">
            {B.steps.map((s, i) => {
              const num = (i + 1) as 1 | 2 | 3;
              const active = step === num;
              const done = step > num;
              return (
                <li key={i}>
                  <button
                    onClick={() => { if (done) go(num); }}
                    className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors"
                    style={
                      active
                        ? { background: C.gold, color: C.pine }
                        : done
                          ? { background: "#0C2E2514", color: C.pine, cursor: "pointer" }
                          : { background: "#0C2E250A", color: "#a8a29e" }
                    }
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px]"
                      style={active ? { borderColor: C.pine } : { borderColor: "currentColor" }}>
                      {done ? "✓" : num}
                    </span>
                    {s}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div aria-hidden className="mx-auto h-px max-w-7xl px-5">
          <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${C.gold} 0%, ${C.gold}66 30%, transparent 75%)` }} />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-10 lg:grid-cols-[1.7fr_1fr] md:py-14">
        <div>
          {/* ── ADIM 1: Rota + tarih & saat ────────────────── */}
          {step === 1 && (
            <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 md:p-6">
              <h2 className="font-display mb-4 text-2xl font-semibold" style={{ color: C.pine }}>{B.steps[0]}</h2>
              {hourly ? (
                <div className="flex items-start justify-between gap-3 rounded-xl px-4 py-3.5 text-sm" style={{ background: "#FBF7EE" }}>
                  <span className="min-w-0">
                    <b className="block break-words" style={{ color: C.pine }}>{custom!.from} → {custom!.to}</b>
                    <span className="block text-[11px] text-stone-500">{XH.note}</span>
                  </span>
                  <span className="shrink-0 text-base" style={{ color: C.gold }}>✓</span>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Nereden / Nereye + değiştir düğmesi */}
                  <div className="relative grid gap-4 md:grid-cols-[1fr_auto_1fr]">
                    <PlaceField label={L.form.from} icon="🚗" value={trip.from} placeholder={L.form.fromPh} onChange={(v) => setTripField("from", v)} />
                    <button
                      type="button"
                      onClick={swapTrip}
                      aria-label="swap"
                      className="hidden h-9 w-9 items-center justify-center self-center rounded-full border bg-white text-sm shadow-md transition-all hover:rotate-180 hover:shadow-lg md:mt-5 md:flex"
                      style={{ borderColor: C.gold, color: C.pine }}
                    >⇆</button>
                    <PlaceField label={L.form.to} icon="📍" value={trip.to} placeholder={L.form.toPh} onChange={(v) => setTripField("to", v)} />
                  </div>

                  {/* Ara duraklar */}
                  {stops.map((sv, i) => (
                    <div key={i} className="flex items-end gap-2">
                      <div className="min-w-0 flex-1">
                        <PlaceField label={`${i + 1}. ${XS.ph}`} icon="🚏" value={sv} placeholder={XS.ph} onChange={(v) => setStop(i, v)} />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeStop(i)}
                        aria-label={XS.remove}
                        className="mb-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
                      >✕</button>
                    </div>
                  ))}
                  {stops.length < 3 && (
                    <button
                      type="button"
                      onClick={() => setStops((a) => [...a, ""])}
                      className="flex items-center gap-2 text-sm font-bold transition-colors hover:opacity-80"
                      style={{ color: C.pine }}
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full text-[11px]" style={{ background: `${C.gold}22`, color: C.gold }}>+</span>
                      {XS.add}
                    </button>
                  )}
                </div>
              )}

              {/* Tarih / Saat */}
              <div className="mt-4 grid grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-3 sm:gap-4">
                <div>
                  <label className="block">
                  <span className={labelCls}>📅 {L.form.date}</span>
                  <span className={fieldWrap}>
                    <input type="date" min={todayISO()} className={fieldInput} value={date} onChange={(e) => setDate(e.target.value)} />
                  </span>
                  </label>
                </div>
                <div>
                  <label className="block">
                  <span className={labelCls}>🕐 {L.form.time}</span>
                  <span className={fieldWrap}>
                    <input type="time" min={minTimeFor(date)} className={fieldInput} value={time} onChange={(e) => setTime(e.target.value)} />
                  </span>
                  </label>
                </div>
              </div>
              {pastTime && (
                <p className="mt-2 text-xs font-semibold" style={{ color: "#B91C1C" }}>
                  {lang === "de" ? "Dieser Zeitpunkt liegt in der Vergangenheit – bitte Datum oder Uhrzeit anpassen." : "This time is in the past – please adjust the date or time."}
                </p>
              )}
              {tooSoon && tooSoonNotice()}

              {/* Yolcu / Çocuk */}
              {!hourly && (
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <SelectField
                    label={L.form.pax}
                    icon="👥"
                    value={f.pax}
                    options={Array.from({ length: MAX_PAX }, (_, i) => i + 1)}
                    onChange={(v) => set("pax", v)}
                  />
                  <SelectField
                    label={L.form.kids}
                    icon="🧒"
                    value={String(extras.child)}
                    options={[0, 1, 2, 3, 4]}
                    onChange={(v) => setExtras((s) => ({ ...s, child: Number(v) }))}
                  />
                </div>
              )}
              <button
                onClick={applyTrip}
                disabled={!step1Ready}
                className={`mt-6 w-full rounded-full px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white transition-all ${step1Ready ? "hover:-translate-y-0.5" : "cursor-not-allowed opacity-40"}`}
                style={{ background: step1Ready ? C.pine : "#9ca3af" }}
              >
                {B.next} →
              </button>
            </div>
          )}

          {/* ── ADIM 2: Araç seçimi ─────────────────────────── */}
          {step === 2 && hasTrip && (
            <>
              <h2 className="font-display mb-4 text-2xl font-semibold" style={{ color: C.pine }}>{D.selectCar}</h2>
              {/* DEV-03: koşullar fiyatların hemen üstünde */}
              <ul className="mb-4 grid gap-x-5 gap-y-1 rounded-2xl border px-4 py-3 text-xs sm:grid-cols-2" style={{ borderColor: `${C.gold}55`, background: "#FBF7EE", color: C.pine }}>
                {priceConditions(lang, hourly).map((c) => <li key={c}>✓ {c}</li>)}
              </ul>
              <div className="space-y-4">
                {sorted.map((v, i) => (
                  // Kartın tamamı seçim yapar (Clarity: karta dokunulup bir şey olmuyordu — T18)
                  <div key={i} role="button" tabIndex={0} onClick={() => selectVehicle(i)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectVehicle(i); } }}
                    className="grid cursor-pointer gap-4 rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 transition-shadow hover:shadow-lg hover:ring-[#C9A24B]/60 sm:grid-cols-[200px_1fr_auto] sm:items-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.img} alt={v.car} className="mx-auto h-24 object-contain" />
                    <div>
                      <h3 className="font-display text-lg font-semibold" style={{ color: C.pine }}>{localName(v.name, lang)}</h3>
                      <p className="text-sm text-stone-500">{v.car}</p>
                      <p className="mt-1 text-sm">👥 {lang === "de" ? `bis ${v.pax} Personen` : `up to ${v.pax} passengers`} · 🧳 {luggageLabel(lang, v.bags)}</p>
                      <ul className="mt-2 grid gap-x-4 gap-y-0.5 text-xs text-stone-500 sm:grid-cols-2">
                        {D.feats.map((ft, j) => <li key={j}>✓ {ft}</li>)}
                      </ul>
                    </div>
                    <div className="text-center sm:text-right">
                      <p className="font-mono text-2xl font-extrabold" style={{ color: C.pine }}>
                        {priceUnknown || priceFor(v) <= 0 ? <span className="text-sm font-bold text-stone-500">{lang === "de" ? "Preis bei Bestätigung" : "Price on confirmation"}</span> : `CHF ${priceFor(v).toFixed(2)}`}
                      </p>
                      <p className="mb-3 text-[11px] text-stone-500">{D.priceNote}</p>
                      <button
                        type="button"
                        onClick={(e) => { e.stopPropagation(); selectVehicle(i); }}
                        className="w-full rounded-full px-6 py-2.5 text-sm font-extrabold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 sm:w-auto"
                        style={{ background: C.pine }}
                      >
                        {D.select}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={() => go(1)} className="mt-5 rounded-full border px-6 py-2.5 text-sm font-bold" style={{ borderColor: C.pine, color: C.pine }}>
                ← {D.back}
              </button>
            </>
          )}

          {/* ── ADIM 3: Ödeme + iletişim ────────────────────── */}
          {step === 3 && hasTrip && chosen && (
            <>

              <h2 className="font-display mb-3 text-2xl font-semibold" style={{ color: C.pine }}>{D.payTitle}</h2>
              <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-4">
                {D.payOptions.map(([title, desc], i) => (
                  <button
                    key={i}
                    onClick={() => selectPay(i)}
                    className="rounded-2xl border-2 bg-white p-4 text-center text-xs font-bold uppercase tracking-wide transition-all"
                    style={pay === i ? { borderColor: C.gold, boxShadow: "0 4px 14px rgba(201,162,75,0.25)" } : { borderColor: "#e7e5e4" }}
                  >
                    <span className="mb-1 block text-xl">{["🔒", "💳", "💵", "📱"][i]}</span>
                    {title}
                    <span className="mt-1 block text-[10px] font-medium normal-case text-stone-500">{desc}</span>
                  </button>
                ))}
              </div>

              <h2 className="font-display mb-3 text-2xl font-semibold" style={{ color: C.pine }}>{D.paxTitle}</h2>
              <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5 md:p-6">
                <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
                  <input className={inputCls} placeholder={`${D.name} *`} value={f.name} onChange={(e) => set("name", e.target.value)} />
                  <input className={inputCls} placeholder={`${D.surname} *`} value={f.surname} onChange={(e) => set("surname", e.target.value)} />
                  <div>
                    <input type="email" inputMode="email" autoComplete="email" className={`${inputCls} ${touched.email && !emailOk ? "ring-2 ring-red-300" : ""}`} placeholder={`${D.email} *`} value={f.email} onChange={(e) => set("email", e.target.value)} />
                    {touched.email && !emailOk && <p className="mt-1 text-[11px] font-semibold text-red-700">{VAL.email}</p>}
                  </div>
                  <div className="min-w-0">
                    <div className="flex w-full min-w-0 gap-2">
                      {/* Ülke kodu: kapalıyken yalnızca bayrak + kod görünür; açılınca listede ülke adları da
                          yer alır. Yerel <select> (mobilde sistem seçicisi) görünmez katman olarak üstte durur. */}
                      <div
                        className="relative flex shrink-0 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-2.5 text-[15px] transition-colors focus-within:border-[#C9A24B] focus-within:ring-2 focus-within:ring-[#C9A24B]/30"
                        style={{ width: 108 }}
                      >
                        <span className="flag-font text-lg leading-none" aria-hidden="true">{flagOf(phoneCc)}</span>
                        <span className="text-stone-800">{dial}</span>
                        <svg className="ml-auto shrink-0 text-stone-500" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
                        <select
                          aria-label={lang === "de" ? "Ländervorwahl" : "Country code"}
                          className="flag-font absolute inset-0 h-full w-full cursor-pointer opacity-0"
                          value={phoneCc}
                          onChange={(e) => setPhoneCc(e.target.value)}
                        >
                          <optgroup label={lang === "de" ? "Häufig" : "Popular"}>
                            {dialOptions.popular.map((o) => <option key={`p-${o.cc}`} value={o.cc}>{o.label}</option>)}
                          </optgroup>
                          <optgroup label={lang === "de" ? "Alle Länder" : "All countries"}>
                            {dialOptions.all.map((o) => <option key={o.cc} value={o.cc}>{o.label}</option>)}
                          </optgroup>
                        </select>
                      </div>
                      <input
                        type="tel"
                        inputMode="tel"
                        className={`${inputCls} w-full min-w-0 flex-1`}
                        placeholder={`${D.phone} *`}
                        value={f.phone}
                        onChange={(e) => set("phone", e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <ExtrasCounter title={D.baby[0]} desc={D.baby[1]} freeLabel={D.free} value={extras.baby} onBump={(d) => bump("baby", d)} />
                  <ExtrasCounter title={D.child[0]} desc={D.child[1]} freeLabel={D.free} value={extras.child} onBump={(d) => bump("child", d)} />
                  <ExtrasCounter title={D.ski[0]} desc={D.ski[1]} freeLabel={D.free} value={extras.ski} onBump={(d) => bump("ski", d)} />
                </div>

                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <input className={inputCls} placeholder={`${D.flight} (${lang === "de" ? "optional, für Flugverfolgung" : "optional, for flight tracking"})`} value={f.flight} onChange={(e) => set("flight", e.target.value)} />
                  <input className={inputCls} placeholder={D.nameboard} value={f.nameboard} onChange={(e) => set("nameboard", e.target.value)} />
                </div>

                <div className="mt-4">
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-stone-500">🏨 {ADDR.label}</label>
                  <input className={inputCls} placeholder={ADDR.ph} value={f.address} onChange={(e) => set("address", e.target.value)} maxLength={200} />
                  <p className="mt-1 text-[11px] text-stone-500">{ADDR.hint}</p>
                </div>

                <textarea rows={4} className={`${inputCls} mt-4`} placeholder={D.notes} value={f.notes} onChange={(e) => set("notes", e.target.value)} />

                {/* DEV-08: buluşma noktası ve onayın ne zaman geleceği */}
                {(() => { const ns = nextSteps(lang, airportPickup); return (
                  <div className="mt-5 rounded-2xl border p-4" style={{ borderColor: `${C.gold}55`, background: "#FBF7EE" }}>
                    <p className="text-sm font-bold" style={{ color: C.pine }}>{ns.title}</p>
                    <dl className="mt-2 space-y-2 text-xs leading-relaxed text-stone-700">
                      {ns.items.map(([k, v]) => (
                        <div key={k} className="sm:grid sm:grid-cols-[130px_1fr] sm:gap-3">
                          <dt className="font-bold" style={{ color: C.pine }}>{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ); })()}

                <label className="mt-4 flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="h-4 w-4 accent-[#C9A24B]" />
                  {D.accept} *
                </label>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button onClick={() => go(2)} className="rounded-full border px-6 py-3 text-sm font-bold" style={{ borderColor: C.pine, color: C.pine }}>
                    ← {D.back}
                  </button>
                  {slot.busy && (
                    <div className="mb-4 rounded-2xl border p-4" style={{ borderColor: "#FDE68A", background: "#FFFBEB" }}>
                      <p className="text-sm font-bold" style={{ color: "#92400E" }}>⚠ {X.night.title}</p>
                      <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "#92400E" }}>{X.night.text}</p>
                      {slot.nextFree && (
                        <p className="mt-1.5 text-sm font-semibold" style={{ color: "#92400E" }}>
                          {X.night.earliest} {slot.nextFree}
                        </p>
                      )}
                      <a
                        href={waHref(`${X.night.title} — ${date} ${time} · ${showCustom ? `${custom!.from} → ${custom!.to}` : `${ZRH} → ${n}`}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white"
                        style={{ background: "#25D366" }}
                      >
                        💬 {X.busy.cta}
                      </a>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!ready || sending}
                    onClick={submitBooking}
                    className={`flex-1 rounded-full px-6 py-3 text-center text-sm font-extrabold uppercase tracking-wider transition-all ${
                      ready && !sending ? "hover:-translate-y-0.5" : "cursor-not-allowed opacity-40"
                    }`}
                    style={{ background: C.gold, color: C.pine }}
                  >
                    {sending ? `${D.sending}…` : priceUnknown ? D.bookCta : `${pay === ONLINE_PAY ? X.pay.cta : D.bookCta} — CHF ${total.toFixed(2)}`}
                  </button>
                </div>

                {submitBlocked === "too_soon" && tooSoonNotice()}
                {submitBlocked === "past_datetime" && (
                  <p className="mt-3 text-center text-xs font-semibold" style={{ color: "#B91C1C" }}>
                    {lang === "de" ? "Dieser Zeitpunkt liegt inzwischen in der Vergangenheit – bitte Datum oder Uhrzeit im ersten Schritt anpassen." : "This time is now in the past – please adjust the date or time in the first step."}
                  </p>
                )}
                {submitError && (
                  <div role="alert" className="mt-3 rounded-2xl border p-4" style={{ borderColor: "#FECACA", background: "#FEF2F2" }}>
                    <p className="text-sm font-bold" style={{ color: "#991B1B" }}>
                      ⚠ {lang === "de" ? "Ihre Anfrage konnte nicht übermittelt werden" : "Your request could not be sent"}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "#991B1B" }}>
                      {lang === "de"
                        ? "Es ist ein technischer Fehler aufgetreten – Ihre Buchung ist noch NICHT bei uns eingegangen. Bitte versuchen Sie es erneut oder senden Sie uns die Anfrage per WhatsApp; die Angaben sind bereits ausgefüllt."
                        : "A technical error occurred – your booking has NOT reached us yet. Please try again or send us the request via WhatsApp; the details are already filled in."}
                    </p>
                    <a
                      href={waHref(failedWaText(submitError.ref))}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-location="booking_error"
                      className="mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white"
                      style={{ background: "#25D366" }}
                    >
                      💬 {lang === "de" ? "Per WhatsApp senden" : "Send via WhatsApp"}
                    </a>
                  </div>
                )}
                {pay === ONLINE_PAY && <p className="mt-3 text-center text-xs text-stone-500">🔒 {X.pay.note}</p>}
                <p className="mt-1.5 text-center text-xs text-stone-500">{D.confirmNote}</p>
              </div>
            </>
          )}
        </div>

        {/* ── Sağ: canlı özet ───────────────────────────────── */}
        <aside className="h-fit space-y-4 lg:sticky lg:top-24">
          <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5">
            <h3 className="font-display text-lg font-semibold" style={{ color: C.pine }}>{D.summary}</h3>
            <ul className="relative mt-4 space-y-3 text-sm">
              <li className="flex gap-3 pr-10">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white" style={{ background: "#E2574C" }}>A</span>
                <span><b>{route || showCustom ? pickupLabel : origin}</b><span className="block text-xs text-stone-500">{D.pickupLoc}</span></span>
              </li>
              {(reversed ? [...stops].reverse() : stops).map((sv, i) => (
                <li key={i} className="flex gap-3 pr-10">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold" style={{ background: `${C.gold}22`, color: C.pine, boxShadow: `inset 0 0 0 1.5px ${C.gold}` }}>{i + 1}</span>
                  <span><b>{sv}</b><span className="block text-xs text-stone-500">{XS.ph.split(" –")[0]}</span></span>
                </li>
              ))}
              <li className="flex gap-3 pr-10">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-extrabold text-white" style={{ background: C.pine }}>B</span>
                <span>
                  <b>{route || showCustom ? dropoffLabel : "—"}</b>
                  <span className="block text-xs text-stone-500">{D.dropoffLoc}</span>
                </span>
              </li>
              {(route || showCustom) && (
                <button
                  type="button"
                  onClick={() => setReversed((r) => !r)}
                  title={lang === "de" ? "Richtung tauschen" : "Swap direction"}
                  aria-label="swap direction"
                  className="absolute right-0 top-7 flex h-8 w-8 items-center justify-center rounded-full border bg-white text-sm shadow-sm transition-all hover:rotate-180 hover:shadow-md"
                  style={{ borderColor: C.gold, color: C.pine }}
                >⇅</button>
              )}
              {(date || time) && (
                <li className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-stone-100">📅</span>
                  <span><b>{date}</b> {time && <b>· {time}</b>}</span>
                </li>
              )}
            </ul>

            {showCustom && cFrom && cTo && (
              <div className="mt-4 overflow-hidden rounded-xl border border-stone-200">
                <iframe
                  title="Custom route map"
                  src={`https://maps.google.com/maps?saddr=${encodeURIComponent(withCountry(cFrom))}&daddr=${encodeURIComponent(chain(reversed ? [...stops].reverse() : stops, withCountry(cTo)))}&hl=${lang}&output=embed`}
                  className="h-52 w-full"
                  loading="lazy"
                />
              </div>
            )}
            {route && (
              <>
                <div className="mt-4 overflow-hidden rounded-xl border border-stone-200">
                  <iframe
                    title="Route map"
                    src={`https://maps.google.com/maps?saddr=${encodeURIComponent(reversed ? n + ", Switzerland" : "Zurich Airport")}&daddr=${encodeURIComponent(chain(reversed ? [...stops].reverse() : stops, reversed ? "Zurich Airport" : n + ", Switzerland"))}&hl=${lang}&output=embed`}
                    className="h-52 w-full"
                    loading="lazy"
                  />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 border-t border-stone-100 pt-4 text-sm">
                  <span><span className="block text-xs text-stone-500">{D.distance}</span><b>{route.km} km</b></span>
                  <span><span className="block text-xs text-stone-500">{D.time}</span><b>{dur}</b></span>
                </div>
              </>
            )}

            {chosen && (
              <div className="mt-4 border-t border-stone-100 pt-4 text-sm">
                <span className="block text-xs text-stone-500">{D.vehicle}</span>
                <b>{localName(chosen.name, lang)}</b>
                <p className="text-xs text-stone-500">{chosen.car} · {chosen.pax} 👥 · {luggageLabel(lang, chosen.bags)}</p>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={chosen.img} alt={chosen.car} className="mx-auto mt-2 h-20 object-contain" />
              </div>
            )}
          </div>

          {hasTrip && chosen && (
            <div className="rounded-2xl bg-white p-5 shadow-md ring-1 ring-black/5">
              <div className="flex items-center justify-between">
                <b style={{ color: C.gold }}>{D.total}</b>
                <span className="font-mono text-2xl font-extrabold" style={{ color: C.pine }}>
                  {priceUnknown ? (lang === "de" ? "bei Bestätigung" : "on confirmation") : `CHF ${total.toFixed(2)}`}
                </span>
              </div>
              {showCustom && !hourly && (
                <p className="mt-1 text-right text-[11px] text-stone-500">
                  {quote
                    ? (lang === "de" ? `Festpreis für ${quote.km} km Fahrstrecke.` : `Fixed price for ${quote.km} km driving distance.`)
                    : (lang === "de" ? "Adresse konnte nicht verortet werden – der Preis wird nach Kilometertarif berechnet und Ihnen bei der Bestätigung mitgeteilt." : "Address could not be located – the price is calculated by kilometre tariff and sent with your confirmation.")}
                </p>
              )}
              {night && (
                <p className="mt-1 text-right text-[11px] font-semibold" style={{ color: C.gold }}>
                  🌙 {lang === "de"
                    ? `Nachttarif 00–06 Uhr enthalten (+${Math.round((hourly ? NIGHT_SURCHARGE_HOURLY : NIGHT_SURCHARGE_TRANSFER) * 100)} %)`
                    : `Night tariff 00–06 included (+${Math.round((hourly ? NIGHT_SURCHARGE_HOURLY : NIGHT_SURCHARGE_TRANSFER) * 100)}%)`}
                </p>
              )}
              <ul className="mt-3 space-y-1 border-t border-stone-100 pt-3 text-[11px] text-stone-600">
                {priceConditions(lang, hourly).map((c) => <li key={c}>✓ {c}</li>)}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {/* Stripe ödemesi iptal edildiyse uyarı */}
      {payResult.canceled && !doneRef && (
        <div className="mx-auto max-w-7xl px-5 pt-4">
          <p className="rounded-2xl border px-4 py-3 text-sm" style={{ borderColor: "#FDE68A", background: "#FFFBEB", color: "#92400E" }}>
            ⚠ {X.pay.canceled}
          </p>
        </div>
      )}

      {/* ── Talep gönderildi — bilgilendirme ekranı ── */}
      {(doneRef || payResult.paidRef) && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl md:p-9">
            <button
              type="button"
              onClick={() => setDoneRef(null)}
              aria-label="close"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
            >✕</button>

            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">✓</span>
            <h3 className="font-display mt-4 text-2xl font-semibold" style={{ color: C.pine }}>
              {payResult.paidRef ? X.pay.success : X.done.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {payResult.paidRef ? X.pay.successText : X.done.body(doneRef!)}
            </p>
            <p className="mt-2 text-sm font-bold" style={{ color: C.pine }}>
              {payResult.paidRef ?? doneRef}
            </p>

            <div className="mt-4 rounded-xl border px-4 py-3 text-sm font-medium" style={{ background: "#FFFBEB", borderColor: "#FDE68A", color: "#92400E" }}>
              {X.done.hint}
            </div>

            {chosen && (
            <div className="mt-4 space-y-2 rounded-xl bg-stone-50 p-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-stone-500">{D.vehicle}</span>
                <b>{localName(chosen.name, lang)}</b>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-stone-500">{D.total}</span>
                <b>{priceUnknown ? (lang === "de" ? "bei Bestätigung" : "on confirmation") : `CHF ${total.toFixed(2)}`}</b>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-stone-500">{X.done.payment}</span>
                <b>{payResult.paidRef ? "Online ✓" : D.payOptions[pay][1]}</b>
              </div>
            </div>
            )}

            <a
              href={P("/")}
              className="mt-6 inline-flex items-center justify-center rounded-full px-8 py-3 text-sm font-extrabold uppercase tracking-wide transition-transform hover:-translate-y-0.5"
              style={{ background: C.gold, color: C.pine }}
            >
              {X.done.home}
            </a>
          </div>
        </div>
      )}

      <SiteFooter compact />
      <FloatingButtons hideBook />
    </div>
  );
}
