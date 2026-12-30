// ─────────────────────────────────────────────────────────────
//  ALP ROTALARI (12/2026) — Graubünden, Bern, Valais, Merkez/Doğu İsviçre, Avusturya, İtalya
//  km: sitenin kendi mesafe servisiyle (Photon + OSRM, /api/quote) ölçüldü — özel adres
//  rezervasyonunda hesaplanan mesafeyle aynı kaynak. Lauterbrunnen ve Mürren, mevcut Wengen
//  rotasıyla (Lauterbrunnen'e 133.5 km) tutarlı tutuldu. Süre (min): normal trafikte sürüş + küçük tampon;
//  Google Maps ile ara ara doğrulanmalı. Araçsız köyler: Mürren → Stechelberg, Saas-Fee → köy girişi otoparkı.
// ─────────────────────────────────────────────────────────────
import type { LocalName } from "./config";

export const ALPINE_ROUTE_DATA: { slug: string; to: LocalName; km: number; min: number; img: string }[] = [
  // Graubünden
  { slug: "zurich-airport-to-klosters", to: "Klosters", km: 147.9, min: 110, img: "/gallery/10.jpg" },
  { slug: "zurich-airport-to-arosa", to: "Arosa", km: 157.7, min: 135, img: "/gallery/10.jpg" },
  { slug: "zurich-airport-to-lenzerheide", to: "Lenzerheide", km: 149.6, min: 110, img: "/gallery/10.jpg" },
  { slug: "zurich-airport-to-laax", to: "Laax", km: 153.0, min: 115, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-flims", to: "Flims", km: 148.3, min: 110, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-pontresina", to: "Pontresina", km: 218.5, min: 185, img: "/gallery/3.jpg" },
  { slug: "zurich-airport-to-silvaplana", to: "Silvaplana", km: 210.4, min: 170, img: "/gallery/3.jpg" },
  { slug: "zurich-airport-to-celerina", to: "Celerina", km: 216.2, min: 180, img: "/gallery/3.jpg" },
  { slug: "zurich-airport-to-scuol", to: "Scuol", km: 203.7, min: 170, img: "/gallery/10.jpg" },
  { slug: "zurich-airport-to-savognin", to: "Savognin", km: 175.1, min: 130, img: "/gallery/10.jpg" },
  // Bern
  { slug: "zurich-airport-to-gstaad", to: "Gstaad", km: 208.6, min: 165, img: "/gallery/16.jpg" },
  { slug: "zurich-airport-to-saanen", to: "Saanen", km: 205.2, min: 160, img: "/gallery/16.jpg" },
  { slug: "zurich-airport-to-muerren", to: "Mürren", km: 140.0, min: 130, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-lauterbrunnen", to: "Lauterbrunnen", km: 133.5, min: 120, img: "/gallery/12.jpg" },
  { slug: "zurich-airport-to-adelboden", to: "Adelboden", km: 188.8, min: 145, img: "/gallery/13.jpg" },
  { slug: "zurich-airport-to-lenk", to: "Lenk im Simmental", km: 205.0, min: 165, img: "/gallery/13.jpg" },
  // Valais
  { slug: "zurich-airport-to-saas-fee", to: "Saas-Fee", km: 235.0, min: 205, img: "/gallery/4.jpg" },
  { slug: "zurich-airport-to-crans-montana", to: "Crans-Montana", km: 304.8, min: 200, img: "/gallery/16.jpg" },
  { slug: "zurich-airport-to-leukerbad", to: "Leukerbad", km: 316.8, min: 195, img: "/gallery/16.jpg" },
  { slug: "zurich-airport-to-nendaz", to: "Nendaz", km: 287.1, min: 200, img: "/gallery/16.jpg" },
  // Merkez İsviçre
  { slug: "zurich-airport-to-andermatt", to: "Andermatt", km: 123.5, min: 100, img: "/gallery/15.jpg" },
  { slug: "zurich-airport-to-sedrun", to: "Sedrun", km: 146.1, min: 150, img: "/gallery/15.jpg" },
  // Doğu İsviçre
  { slug: "zurich-airport-to-flumserberg", to: "Flumserberg", km: 104.2, min: 75, img: "/gallery/14.jpg" },
  { slug: "zurich-airport-to-wildhaus", to: "Wildhaus", km: 102.9, min: 85, img: "/gallery/14.jpg" },
  { slug: "zurich-airport-to-bad-ragaz", to: "Bad Ragaz", km: 109.9, min: 70, img: "/gallery/20.jpg" },
  // Avusturya
  { slug: "zurich-airport-to-lech", to: "Lech am Arlberg", km: 189.7, min: 150, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-zuers", to: "Zürs am Arlberg", km: 189.8, min: 145, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-st-anton", to: "St. Anton am Arlberg", km: 197.2, min: 140, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-ischgl", to: "Ischgl", km: 234.7, min: 165, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-soelden", to: "Sölden", km: 279.1, min: 200, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-st-christoph", to: "St. Christoph am Arlberg", km: 189.7, min: 140, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-stuben", to: "Stuben am Arlberg", km: 183.7, min: 130, img: "/gallery/9.jpg" },
  { slug: "zurich-airport-to-montafon", to: "Montafon", km: 167.8, min: 115, img: "/gallery/9.jpg" },
  // İtalya
  { slug: "zurich-airport-to-livigno", to: "Livigno", km: 216.9, min: 195, img: "/gallery/3.jpg" },
  { slug: "zurich-airport-to-bormio", to: "Bormio", km: 256.1, min: 225, img: "/gallery/3.jpg" },
  { slug: "zurich-airport-to-madesimo", to: "Madesimo", km: 201.6, min: 180, img: "/gallery/3.jpg" },
];
