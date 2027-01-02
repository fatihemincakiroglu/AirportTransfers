// ─────────────────────────────────────────────────────────────
//  RAKİPLE EŞİTLENMİŞ FİYATLAR (02.01.2027)
//  Kaynak: zurichairport-taxi.ch rezervasyon formu, 01.01.2027 (yolculuk 10.02.2027 10:00),
//  kalkış Zurich Airport (ZRH). Gündüz tek yön, araç başı, CHF, KDV dahil.
//  Gece (00:00–06:00) config'te ×1,20 (rakipte de aynı). Sabit fiyat tablosu (FIXED_PRICES)
//  ve dönemsel fiyatlar (FIXED_PRICE_PERIODS) E/V için bunların önüne geçer.
//  Karşılaştırma dosyası: Fiyat-Karsilastirma-Rakip.xlsx
// ─────────────────────────────────────────────────────────────
import type { VehicleId } from "./config";

export const ROUTE_PRICES: Record<string, Record<VehicleId, number>> = {
  "zurich-airport-to-zug": { business_class_e: 158.54, business_family_v: 167.32, premium_s: 296.72 }, // Zug, Switzerland, 49.3 km
  "zurich-airport-to-luzern": { business_class_e: 208.77, business_family_v: 231.28, premium_s: 391.31 }, // Lucerne, Switzerland, 67.5 km
  "zurich-airport-to-basel": { business_class_e: 265.49, business_family_v: 292.93, premium_s: 526.94 }, // Basel, Switzerland, 92.2 km
  "zurich-airport-to-geneva": { business_class_e: 701.57, business_family_v: 766.93, premium_s: 1569.74 }, // Geneva, Switzerland, 281.8 km
  "zurich-airport-to-bern": { business_class_e: 344.04, business_family_v: 378.3, premium_s: 714.76 }, // Bern, Switzerland, 126.3 km
  "zurich-airport-to-interlaken": { business_class_e: 360.83, business_family_v: 396.55, premium_s: 754.91 }, // Interlaken, Switzerland, 133.6 km
  "zurich-airport-to-st-moritz": { business_class_e: 577.97, business_family_v: 632.58, premium_s: 1274.17 }, // St. Moritz, Switzerland, 228.0 km
  "zurich-airport-to-zermatt": { business_class_e: 637.24, business_family_v: 697, premium_s: 1415.9 }, // Täsch, Switzerland, 253.8 km
  "zurich-airport-to-davos": { business_class_e: 452.41, business_family_v: 496.1, premium_s: 973.92 }, // Davos, Switzerland, 173.4 km
  "zurich-airport-to-lausanne": { business_class_e: 585.88, business_family_v: 641.18, premium_s: 1293.09 }, // Lausanne, Switzerland, 231.5 km
  "zurich-airport-to-montreux": { business_class_e: 544.48, business_family_v: 596.18, premium_s: 1194.09 }, // Montreux, Switzerland, 213.5 km
  "zurich-airport-to-lugano": { business_class_e: 565.64, business_family_v: 619.18, premium_s: 1244.69 }, // Lugano, Switzerland, 222.7 km
  "zurich-airport-to-grindelwald": { business_class_e: 403.33, business_family_v: 442.75, premium_s: 856.55 }, // Grindelwald, Switzerland, 152.1 km
  "zurich-airport-to-verbier": { business_class_e: 703.39, business_family_v: 768.9, premium_s: 1574.08 }, // Verbier, Switzerland, 282.6 km
  "zurich-airport-to-wengen": { business_class_e: 385.99, business_family_v: 423.9, premium_s: 815.08 }, // Lauterbrunnen, Switzerland, 144.6 km
  "zurich-airport-to-st-gallen": { business_class_e: 248.75, business_family_v: 274.73, premium_s: 486.9 }, // St. Gallen, Switzerland, 84.9 km
  "zurich-airport-to-chur": { business_class_e: 387.46, business_family_v: 425.5, premium_s: 818.6 }, // Chur, Switzerland, 145.2 km
  "zurich-airport-to-winterthur": { business_class_e: 106.78, business_family_v: 107.8, premium_s: 180.26 }, // Winterthur, Switzerland, 23.4 km
  "zurich-airport-to-locarno": { business_class_e: 550.53, business_family_v: 602.75, premium_s: 1208.55 }, // Locarno, Switzerland, 216.1 km
  "zurich-airport-to-thun": { business_class_e: 404.23, business_family_v: 443.73, premium_s: 858.7 }, // Thun, Switzerland, 152.5 km
  "zurich-airport-to-sion": { business_class_e: 696.79, business_family_v: 761.73, premium_s: 1558.3 }, // Sion, Switzerland, 279.7 km
  "zurich-airport-to-bellinzona": { business_class_e: 497.35, business_family_v: 544.95, premium_s: 1081.39 }, // Bellinzona, Switzerland, 193.0 km
  "zurich-airport-to-fribourg": { business_class_e: 416.05, business_family_v: 456.58, premium_s: 886.97 }, // Fribourg, Switzerland, 157.6 km
  "zurich-airport-to-schaffhausen": { business_class_e: 162.88, business_family_v: 172.31, premium_s: 306.48 }, // Schaffhausen, Switzerland, 51.4 km
  "zurich-airport-to-engelberg": { business_class_e: 286.47, business_family_v: 315.73, premium_s: 577.1 }, // Engelberg, Switzerland, 101.3 km
  "zurich-airport-to-klosters": { business_class_e: 426.65, business_family_v: 468.1, premium_s: 912.32 }, // Klosters, Switzerland, 162.2 km
  "zurich-airport-to-arosa": { business_class_e: 452.48, business_family_v: 496.18, premium_s: 974.09 }, // Arosa, Switzerland, 173.5 km
  "zurich-airport-to-lenzerheide": { business_class_e: 432.56, business_family_v: 474.53, premium_s: 926.46 }, // Lenzerheide, Switzerland, 164.8 km
  "zurich-airport-to-laax": { business_class_e: 441.46, business_family_v: 484.2, premium_s: 947.74 }, // Laax, Switzerland, 168.7 km
  "zurich-airport-to-flims": { business_class_e: 429.6, business_family_v: 471.3, premium_s: 919.36 }, // Flims, Switzerland, 163.5 km
  "zurich-airport-to-pontresina": { business_class_e: 595.93, business_family_v: 652.1, premium_s: 1317.12 }, // Pontresina, Switzerland, 235.8 km
  "zurich-airport-to-silvaplana": { business_class_e: 571.58, business_family_v: 625.63, premium_s: 1258.88 }, // Silvaplana, Switzerland, 225.3 km
  "zurich-airport-to-celerina": { business_class_e: 586.09, business_family_v: 641.4, premium_s: 1293.58 }, // Celerina, Switzerland, 231.6 km
  "zurich-airport-to-scuol": { business_class_e: 521.46, business_family_v: 571.15, premium_s: 1139.03 }, // Scuol, Switzerland, 203.5 km
  "zurich-airport-to-savognin": { business_class_e: 489.88, business_family_v: 536.83, premium_s: 1063.52 }, // Savognin, Switzerland, 189.7 km
  "zurich-airport-to-gstaad": { business_class_e: 535.58, business_family_v: 586.5, premium_s: 1172.8 }, // Gstaad, Switzerland, 209.6 km
  "zurich-airport-to-saanen": { business_class_e: 529.21, business_family_v: 579.58, premium_s: 1157.57 }, // Saanen, Switzerland, 206.8 km
  "zurich-airport-to-muerren": { business_class_e: 397.99, business_family_v: 436.95, premium_s: 843.79 }, // Stechelberg, Switzerland, 149.8 km
  "zurich-airport-to-lauterbrunnen": { business_class_e: 385.99, business_family_v: 423.9, premium_s: 815.08 }, // Lauterbrunnen, Switzerland, 144.6 km
  "zurich-airport-to-adelboden": { business_class_e: 489.12, business_family_v: 536, premium_s: 1061.7 }, // Adelboden, Switzerland, 189.4 km
  "zurich-airport-to-lenk": { business_class_e: 528.47, business_family_v: 578.78, premium_s: 1155.81 }, // Lenk im Simmental, Switzerland, 206.5 km
  "zurich-airport-to-saas-fee": { business_class_e: 628.71, business_family_v: 687.73, premium_s: 1395.5 }, // Saas-Fee, Switzerland, 250.1 km
  "zurich-airport-to-crans-montana": { business_class_e: 752.22, business_family_v: 821.98, premium_s: 1690.85 }, // Crans-Montana, Switzerland, 303.8 km
  "zurich-airport-to-leukerbad": { business_class_e: 603.75, business_family_v: 660.6, premium_s: 1335.82 }, // Leukerbad, Switzerland, 239.2 km
  "zurich-airport-to-nendaz": { business_class_e: 728.11, business_family_v: 795.78, premium_s: 1633.21 }, // Haute-Nendaz, Switzerland, 293.3 km
  "zurich-airport-to-andermatt": { business_class_e: 340.7, business_family_v: 374.68, premium_s: 706.79 }, // Andermatt, Switzerland, 124.9 km
  "zurich-airport-to-sedrun": { business_class_e: 541.65, business_family_v: 593.1, premium_s: 1187.32 }, // Sedrun, Switzerland, 212.2 km
  "zurich-airport-to-flumserberg": { business_class_e: 327.75, business_family_v: 360.6, premium_s: 675.82 }, // Flumserberg, Switzerland, 119.2 km
  "zurich-airport-to-wildhaus": { business_class_e: 289.48, business_family_v: 319, premium_s: 584.3 }, // Wildhaus, Switzerland, 102.6 km
  "zurich-airport-to-bad-ragaz": { business_class_e: 340.26, business_family_v: 374.2, premium_s: 705.74 }, // Bad Ragaz, Switzerland, 124.7 km
  "zurich-airport-to-lech": { business_class_e: 504.19, business_family_v: 552.38, premium_s: 1097.73 }, // Lech, Austria, 196.0 km
  "zurich-airport-to-zuers": { business_class_e: 492.36, business_family_v: 539.53, premium_s: 1069.46 }, // Zürs, Austria, 190.8 km
  "zurich-airport-to-st-anton": { business_class_e: 517.25, business_family_v: 566.58, premium_s: 1128.97 }, // St. Anton am Arlberg, Austria, 201.6 km
  "zurich-airport-to-ischgl": { business_class_e: 595.47, business_family_v: 651.6, premium_s: 1316.02 }, // Ischgl, Austria, 235.6 km
  "zurich-airport-to-soelden": { business_class_e: 697.06, business_family_v: 762.03, premium_s: 1558.96 }, // Sölden, Austria, 279.8 km
  "zurich-airport-to-st-christoph": { business_class_e: 492.43, business_family_v: 539.6, premium_s: 1069.62 }, // St. Christoph am Arlberg, Austria, 190.8 km
  "zurich-airport-to-stuben": { business_class_e: 477.76, business_family_v: 523.65, premium_s: 1034.53 }, // Stuben am Arlberg, Austria, 184.5 km
  "zurich-airport-to-montafon": { business_class_e: 441.81, business_family_v: 484.58, premium_s: 948.57 }, // Schruns, Austria, 168.8 km
  "zurich-airport-to-livigno": { business_class_e: 561.25, business_family_v: 614.4, premium_s: 1234.18 }, // Livigno, Italy, 220.8 km
  "zurich-airport-to-bormio": { business_class_e: 646.92, business_family_v: 707.53, premium_s: 1439.06 }, // Bormio, Italy, 258.0 km
  "zurich-airport-to-madesimo": { business_class_e: 715.03, business_family_v: 781.55, premium_s: 1601.91 }, // Madesimo, Italy, 287.6 km
};

/** Zürich Zentrum (rakipte Zürich HB, 10,3 km) */
export const CITY_CENTER_PRICE: Record<VehicleId, number> = { business_class_e: 83.81, business_family_v: 85.87, premium_s: 111.6 };

/**
 * Özel adresler için mesafe eğrisi: rakibin fiyatlarından alınan kırılma noktaları (km, CHF).
 * Aradaki mesafeler doğrusal, ilk noktanın altı ilk fiyat (asgari ücret), son noktanın üstü son eğimle.
 * 67,5 km üstü rakibin 56 fiyatıyla ±0,1 CHF içinde örtüşür.
 */
export const KM_CURVE: Record<VehicleId, [number, number][]> = {
  business_class_e: [[10.3, 83.81], [23.4, 106.78], [51.4, 162.88], [67.5, 208.77], [303.8, 752.22]],
  business_family_v: [[10.3, 85.87], [23.4, 107.8], [51.4, 172.31], [67.5, 231.28], [303.8, 821.98]],
  premium_s: [[10.3, 111.6], [23.4, 180.26], [51.4, 306.48], [67.5, 391.31], [303.8, 1690.85]],
};
