// IP adresinin geri çevrilemez özeti (SHA-256 + sunucu sırrı). Ziyaret sayısını
// rezervasyon/taslak IP'siyle eşleştirmek için; düz IP ziyaret tablosuna yazılmaz.
import crypto from "node:crypto";

export function ipHash(ip: string | null | undefined): string | null {
  const v = ip?.trim();
  if (!v) return null;
  const salt = process.env.AUTH_SECRET ?? process.env.CRON_SECRET ?? "zrh";
  return crypto.createHash("sha256").update(`${salt}|${v}`).digest("hex").slice(0, 32);
}
