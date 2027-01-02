// Yarım kalanlar: ad, soyad, e-posta veya telefonu eksik kayıtlar (son adıma gelip
// bilgileri tamamlamayanlar, denemeler). Rezervasyon sayılmaz; 14 günden eskiler cron ile silinir.
import { sql, ensureSchemaSafe as ensureSchema, dbReady } from "../../../lib/db";
import { PageTitle, NoDb, Card } from "../../ui";
import IncompleteClient, { type Incomplete, type VisitStat } from "./incomplete-client";
import { ipHash } from "../../../lib/ipHash";

export const dynamic = "force-dynamic";

export default async function Page() {
  if (!dbReady) return (<><PageTitle title="Yarım Kalanlar" /><NoDb /></>);
  await ensureSchema();
  const rows = (await sql`
    SELECT id, ref, lang, channel, pickup, dropoff, ride_date, ride_time, pax, vehicle, price, payment, payment_status,
           first_name, last_name, email, phone, created_at, visitor_ip, visitor_country
    FROM bookings
    WHERE NOT (COALESCE(first_name, '') <> '' AND COALESCE(last_name, '') <> '' AND COALESCE(email, '') <> '' AND COALESCE(phone, '') <> '')
      AND status = 'new'
    ORDER BY created_at DESC LIMIT 300`) as unknown as Incomplete[];

  // Aynı IP'nin siteye kaç kez geldiği (IP özeti üzerinden; 14 gün). Ziyaret = 30 dk'dan uzun aradan sonraki ilk sayfa.
  const hashOf = new Map<string, string>();
  for (const r of rows) { const h = ipHash(r.visitor_ip); if (h && r.visitor_ip) hashOf.set(r.visitor_ip, h); }
  const visits: Record<string, VisitStat> = {};
  if (hashOf.size) {
    try {
      const stats = (await sql`
        WITH v AS (
          SELECT ip_hash, at, lag(at) OVER (PARTITION BY ip_hash ORDER BY at) AS prev
          FROM ip_visits WHERE ip_hash IN ${sql([...hashOf.values()])}
        )
        SELECT ip_hash,
               count(*) FILTER (WHERE prev IS NULL OR at - prev > interval '30 minutes')::int AS sessions,
               count(*)::int AS pages, min(at) AS first_at, max(at) AS last_at
        FROM v GROUP BY ip_hash`) as unknown as { ip_hash: string; sessions: number; pages: number; first_at: string; last_at: string }[];
      for (const [ip, h] of hashOf) {
        const s = stats.find((x) => x.ip_hash === h);
        if (s) visits[ip] = { sessions: s.sessions, pages: s.pages, first_at: s.first_at, last_at: s.last_at };
      }
    } catch { /* tablo henüz yoksa */ }
  }

  return (
    <>
      <PageTitle title="Yarım Kalanlar" sub={`${rows.length} kayıt · rezervasyon değil: ad, soyad, e-posta veya telefon eksik`} />
      <Card className="mb-5">
        <p className="text-sm text-stone-600">
          Bu kayıtlar rezervasyon listesinde <b style={{ color: "#0C2E25" }}>görünmez</b>. Müşteri son adıma geldi ama bilgilerini tamamlamadan ayrıldı ya da deneme yaptı.
          Telefon veya e-posta girmiş olanlara ulaşılabilir; 14 günden eski kayıtlar her gece otomatik silinir.
        </p>
      </Card>
      <IncompleteClient rows={rows} visits={visits} />
    </>
  );
}
