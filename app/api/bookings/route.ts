// Siteden gelen rezervasyon talebini kaydeder (WhatsApp/e-posta akışına ek olarak).
import { NextRequest, NextResponse } from "next/server";
import { sql, ensureSchemaSafe as ensureSchema, dbReady, logEvent } from "../../lib/db";
import { sendBookingMail } from "../../lib/mail";
import { captureMeasurement } from "../../lib/measurement";
import { serverPriceAsync } from "../../lib/pricing";
import { issueReceipt } from "../../lib/receipt";
import { saveClickIds } from "../../lib/ads-click";
import { contactProblems } from "../../lib/validation";
import { isPastZurich, isTooSoonZurich, MIN_LEAD_MINUTES } from "../../lib/zurichTime";

export const runtime = "nodejs";

const str = (v: unknown, max = 500) => (typeof v === "string" ? v.slice(0, max) : null);
const num = (v: unknown) => (typeof v === "number" && isFinite(v) ? v : null);

/** Kayıt başarısız: talep kaybolmasın diye işletmeye tüm bilgilerle uyarı e-postası (taslaklar hariç) */
async function alertFailure(b: Record<string, unknown> | null, reason: string) {
  if (!b || str(b.channel, 20) === "taslak") return;
  try { await sendBookingMail(b, undefined, { failure: reason }); } catch (e) { console.error("[api/bookings] uyarı e-postası gönderilemedi", e); }
}

export async function POST(req: NextRequest) {
  let b: Record<string, unknown> | null = null;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }
  if (!b || typeof b !== "object") return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  if (!dbReady) {
    console.error("[api/bookings] DATABASE_URL tanımlı değil — kayıt yapılamadı", b.ref);
    await alertFailure(b, "Veritabanı bağlı değil (DATABASE_URL)");
    return NextResponse.json({ ok: false, error: "db_off" }, { status: 503 });
  }
  try {
    const ref = str(b.ref, 32);
    if (!ref) return NextResponse.json({ ok: false, error: "missing_ref" }, { status: 400 });

    // Taslak dışında (gerçek talep) ad, soyad, geçerli e-posta ve telefon zorunlu
    if (str(b.channel, 20) !== "taslak") {
      const problems = contactProblems(b);
      if (problems.length) return NextResponse.json({ ok: false, error: "invalid_contact", fields: problems }, { status: 400 });
    }
    // Tarih/saat Zürih yerel saatidir (sunucu UTC'de çalışır). Tarayıcı kontrolüne güvenilmez.
    // Geçmiş: reddedilir (15 dk tolerans). Alışa MIN_LEAD_MINUTES (60) dk'dan az: online kabul edilmez, WhatsApp'a yönlenir
    // (formu doldurma süresi için 10 dk tolerans).
    if (typeof b.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.date)) {
      const time = typeof b.time === "string" ? b.time : "";
      if (isPastZurich(b.date, time, 15)) return NextResponse.json({ ok: false, error: "past_datetime" }, { status: 400 });
      if (str(b.channel, 20) !== "taslak" && isTooSoonZurich(b.date, time, 10)) return NextResponse.json({ ok: false, error: "too_soon", minLeadMinutes: MIN_LEAD_MINUTES }, { status: 400 });
    }
    await ensureSchema();
    const price = (await serverPriceAsync(b)) ?? num(b.price);
    const mm = captureMeasurement(req, b); // onay + kimlik anlık görüntüsü (yalnızca izinli alanlar)
    await sql`
      INSERT INTO bookings (
        ref, lang, channel, pickup, dropoff, stops, ride_date, ride_time,
        pax, luggage, vehicle, price, payment,
        first_name, last_name, email, phone, flight, nameboard, extras, notes,
        ga_client_id, ga_session_id, fbp, fbc, client_ip, client_ua, consent, source_url
      ) VALUES (
        ${ref}, ${str(b.lang, 5)}, ${str(b.channel, 20)}, ${str(b.pickup)}, ${str(b.dropoff)},
        ${str(b.stops)}, ${str(b.date, 20)}, ${str(b.time, 10)},
        ${num(b.pax)}, ${num(b.luggage)}, ${str(b.vehicle, 120)}, ${price}, ${str(b.payment, 40)},
        ${str(b.firstName, 80)}, ${str(b.lastName, 80)}, ${str(b.email, 160)}, ${str(b.phone, 40)},
        ${str(b.flight, 40)}, ${str(b.nameboard, 120)}, ${str(b.extras, 200)}, ${str(b.notes, 1000)},
        ${mm.ga_client_id}, ${mm.ga_session_id}, ${mm.fbp}, ${mm.fbc}, ${mm.client_ip}, ${mm.client_ua},
        ${sql.json(mm.consent)}, ${mm.source_url}
      )
      ON CONFLICT (ref) DO UPDATE SET
        ga_client_id = COALESCE(bookings.ga_client_id, EXCLUDED.ga_client_id),
        ga_session_id= COALESCE(bookings.ga_session_id, EXCLUDED.ga_session_id),
        fbp          = COALESCE(bookings.fbp, EXCLUDED.fbp),
        fbc          = COALESCE(bookings.fbc, EXCLUDED.fbc),
        client_ip    = COALESCE(bookings.client_ip, EXCLUDED.client_ip),
        client_ua    = COALESCE(bookings.client_ua, EXCLUDED.client_ua),
        consent      = COALESCE(bookings.consent, EXCLUDED.consent),
        source_url   = COALESCE(bookings.source_url, EXCLUDED.source_url),
        channel   = EXCLUDED.channel,
        pickup    = COALESCE(EXCLUDED.pickup, bookings.pickup),
        dropoff   = COALESCE(EXCLUDED.dropoff, bookings.dropoff),
        stops     = COALESCE(EXCLUDED.stops, bookings.stops),
        ride_date = COALESCE(EXCLUDED.ride_date, bookings.ride_date),
        ride_time = COALESCE(EXCLUDED.ride_time, bookings.ride_time),
        pax       = COALESCE(EXCLUDED.pax, bookings.pax),
        luggage   = COALESCE(EXCLUDED.luggage, bookings.luggage),
        vehicle   = COALESCE(EXCLUDED.vehicle, bookings.vehicle),
        price     = COALESCE(EXCLUDED.price, bookings.price),
        payment   = COALESCE(EXCLUDED.payment, bookings.payment),
        first_name= COALESCE(EXCLUDED.first_name, bookings.first_name),
        last_name = COALESCE(EXCLUDED.last_name, bookings.last_name),
        email     = COALESCE(EXCLUDED.email, bookings.email),
        phone     = COALESCE(EXCLUDED.phone, bookings.phone),
        flight    = COALESCE(EXCLUDED.flight, bookings.flight),
        extras    = COALESCE(EXCLUDED.extras, bookings.extras),
        notes     = COALESCE(EXCLUDED.notes, bookings.notes),
        updated_at= now()`;

    // Reklam tıklama kimliği (gclid/gbraid/wbraid) — offline dönüşüm yüklemesi için (taslakta da: ilk değer korunur)
    await saveClickIds(ref, b);
    // Gönderenin IP'si ve ülkesi — ilk değer korunur (panel: Yarım Kalanlar'da tekrar tespiti)
    try {
      const vip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 64) || null;
      const vcc = req.headers.get("x-vercel-ip-country")?.slice(0, 4) || null;
      if (vip || vcc) await sql`UPDATE bookings SET visitor_ip = COALESCE(visitor_ip, ${vip}), visitor_country = COALESCE(visitor_country, ${vcc}) WHERE ref = ${ref}`;
    } catch { /* sütun henüz yoksa rezervasyonu engelleme */ }
    const isDraft = str(b.channel, 20) === "taslak";
    if (!isDraft) await logEvent(
      "booking_new",
      `Yeni rezervasyon talebi: ${ref} · ${str(b.pickup) ?? "—"} → ${str(b.dropoff) ?? "—"} · ${str(b.date, 20) ?? ""} ${str(b.time, 10) ?? ""}` +
        (b.price ? ` · CHF ${Number(b.price).toFixed(2)}` : "") +
        ` (${str(b.channel, 20) ?? "site"})`,
      { actor: "site", ref, ip: req.headers.get("x-forwarded-for")?.split(",")[0] ?? undefined },
    );

    // Bildirim e-postası yalnızca müşteri talebi gönderdiğinde
    if (!isDraft) {
      const [saved] = (await sql`SELECT id FROM bookings WHERE ref = ${ref}`) as unknown as { id: number }[];
      await sendBookingMail(b, saved?.id);
    }

    // Satın Alma aynası: gerçek talep kaydedildiyse ve fiyat biliniyorsa imzalı makbuz (tarayıcı booking_complete basar)
    const receipt = !isDraft && price && price > 0
      ? issueReceipt({ ref, price, vehicle: str(b.vehicle, 120), dropoff: str(b.dropoff), email: str(b.email, 160), phone: str(b.phone, 40) })
      : undefined;
    return NextResponse.json({ ok: true, ...(receipt ? { receipt } : {}) });
  } catch (e) {
    console.error("[api/bookings] kayıt başarısız", b?.ref, e);
    await alertFailure(b, e instanceof Error ? e.message.slice(0, 300) : String(e).slice(0, 300));
    return NextResponse.json({ ok: false, error: "server_error" }, { status: 500 });
  }
}
