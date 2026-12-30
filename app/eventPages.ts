// ─────────────────────────────────────────────────────────────
//  ETKİNLİK TRANSFER SAYFALARI (2027) — /events/<slug>
//  Tarihler 30.12.2026'da resmi kaynaklardan doğrulandı:
//   WEF: davos.ch + weforum.org · Snow Polo: stmoritz.com + snowpolo-stmoritz.com
//   The I.C.E.: stmoritz.com + myswitzerland.com · White Turf: stmoritz.com + myswitzerland.com
//   Engadin Skimarathon: graubuenden.ch + myswitzerland.com · Art Basel: basel.com + artbasel.com
//   Zurich Film Festival: zff.com + zuerich.com
//   Watches and Wonders: watchesandwonders.com + geneve.com · Zermatt Unplugged: zermatt.swiss
//   Montreux Jazz: vaud.ch + myswitzerland.com · Omega European Masters: valais.ch + myswitzerland.com
//  Her yıl yalnızca tarihler (start/end, dates) ve yıl geçen metinler güncellenir; adresler sabit kalır.
//  Fiyatlar config'ten gelir (routeKey + etkinlik başlangıç tarihi → dönemsel fiyat dahil).
// ─────────────────────────────────────────────────────────────

export type EventLang = {
  /** H1 */
  h1: string;
  /** Meta title (≈ 50–65 karakter) */
  title: string;
  /** Meta description (≈ 120–160 karakter) */
  description: string;
  teaser: string;
  intro: string[];
  /** Tarih tablosu: [etiket, tarih] */
  dates: [string, string][];
  venue: string;
  /** Transfer seçenekleri (paragraflar) */
  transfer: string[];
  tips: string[];
  faq: [string, string][];
};

export type EventPage = {
  slug: string;
  name: string;
  /** eventsContent.swissEvents içindeki kart (liste sayfası bu sayfaya bağlanır) */
  card: string;
  year: number;
  /** ISO tarih — rezervasyon ve dönemsel fiyat için ilk gün */
  start: string;
  end: string;
  /** Rezervasyona "to" olarak gider ve sabit rotayla eşleşir */
  bookTo: string;
  /** Sabit rota (fiyat kartları); yoksa şehir merkezi tarifesi */
  routeKey: string | null;
  /** Hesaplayıcıdaki varış (yer adı veya adres) */
  calcTo: string;
  calcCoords?: { lat: number; lon: number };
  img: string;
  /** İlgili rota sayfaları (iç bağlantı) */
  related: string[];
  /** İlgili blog yazıları */
  guides: string[];
  de: EventLang;
  en: EventLang;
};

const R = (city: string) => `zurich-airport-to-${city}`;

export const eventPages: EventPage[] = [
  // ───────────────────────── WEF ─────────────────────────
  {
    slug: "wef-davos-transfer",
    name: "WEF Davos",
    card: "wef-davos",
    year: 2027,
    start: "2027-01-18",
    end: "2027-01-22",
    bookTo: "Davos",
    routeKey: R("davos"),
    calcTo: "Davos",
    img: "/gallery/10.jpg",
    related: [R("davos"), R("klosters"), R("st-moritz")],
    guides: ["wef-davos-transfer-guide"],
    de: {
      h1: "WEF Davos 2027: Transfer ab Flughafen Zürich",
      title: "WEF Davos 2027 Transfer ab Flughafen Zürich",
      description: "Transfer vom Flughafen Zürich nach Davos zum WEF 2027 (18.–22. Januar). Mercedes E-, V- oder S-Klasse, Festpreis, Flugverfolgung. Früh buchen.",
      teaser: "Das Jahrestreffen des Weltwirtschaftsforums findet vom 18. bis 22. Januar 2027 in Davos statt. Wir fahren Delegationen, Unternehmen und Medien vom Flughafen Zürich direkt nach Davos – diskret und zum Festpreis.",
      intro: [
        "Rund 3'000 Teilnehmende aus Wirtschaft, Politik, Wissenschaft und Zivilgesellschaft reisen jedes Jahr im Januar nach Davos. Die meisten landen in Zürich, und alle wollen zur selben Zeit in dieselbe Richtung. Fahrzeuge und Fahrer sind deshalb früh vergeben, die Strassen ins Prättigau sind dicht, und in Davos selbst gelten Sicherheitszonen.",
        "Wir planen Ihren Transfer so, dass diese Woche planbar bleibt: Ihr Chauffeur verfolgt den Flug, erwartet Sie mit Namensschild – auf Wunsch nur mit Firmennamen – in der Ankunftshalle und bringt Sie im Mercedes direkt zu Ihrem Hotel oder an den vereinbarten Absetzpunkt.",
      ],
      dates: [
        ["Jahrestreffen 2027", "Montag, 18. bis Freitag, 22. Januar 2027"],
        ["Ort", "Kongresszentrum Davos, Talstrasse 49A, Davos Platz"],
        ["Teilnahme", "nur auf Einladung"],
      ],
      venue: "Kongresszentrum Davos",
      transfer: [
        "Die Normalfahrzeit vom Flughafen Zürich nach Davos beträgt rund 2 Stunden. In der WEF-Woche rechnen wir mindestens eine Stunde Puffer ein – für Verkehr im Prättigau, mögliche Kontrollen und Schneefall.",
        "Rund um das Kongresszentrum und die Delegationshotels dürfen nur akkreditierte Fahrzeuge einfahren. Unsere Fahrer kennen die jeweils aktuellen Regelungen und stimmen den Absetzpunkt mit Ihnen ab. Für Termine vor Ort während der Woche empfehlen wir unseren stundenweisen Chauffeurservice.",
        "Für Delegationen planen wir lieber ein Fahrzeug pro Zeitfenster statt einer Sammelfahrt: So bleiben Flugänderungen einzelner Gäste beherrschbar. Firmen erhalten auf Wunsch eine Sammelrechnung mit ausgewiesener Mehrwertsteuer.",
      ],
      tips: [
        "Buchen Sie, sobald Flüge und Hotel feststehen – im Januar sind kaum noch Fahrzeuge frei.",
        "Planen Sie Rückfahrten zum Flughafen früh am Tag; am Freitag reisen viele Teilnehmende gleichzeitig ab.",
        "Geben Sie bei der Buchung an, ob das Namensschild Ihren Namen oder nur den Firmennamen tragen soll.",
        "Für Repräsentationsfahrten eignet sich die Mercedes S-Klasse, für Teams mit Gepäck die V-Klasse.",
      ],
      faq: [
        ["Wann findet das WEF 2027 statt?", "Das Jahrestreffen 2027 des World Economic Forum findet von Montag, 18., bis Freitag, 22. Januar 2027 im Kongresszentrum Davos statt."],
        ["Wie lange dauert der Transfer vom Flughafen Zürich nach Davos während des WEF?", "Normalerweise rund 2 Stunden. In der WEF-Woche planen wir wegen Verkehr, Kontrollen und Winterwetter mindestens eine Stunde zusätzlich ein."],
        ["Können Sie bis zum Kongresszentrum fahren?", "In die Sicherheitszone dürfen nur akkreditierte Fahrzeuge. Wir fahren Sie zu Ihrem Hotel oder zum nächstgelegenen erlaubten Absetzpunkt und stimmen diesen vorab mit Ihnen ab."],
        ["Bieten Sie Fahrzeuge für Delegationen an?", "Ja. Wir stellen mehrere Fahrzeuge der E-, V- und S-Klasse für dieselben Ankunftstage bereit. Schreiben Sie uns Personenzahl, Flüge und Hotels für ein Angebot."],
      ],
    },
    en: {
      h1: "WEF Davos 2027: transfer from Zurich Airport",
      title: "WEF Davos 2027 Transfer from Zurich Airport",
      description: "Transfer from Zurich Airport to Davos for WEF 2027 (18–22 January). Mercedes E, V or S-Class, fixed price, flight tracking. Book early.",
      teaser: "The World Economic Forum's Annual Meeting takes place in Davos from 18 to 22 January 2027. We drive delegations, companies and media from Zurich Airport straight to Davos – discreetly and at a fixed price.",
      intro: [
        "Around 3,000 participants from business, politics, academia and civil society travel to Davos every January. Most land in Zurich, and all of them want to go the same way at the same time. Vehicles and drivers are booked early, the roads into the Prättigau are busy, and security zones apply in Davos itself.",
        "We plan your transfer so the week stays predictable: your chauffeur tracks your flight, meets you in the arrivals hall with a name sign – with your company name only, if you prefer – and drives you in a Mercedes straight to your hotel or the agreed drop-off point.",
      ],
      dates: [
        ["Annual Meeting 2027", "Monday 18 to Friday 22 January 2027"],
        ["Venue", "Davos Congress Centre, Talstrasse 49A, Davos Platz"],
        ["Attendance", "by invitation only"],
      ],
      venue: "Davos Congress Centre",
      transfer: [
        "The normal drive from Zurich Airport to Davos takes around 2 hours. During WEF week we add at least an hour of buffer – for traffic in the Prättigau, possible checks and snowfall.",
        "Only accredited vehicles may enter the area around the Congress Centre and the delegation hotels. Our drivers know the current rules and agree the drop-off point with you. For appointments during the week we recommend our hourly chauffeur service.",
        "For delegations we prefer one vehicle per time slot rather than a shared ride, so individual flight changes stay manageable. Companies can receive a consolidated invoice with VAT shown.",
      ],
      tips: [
        "Book as soon as flights and hotel are confirmed – in January hardly any vehicles are left.",
        "Plan return trips to the airport early in the day; many participants leave on the Friday at the same time.",
        "Tell us when booking whether the name sign should show your name or only your company name.",
        "The Mercedes S-Class suits representative trips, the V-Class teams with luggage.",
      ],
      faq: [
        ["When is WEF 2027?", "The World Economic Forum Annual Meeting 2027 takes place from Monday 18 to Friday 22 January 2027 at the Davos Congress Centre."],
        ["How long is the transfer from Zurich Airport to Davos during WEF?", "Normally around 2 hours. During WEF week we allow at least one extra hour for traffic, checks and winter weather."],
        ["Can you drive up to the Congress Centre?", "Only accredited vehicles may enter the security zone. We take you to your hotel or the nearest permitted drop-off point and agree it with you in advance."],
        ["Do you provide vehicles for delegations?", "Yes. We provide several E, V and S-Class vehicles for the same arrival days. Send us the number of people, flights and hotels for a quote."],
      ],
    },
  },

  // ───────────────────────── Snow Polo ─────────────────────────
  {
    slug: "snow-polo-st-moritz-transfer",
    name: "Snow Polo World Cup St. Moritz",
    card: "snow-polo",
    year: 2027,
    start: "2027-01-22",
    end: "2027-01-24",
    bookTo: "St. Moritz",
    routeKey: R("st-moritz"),
    calcTo: "St. Moritz",
    img: "/gallery/3.jpg",
    related: [R("st-moritz"), R("celerina"), R("pontresina")],
    guides: ["st-moritz-engadin-winter-transfer-flughafen-zuerich"],
    de: {
      h1: "Snow Polo World Cup St. Moritz 2027: Transfer ab Flughafen Zürich",
      title: "Snow Polo St. Moritz 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach St. Moritz zum Snow Polo World Cup 2027 (22.–24. Januar). Mercedes E-, V- oder S-Klasse zum Festpreis.",
      teaser: "Vom 22. bis 24. Januar 2027 spielen High-Goal-Teams auf dem gefrorenen St. Moritzersee. Wir bringen Sie vom Flughafen Zürich direkt nach St. Moritz – über den Julierpass, mit erfahrenen Bergfahrern.",
      intro: [
        "Seit 1985 trifft sich die internationale Poloszene auf dem gefrorenen See von St. Moritz. Gespielt wird in der höchsten Kategorie, dem «High Goal», vor der Kulisse des verschneiten Engadins – und rund um das Turnier ist St. Moritz ein gesellschaftlicher Treffpunkt des Winters.",
        "Am Turnierwochenende sind Hotels, Restaurants und Fahrzeuge gefragt. Mit einem privaten Transfer reisen Sie ohne Umsteigen in Chur und ohne Gepäckschleppen: Ihr Chauffeur holt Sie in der Ankunftshalle ab und bringt Sie bis vor Ihr Hotel.",
      ],
      dates: [
        ["Turniertage 2027", "Freitag, 22. bis Sonntag, 24. Januar 2027"],
        ["Spielzeiten", "jeweils ca. 10:30–16:30 Uhr (Polo Village)"],
        ["Ort", "St. Moritzersee, St. Moritz"],
      ],
      venue: "St. Moritzersee",
      transfer: [
        "Die Fahrt vom Flughafen Zürich nach St. Moritz dauert rund 3 Stunden – über die A3 und A13 bis Chur und über den Julierpass ins Oberengadin. Unsere Chauffeure fahren die Passstrasse ganzjährig und sind im Winter mit Winterausrüstung unterwegs.",
        "Wir fahren Sie zu Ihrem Hotel in St. Moritz, Celerina, Pontresina oder Silvaplana. Zum Polo Village auf dem See gelangen Sie vom Ortszentrum zu Fuss. Für Wege zwischen Hotel, See und Abendveranstaltungen bieten wir den stundenweisen Chauffeurservice an.",
      ],
      tips: [
        "Reisen Sie wenn möglich am Donnerstag an – am Freitagmorgen ist der Julierpass stärker befahren.",
        "Warme, rutschfeste Schuhe sind auf dem Eis wichtiger als die Garderobe.",
        "Das Turnier fällt in dieselbe Woche wie das WEF in Davos: Buchen Sie Ihren Transfer frühzeitig.",
        "Für Gruppen mit viel Gepäck empfiehlt sich die Mercedes V-Klasse mit bis zu sieben Plätzen.",
      ],
      faq: [
        ["Wann findet der Snow Polo World Cup 2027 statt?", "Von Freitag, 22. bis Sonntag, 24. Januar 2027 auf dem gefrorenen St. Moritzersee."],
        ["Wie lange dauert die Fahrt vom Flughafen Zürich nach St. Moritz?", "Rund 3 Stunden über Chur und den Julierpass, je nach Verkehr und Wetter."],
        ["Bringen Sie uns bis zum See?", "Wir fahren Sie zu Ihrem Hotel oder an den nächstgelegenen Punkt im Ort. Das Turniergelände auf dem See erreichen Sie von dort zu Fuss."],
        ["Kann ich auch die Rückfahrt buchen?", "Ja. Buchen Sie die Rückfahrt von St. Moritz zum Flughafen Zürich einfach als zweite Fahrt; wir holen Sie im Hotel ab."],
      ],
    },
    en: {
      h1: "Snow Polo World Cup St. Moritz 2027: transfer from Zurich Airport",
      title: "Snow Polo St. Moritz 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to St. Moritz for the Snow Polo World Cup 2027 (22–24 January). Mercedes E, V or S-Class at a fixed price.",
      teaser: "From 22 to 24 January 2027 high-goal teams play on frozen Lake St. Moritz. We take you from Zurich Airport straight to St. Moritz – over the Julier Pass, with experienced mountain drivers.",
      intro: [
        "Since 1985 the international polo scene has gathered on the frozen lake of St. Moritz. Matches are played in the top 'High Goal' category against the snowy Engadine backdrop – and around the tournament St. Moritz becomes a social meeting point of the winter.",
        "On tournament weekend, hotels, restaurants and vehicles are in demand. With a private transfer you travel without changing in Chur and without hauling luggage: your chauffeur meets you in the arrivals hall and drives you to your hotel door.",
      ],
      dates: [
        ["Tournament 2027", "Friday 22 to Sunday 24 January 2027"],
        ["Playing times", "around 10:30 am–4:30 pm daily (Polo Village)"],
        ["Venue", "Lake St. Moritz, St. Moritz"],
      ],
      venue: "Lake St. Moritz",
      transfer: [
        "The drive from Zurich Airport to St. Moritz takes around 3 hours – along the A3 and A13 to Chur and over the Julier Pass into the Upper Engadine. Our chauffeurs drive the pass road all year round and carry winter equipment.",
        "We drive you to your hotel in St. Moritz, Celerina, Pontresina or Silvaplana. From the village centre you walk to the Polo Village on the lake. For trips between hotel, lake and evening events we offer our hourly chauffeur service.",
      ],
      tips: [
        "Arrive on the Thursday if you can – on Friday morning the Julier Pass is busier.",
        "Warm, non-slip shoes matter more on the ice than your outfit.",
        "The tournament falls in the same week as the WEF in Davos: book your transfer early.",
        "For groups with plenty of luggage, the Mercedes V-Class seats up to seven.",
      ],
      faq: [
        ["When is the Snow Polo World Cup 2027?", "From Friday 22 to Sunday 24 January 2027 on frozen Lake St. Moritz."],
        ["How long is the drive from Zurich Airport to St. Moritz?", "Around 3 hours via Chur and the Julier Pass, depending on traffic and weather."],
        ["Do you take us right to the lake?", "We drive you to your hotel or the nearest point in the village. From there you walk to the tournament grounds on the lake."],
        ["Can I book the return trip too?", "Yes. Simply book the return from St. Moritz to Zurich Airport as a second ride; we collect you at your hotel."],
      ],
    },
  },

  // ───────────────────────── The I.C.E. ─────────────────────────
  {
    slug: "the-ice-st-moritz-transfer",
    name: "The I.C.E. St. Moritz",
    card: "the-ice",
    year: 2027,
    start: "2027-01-29",
    end: "2027-01-30",
    bookTo: "St. Moritz",
    routeKey: R("st-moritz"),
    calcTo: "St. Moritz",
    img: "/gallery/3.jpg",
    related: [R("st-moritz"), R("celerina"), R("silvaplana")],
    guides: ["st-moritz-engadin-winter-transfer-flughafen-zuerich"],
    de: {
      h1: "The I.C.E. St. Moritz 2027: Transfer ab Flughafen Zürich",
      title: "The I.C.E. St. Moritz 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach St. Moritz zu The I.C.E. 2027 (29.–30. Januar). Mercedes E-, V- oder S-Klasse zum Festpreis, Flugverfolgung.",
      teaser: "Am 29. und 30. Januar 2027 werden auf dem gefrorenen St. Moritzersee klassische und aussergewöhnliche Automobile gezeigt und auf dem Eis bewegt. Wir fahren Sie vom Flughafen Zürich bis vor Ihr Hotel.",
      intro: [
        "The I.C.E. – The International Concours of Elegance – verbindet Automobilgeschichte, Design und Lifestyle. Die Fahrzeuge werden von einer Jury bewertet, ausgestellt und auf dem Eis gefahren; der zugefrorene See wird für zwei Tage zur wohl ungewöhnlichsten Bühne eines Concours d'Elegance.",
        "Wer zu einem Automobil-Event reist, schätzt eine entspannte Anfahrt: Ihr Chauffeur erwartet Sie am Flughafen Zürich, übernimmt das Gepäck und fährt Sie im Mercedes über den Julierpass ins Engadin.",
      ],
      dates: [
        ["Veranstaltungstage 2027", "Freitag, 29. und Samstag, 30. Januar 2027"],
        ["Ort", "St. Moritzersee, St. Moritz"],
        ["Tickets", "beim Veranstalter (theicestmoritz.ch)"],
      ],
      venue: "St. Moritzersee",
      transfer: [
        "Vom Flughafen Zürich nach St. Moritz rechnen wir rund 3 Stunden über Chur und den Julierpass. Im Winter fahren wir mit Winterausrüstung und planen bei Schneefall genügend Zeit ein.",
        "Wir bringen Sie zu Ihrem Hotel in St. Moritz oder den Nachbarorten; das Gelände auf dem See erreichen Sie vom Ort aus zu Fuss. Für Abendtermine und Ausflüge im Engadin steht Ihnen unser stundenweiser Chauffeurservice zur Verfügung.",
      ],
      tips: [
        "Eine Woche vorher findet der Snow Polo World Cup statt – viele Gäste verbinden beide Anlässe.",
        "Kleiden Sie sich warm: Die Veranstaltung findet ganztags auf dem Eis statt.",
        "Buchen Sie Hin- und Rückfahrt gemeinsam, wenn Ihre Abreisezeit bereits feststeht.",
        "Für Repräsentationsfahrten bietet sich die Mercedes S-Klasse an.",
      ],
      faq: [
        ["Wann findet The I.C.E. St. Moritz 2027 statt?", "Am Freitag, 29. und Samstag, 30. Januar 2027 auf dem gefrorenen St. Moritzersee."],
        ["Was ist The I.C.E.?", "Ein internationaler Concours d'Elegance auf dem Eis: Klassische und aussergewöhnliche Fahrzeuge werden ausgestellt, bewertet und auf dem See gefahren."],
        ["Wie lange dauert der Transfer vom Flughafen Zürich nach St. Moritz?", "Rund 3 Stunden über Chur und den Julierpass, je nach Verkehr und Wetter."],
        ["Fahren Sie auch zwischen St. Moritz und anderen Orten im Engadin?", "Ja, mit unserem stundenweisen Chauffeurservice oder als Einzelfahrt zum Kilometerpreis."],
      ],
    },
    en: {
      h1: "The I.C.E. St. Moritz 2027: transfer from Zurich Airport",
      title: "The I.C.E. St. Moritz 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to St. Moritz for The I.C.E. 2027 (29–30 January). Mercedes E, V or S-Class at a fixed price, flight tracking.",
      teaser: "On 29 and 30 January 2027 classic and exceptional cars are shown and driven on frozen Lake St. Moritz. We drive you from Zurich Airport right to your hotel.",
      intro: [
        "The I.C.E. – The International Concours of Elegance – brings together automotive history, design and lifestyle. The cars are judged by a jury, displayed and driven on the ice; for two days the frozen lake becomes perhaps the most unusual stage of any concours d'elegance.",
        "Anyone travelling to a car event appreciates a relaxed journey there: your chauffeur meets you at Zurich Airport, takes your luggage and drives you in a Mercedes over the Julier Pass into the Engadine.",
      ],
      dates: [
        ["Event days 2027", "Friday 29 and Saturday 30 January 2027"],
        ["Venue", "Lake St. Moritz, St. Moritz"],
        ["Tickets", "from the organiser (theicestmoritz.ch)"],
      ],
      venue: "Lake St. Moritz",
      transfer: [
        "From Zurich Airport to St. Moritz we allow around 3 hours via Chur and the Julier Pass. In winter we drive with winter equipment and allow enough time when it snows.",
        "We take you to your hotel in St. Moritz or the neighbouring villages; from the village you walk to the grounds on the lake. For evening appointments and trips in the Engadine our hourly chauffeur service is available.",
      ],
      tips: [
        "The Snow Polo World Cup takes place a week earlier – many guests combine both events.",
        "Dress warmly: the event runs all day on the ice.",
        "Book outbound and return together if your departure time is already fixed.",
        "The Mercedes S-Class suits representative trips.",
      ],
      faq: [
        ["When is The I.C.E. St. Moritz 2027?", "On Friday 29 and Saturday 30 January 2027 on frozen Lake St. Moritz."],
        ["What is The I.C.E.?", "An international concours d'elegance on ice: classic and exceptional cars are displayed, judged and driven on the lake."],
        ["How long is the transfer from Zurich Airport to St. Moritz?", "Around 3 hours via Chur and the Julier Pass, depending on traffic and weather."],
        ["Do you also drive between St. Moritz and other Engadine villages?", "Yes, with our hourly chauffeur service or as a single ride at the kilometre price."],
      ],
    },
  },

  // ───────────────────────── White Turf ─────────────────────────
  {
    slug: "white-turf-st-moritz-transfer",
    name: "White Turf St. Moritz",
    card: "white-turf",
    year: 2027,
    start: "2027-02-07",
    end: "2027-02-21",
    bookTo: "St. Moritz",
    routeKey: R("st-moritz"),
    calcTo: "St. Moritz",
    img: "/gallery/3.jpg",
    related: [R("st-moritz"), R("pontresina"), R("celerina")],
    guides: ["st-moritz-engadin-winter-transfer-flughafen-zuerich"],
    de: {
      h1: "White Turf St. Moritz 2027: Transfer ab Flughafen Zürich",
      title: "White Turf St. Moritz 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach St. Moritz zum White Turf 2027 – Renntage 7., 14. und 21. Februar. Mercedes E-, V- oder S-Klasse zum Festpreis.",
      teaser: "An drei Sonntagen im Februar 2027 – am 7., 14. und 21. – finden auf dem gefrorenen St. Moritzersee internationale Pferderennen statt. Wir fahren Sie vom Flughafen Zürich direkt ins Engadin.",
      intro: [
        "Seit 1907 werden auf dem See von St. Moritz Pferderennen ausgetragen. Flach- und Trabrennen, das traditionelle Skikjöring und ein lebhaftes Rahmenprogramm machen White Turf zu einem der bekanntesten Winteranlässe der Schweiz.",
        "An den Rennsonntagen ist St. Moritz voll. Mit einem privaten Transfer kommen Sie entspannt an: Ihr Chauffeur holt Sie am Flughafen Zürich ab und bringt Sie mit allem Gepäck bis vor Ihr Hotel.",
      ],
      dates: [
        ["Renntage 2027", "Sonntag, 7., 14. und 21. Februar 2027"],
        ["Family Days", "Samstag, 6., 13. und 20. Februar 2027"],
        ["Ort", "St. Moritzersee (Lej da San Murezzan), St. Moritz"],
      ],
      venue: "St. Moritzersee",
      transfer: [
        "Die Fahrt vom Flughafen Zürich nach St. Moritz dauert rund 3 Stunden über Chur und den Julierpass. Wer am Rennsonntag anreist, sollte früh landen – wir empfehlen die Anreise am Samstag.",
        "Wir fahren Sie zu Ihrem Hotel in St. Moritz oder in den Nachbarorten. Von dort erreichen Sie die Tribünen auf dem See zu Fuss. Für die Rückfahrt nach dem letzten Rennen holen wir Sie zur vereinbarten Zeit im Hotel ab.",
      ],
      tips: [
        "Reisen Sie am Samstag an und verbinden Sie den Family Day mit dem Rennsonntag.",
        "Die Sportferien fallen in den Februar: Buchen Sie Ihren Transfer frühzeitig.",
        "Planen Sie die Rückfahrt zum Flughafen nicht direkt nach dem letzten Rennen – der Ort leert sich dann auf einen Schlag.",
        "Für Familien und Gruppen bietet die Mercedes V-Klasse bis zu sieben Plätze.",
      ],
      faq: [
        ["Wann sind die White-Turf-Renntage 2027?", "An den Sonntagen 7., 14. und 21. Februar 2027. Die Family Days finden an den Samstagen 6., 13. und 20. Februar statt."],
        ["Wie lange dauert die Fahrt vom Flughafen Zürich nach St. Moritz?", "Rund 3 Stunden über Chur und den Julierpass, je nach Verkehr und Wetter."],
        ["Wo setzen Sie uns ab?", "An Ihrem Hotel oder an einem vereinbarten Punkt im Ort. Zum Rennplatz auf dem See gehen Sie von dort zu Fuss."],
        ["Kann ich einen Fahrer für den ganzen Tag buchen?", "Ja, mit unserem stundenweisen Chauffeurservice steht Ihnen Fahrzeug und Fahrer für die gebuchte Zeit zur Verfügung."],
      ],
    },
    en: {
      h1: "White Turf St. Moritz 2027: transfer from Zurich Airport",
      title: "White Turf St. Moritz 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to St. Moritz for White Turf 2027 – race days 7, 14 and 21 February. Mercedes E, V or S-Class at a fixed price.",
      teaser: "On three Sundays in February 2027 – the 7th, 14th and 21st – international horse races take place on frozen Lake St. Moritz. We drive you from Zurich Airport straight to the Engadine.",
      intro: [
        "Horse races have been held on the lake of St. Moritz since 1907. Flat and trotting races, traditional skikjöring and a lively supporting programme make White Turf one of Switzerland's best-known winter events.",
        "On race Sundays St. Moritz is full. With a private transfer you arrive relaxed: your chauffeur collects you at Zurich Airport and brings you, with all your luggage, to your hotel door.",
      ],
      dates: [
        ["Race days 2027", "Sunday 7, 14 and 21 February 2027"],
        ["Family Days", "Saturday 6, 13 and 20 February 2027"],
        ["Venue", "Lake St. Moritz (Lej da San Murezzan), St. Moritz"],
      ],
      venue: "Lake St. Moritz",
      transfer: [
        "The drive from Zurich Airport to St. Moritz takes around 3 hours via Chur and the Julier Pass. If you travel on race Sunday, land early – we recommend arriving on the Saturday.",
        "We drive you to your hotel in St. Moritz or the neighbouring villages. From there you walk to the stands on the lake. For the return after the last race we collect you at your hotel at the agreed time.",
      ],
      tips: [
        "Arrive on Saturday and combine the Family Day with race Sunday.",
        "School sports holidays fall in February: book your transfer early.",
        "Don't plan the airport run straight after the last race – the village empties all at once.",
        "For families and groups the Mercedes V-Class seats up to seven.",
      ],
      faq: [
        ["When are the White Turf race days 2027?", "On Sundays 7, 14 and 21 February 2027. Family Days take place on Saturdays 6, 13 and 20 February."],
        ["How long is the drive from Zurich Airport to St. Moritz?", "Around 3 hours via Chur and the Julier Pass, depending on traffic and weather."],
        ["Where do you drop us off?", "At your hotel or an agreed point in the village. From there you walk to the racecourse on the lake."],
        ["Can I book a driver for the whole day?", "Yes, with our hourly chauffeur service vehicle and driver are at your disposal for the booked time."],
      ],
    },
  },

  // ───────────────────────── Engadin Skimarathon ─────────────────────────
  {
    slug: "engadin-skimarathon-transfer",
    name: "Engadin Skimarathon",
    card: "engadin-skimarathon",
    year: 2027,
    start: "2027-03-13",
    end: "2027-03-14",
    bookTo: "St. Moritz",
    routeKey: R("st-moritz"),
    calcTo: "St. Moritz",
    img: "/gallery/3.jpg",
    related: [R("st-moritz"), R("pontresina"), R("silvaplana")],
    guides: ["st-moritz-engadin-winter-transfer-flughafen-zuerich"],
    de: {
      h1: "Engadin Skimarathon 2027: Transfer ab Flughafen Zürich",
      title: "Engadin Skimarathon 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich ins Engadin zum Engadin Skimarathon am 14. März 2027. Langlaufski und Gepäck inklusive, Mercedes V-Klasse bis 7 Personen.",
      teaser: "Am Sonntag, 14. März 2027 starten tausende Langläuferinnen und Langläufer in Maloja zum 42 Kilometer langen Engadin Skimarathon. Wir bringen Sie samt Ausrüstung vom Flughafen Zürich ins Engadin.",
      intro: [
        "Der Engadin Skimarathon ist der grösste Breitensportanlass der Schweiz. Seit 1969 führt die Strecke von Maloja über die gefrorenen Engadiner Seen und an St. Moritz und Pontresina vorbei bis nach S-chanf. Rund um den Marathon finden in der Marathonwoche weitere Rennen und das Marathon Village in Pontresina statt.",
        "Langlaufski, Stöcke und Taschen passen nicht in jeden Zug ohne Umsteigen – in unsere Fahrzeuge schon. Ihr Chauffeur holt Sie am Flughafen Zürich ab und fährt Sie direkt zu Ihrer Unterkunft im Oberengadin.",
      ],
      dates: [
        ["Engadin Skimarathon 2027", "Sonntag, 14. März 2027, Start 08:25 Uhr in Maloja"],
        ["Marathonwoche", "6. bis 14. März 2027"],
        ["Marathon Village Pontresina", "11. bis 13. März 2027"],
        ["Strecke", "42 km von Maloja nach S-chanf"],
      ],
      venue: "Maloja – S-chanf",
      transfer: [
        "Die Fahrt vom Flughafen Zürich ins Oberengadin dauert rund 3 Stunden über Chur und den Julierpass. Wir fahren Sie zu Ihrer Unterkunft in St. Moritz, Pontresina, Silvaplana, Sils, Maloja oder Celerina.",
        "Langlaufski und Taschen reisen kostenlos mit (bis zu 4 Skitaschen pro Fahrzeug). Für Gruppen mit viel Material empfehlen wir die Mercedes V-Klasse mit bis zu sieben Plätzen.",
        "Für die Rückfahrt holen wir Sie am Montag oder nach dem Rennen in Ihrer Unterkunft ab. Bitte planen Sie am Renntag genug Zeit ein: Im Ziel in S-chanf und auf den Strassen des Engadins herrscht Hochbetrieb.",
      ],
      tips: [
        "Reisen Sie spätestens am Freitag an, um die Startnummer im Marathon Village abzuholen.",
        "Melden Sie die Anzahl Skitaschen bei der Buchung an.",
        "Buchen Sie die Rückfahrt für Montag, wenn Ihr Flug es erlaubt – am Sonntagnachmittag ist der Verkehr dicht.",
        "Für Teams lohnt sich ein Fahrzeug pro Gruppe statt Einzelfahrten.",
      ],
      faq: [
        ["Wann findet der Engadin Skimarathon 2027 statt?", "Am Sonntag, 14. März 2027. Der Start ist um 08:25 Uhr in Maloja, das Ziel in S-chanf."],
        ["Kann ich meine Langlaufski mitnehmen?", "Ja, Skitaschen sind kostenlos (max. 4 pro Fahrzeug). Für mehr Material wählen Sie die V-Klasse oder buchen ein zweites Fahrzeug."],
        ["Wohin fahren Sie im Engadin?", "Zu jeder Unterkunft im Oberengadin, zum Beispiel in St. Moritz, Pontresina, Silvaplana, Sils, Maloja oder Celerina."],
        ["Wie lange dauert die Fahrt vom Flughafen Zürich nach St. Moritz?", "Rund 3 Stunden über Chur und den Julierpass, je nach Verkehr und Wetter."],
      ],
    },
    en: {
      h1: "Engadin Skimarathon 2027: transfer from Zurich Airport",
      title: "Engadin Skimarathon 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to the Engadine for the Engadin Skimarathon on 14 March 2027. Skis and luggage included, Mercedes V-Class up to 7.",
      teaser: "On Sunday 14 March 2027 thousands of cross-country skiers start in Maloja for the 42-kilometre Engadin Skimarathon. We bring you and your gear from Zurich Airport to the Engadine.",
      intro: [
        "The Engadin Skimarathon is Switzerland's largest mass-participation sporting event. Since 1969 the course has run from Maloja across the frozen Engadine lakes, past St. Moritz and Pontresina to S-chanf. Around the marathon, the Marathon Week brings further races and the Marathon Village in Pontresina.",
        "Cross-country skis, poles and bags don't fit on every train without changes – but they fit in our vehicles. Your chauffeur collects you at Zurich Airport and drives you straight to your accommodation in the Upper Engadine.",
      ],
      dates: [
        ["Engadin Skimarathon 2027", "Sunday 14 March 2027, start 8:25 am in Maloja"],
        ["Marathon Week", "6 to 14 March 2027"],
        ["Marathon Village Pontresina", "11 to 13 March 2027"],
        ["Course", "42 km from Maloja to S-chanf"],
      ],
      venue: "Maloja – S-chanf",
      transfer: [
        "The drive from Zurich Airport to the Upper Engadine takes around 3 hours via Chur and the Julier Pass. We drive you to your accommodation in St. Moritz, Pontresina, Silvaplana, Sils, Maloja or Celerina.",
        "Cross-country skis and bags travel free (up to 4 ski bags per vehicle). For groups with lots of gear we recommend the Mercedes V-Class with up to seven seats.",
        "For the return we collect you from your accommodation on Monday or after the race. Please allow enough time on race day: the finish in S-chanf and the Engadine roads are very busy.",
      ],
      tips: [
        "Arrive by Friday at the latest to collect your bib at the Marathon Village.",
        "Tell us the number of ski bags when you book.",
        "Book the return for Monday if your flight allows – traffic is heavy on Sunday afternoon.",
        "For teams, one vehicle per group is better value than single rides.",
      ],
      faq: [
        ["When is the Engadin Skimarathon 2027?", "On Sunday 14 March 2027. The start is at 8:25 am in Maloja, the finish in S-chanf."],
        ["Can I bring my cross-country skis?", "Yes, ski bags are free (max. 4 per vehicle). For more gear choose the V-Class or book a second vehicle."],
        ["Where in the Engadine do you drive?", "To any accommodation in the Upper Engadine, for example in St. Moritz, Pontresina, Silvaplana, Sils, Maloja or Celerina."],
        ["How long is the drive from Zurich Airport to St. Moritz?", "Around 3 hours via Chur and the Julier Pass, depending on traffic and weather."],
      ],
    },
  },

  // ───────────────────────── Art Basel ─────────────────────────
  {
    slug: "art-basel-transfer",
    name: "Art Basel",
    card: "art-basel",
    year: 2027,
    start: "2027-06-17",
    end: "2027-06-20",
    bookTo: "Basel",
    routeKey: R("basel"),
    calcTo: "Messe Basel, Messeplatz, Basel",
    calcCoords: { lat: 47.5636, lon: 7.6006 },
    img: "/gallery/18.jpg",
    related: [R("basel"), R("zug"), R("luzern")],
    guides: ["flughafen-zuerich-basel-transfer-preis-dauer-vergleich"],
    de: {
      h1: "Art Basel 2027: Transfer ab Flughafen Zürich",
      title: "Art Basel 2027 Transfer ab Flughafen Zürich",
      description: "Transfer vom Flughafen Zürich zur Art Basel 2027 (17.–20. Juni) in rund 70 Minuten. Mercedes E-, V- oder S-Klasse zum Festpreis, bis vor die Messe.",
      teaser: "Die Art Basel findet vom 17. bis 20. Juni 2027 in der Messe Basel statt. Wir bringen Sie in rund 70 Minuten vom Flughafen Zürich direkt zur Messe oder zu Ihrem Hotel in Basel.",
      intro: [
        "Die Art Basel gilt als wichtigste Messe für moderne und zeitgenössische Kunst. In der Art Week füllen zusätzlich Satellitenmessen, Museen und Galerien die Stadt – und die Hotels in Basel sind entsprechend früh ausgebucht. Viele Gäste fliegen deshalb nach Zürich und wohnen in Basel, Zürich oder dazwischen.",
        "Mit einem privaten Transfer verlieren Sie keine Zeit: Ihr Chauffeur erwartet Sie in der Ankunftshalle, verfolgt Ihren Flug und fährt Sie über die A1 und A3 direkt an den Messeplatz oder vor Ihr Hotel.",
      ],
      dates: [
        ["Öffentliche Messetage 2027", "Donnerstag, 17. bis Sonntag, 20. Juni 2027"],
        ["Öffnungszeiten", "11:00–19:00 Uhr"],
        ["Ort", "Messe Basel, Messeplatz, Basel"],
      ],
      venue: "Messe Basel",
      transfer: [
        "Die Strecke vom Flughafen Zürich nach Basel ist rund 86 km lang und dauert ohne Stau rund 70 Minuten. Zu Messezeiten planen wir mehr Zeit für die Zufahrt zum Messeplatz ein.",
        "Wohnen Sie in Zürich und besuchen die Messe tageweise, ist der stundenweise Chauffeurservice oft die bessere Wahl: Der Fahrer bringt Sie morgens nach Basel, wartet oder holt Sie zur vereinbarten Zeit ab und fährt Sie abends zurück.",
        "Für Sammlerinnen, Galerien und Teams fahren wir auch Transfers zwischen Hotels, Galerien und Abendveranstaltungen in Basel.",
      ],
      tips: [
        "Preview-Tage für geladene Gäste liegen in der Regel vor den öffentlichen Messetagen – planen Sie Ihre Anreise danach.",
        "Hotels in Basel sind schnell ausgebucht; mit einem Fahrer können Sie auch in Zürich oder im Umland übernachten.",
        "Buchen Sie Ihren Transfer zusammen mit dem Flug.",
        "Für grössere Kunstwerke oder viel Gepäck eignet sich die Mercedes V-Klasse.",
      ],
      faq: [
        ["Wann findet die Art Basel 2027 statt?", "Die öffentlichen Messetage sind von Donnerstag, 17. bis Sonntag, 20. Juni 2027 in der Messe Basel."],
        ["Wie lange dauert der Transfer vom Flughafen Zürich zur Art Basel?", "Rund 70 Minuten für 86 km, zu Messezeiten etwas länger."],
        ["Fahren Sie direkt bis zur Messe?", "Ja, wir fahren Sie an den Messeplatz oder zu jeder anderen Adresse in Basel."],
        ["Kann ich einen Fahrer für den ganzen Messetag buchen?", "Ja, mit unserem stundenweisen Chauffeurservice. Der Preis richtet sich nach Stunden und Kilometern."],
      ],
    },
    en: {
      h1: "Art Basel 2027: transfer from Zurich Airport",
      title: "Art Basel 2027 Transfer from Zurich Airport",
      description: "Transfer from Zurich Airport to Art Basel 2027 (17–20 June) in around 70 minutes. Mercedes E, V or S-Class at a fixed price, to the fair's door.",
      teaser: "Art Basel takes place at Messe Basel from 17 to 20 June 2027. We take you from Zurich Airport straight to the fair or your hotel in Basel in around 70 minutes.",
      intro: [
        "Art Basel is regarded as the leading fair for modern and contemporary art. During Art Week, satellite fairs, museums and galleries fill the city as well – and hotels in Basel are booked out early. Many guests therefore fly into Zurich and stay in Basel, Zurich or in between.",
        "A private transfer saves you time: your chauffeur meets you in the arrivals hall, tracks your flight and drives you via the A1 and A3 straight to Messeplatz or your hotel.",
      ],
      dates: [
        ["Public fair days 2027", "Thursday 17 to Sunday 20 June 2027"],
        ["Opening hours", "11 am–7 pm"],
        ["Venue", "Messe Basel, Messeplatz, Basel"],
      ],
      venue: "Messe Basel",
      transfer: [
        "The route from Zurich Airport to Basel is around 86 km and takes about 70 minutes without traffic. During the fair we allow extra time for the approach to Messeplatz.",
        "If you stay in Zurich and visit the fair on single days, our hourly chauffeur service is often the better choice: the driver takes you to Basel in the morning, waits or collects you at the agreed time and drives you back in the evening.",
        "For collectors, galleries and teams we also run transfers between hotels, galleries and evening events in Basel.",
      ],
      tips: [
        "Preview days for invited guests usually come before the public days – plan your arrival accordingly.",
        "Basel hotels sell out fast; with a driver you can also stay in Zurich or the surrounding area.",
        "Book your transfer together with your flight.",
        "For larger artworks or lots of luggage the Mercedes V-Class is ideal.",
      ],
      faq: [
        ["When is Art Basel 2027?", "The public fair days run from Thursday 17 to Sunday 20 June 2027 at Messe Basel."],
        ["How long is the transfer from Zurich Airport to Art Basel?", "Around 70 minutes for 86 km, a little longer during the fair."],
        ["Do you drive right to the fair?", "Yes, we drive you to Messeplatz or any other address in Basel."],
        ["Can I book a driver for the whole fair day?", "Yes, with our hourly chauffeur service. The price depends on hours and kilometres."],
      ],
    },
  },

  // ───────────────────────── Zurich Film Festival ─────────────────────────
  {
    slug: "zurich-film-festival-transfer",
    name: "Zurich Film Festival",
    card: "zurich-filmfestival",
    year: 2027,
    start: "2027-09-23",
    end: "2027-10-03",
    bookTo: "Sechseläutenplatz, Zürich",
    routeKey: null,
    calcTo: "Sechseläutenplatz, Zürich",
    calcCoords: { lat: 47.3653, lon: 8.5459 },
    img: "/gallery/2.jpg",
    related: [R("winterthur"), R("zug"), R("luzern")],
    guides: [],
    de: {
      h1: "Zurich Film Festival 2027: Transfer ab Flughafen Zürich",
      title: "Zurich Film Festival 2027 Transfer ab Flughafen",
      description: "Transfer vom Flughafen Zürich zum Zurich Film Festival 2027 (23. September – 3. Oktober) in rund 20 Minuten. Mercedes E-, V- oder S-Klasse zum Festpreis.",
      teaser: "Das 23. Zurich Film Festival findet vom 23. September bis 3. Oktober 2027 statt. Wir bringen Sie in rund 20 Minuten vom Flughafen Zürich zum Sechseläutenplatz oder zu Ihrem Hotel.",
      intro: [
        "Elf Tage lang zeigt das Zurich Film Festival internationale Premieren, Wettbewerbsfilme und Galas. Das Zentrum des Festivals liegt am Sechseläutenplatz beim Opernhaus, mit dem Festivalzentrum und den Kinos Corso, Le Paris und Piccadilly; der grüne Teppich ist das Markenzeichen des ZFF.",
        "Ob Sie zu einer Premiere, zum Zurich Summit oder als Gast anreisen: Ihr Chauffeur erwartet Sie in der Ankunftshalle und fährt Sie direkt ins Hotel – oder auf Wunsch am Abend bis vor den grünen Teppich.",
      ],
      dates: [
        ["Festival 2027", "Donnerstag, 23. September bis Sonntag, 3. Oktober 2027"],
        ["Zentrum", "Sechseläutenplatz, Zürich"],
        ["Programm und Tickets", "beim Festival (zff.com)"],
      ],
      venue: "Sechseläutenplatz",
      transfer: [
        "Vom Flughafen Zürich in die Innenstadt sind es rund 12 km; die Fahrt dauert ohne Stau etwa 20 Minuten. Der Preis richtet sich nach der genauen Adresse und wird vor der Buchung angezeigt.",
        "Für Galaabende empfehlen wir den stundenweisen Chauffeurservice: Der Fahrer bringt Sie zur Premiere, wartet in der Nähe und fährt Sie anschliessend zur Afterparty oder zurück ins Hotel.",
      ],
      tips: [
        "Rund um den Sechseläutenplatz ist der Verkehr an Galaabenden dicht – planen Sie etwas Zeit ein.",
        "Für Gäste und Teams von Filmproduktionen stellen wir auch mehrere Fahrzeuge bereit.",
        "Mit der Mercedes S-Klasse kommen Sie stilvoll vor dem grünen Teppich an.",
        "Für Abflüge nach Mitternacht buchen Sie Ihren Transfer im Voraus.",
      ],
      faq: [
        ["Wann findet das Zurich Film Festival 2027 statt?", "Vom Donnerstag, 23. September bis Sonntag, 3. Oktober 2027 – es ist die 23. Ausgabe."],
        ["Wie lange dauert die Fahrt vom Flughafen zum Sechseläutenplatz?", "Ohne Stau rund 20 Minuten für etwa 12 km."],
        ["Können Sie uns bis vor den grünen Teppich fahren?", "Wir fahren so nah wie zulässig an den Sechseläutenplatz und vereinbaren den genauen Absetzpunkt mit Ihnen."],
        ["Bieten Sie einen Fahrer für den ganzen Abend an?", "Ja, mit unserem stundenweisen Chauffeurservice wartet der Fahrer und bringt Sie zu weiteren Terminen."],
      ],
    },
    en: {
      h1: "Zurich Film Festival 2027: transfer from Zurich Airport",
      title: "Zurich Film Festival 2027 Airport Transfer",
      description: "Transfer from Zurich Airport to the Zurich Film Festival 2027 (23 September – 3 October) in around 20 minutes. Mercedes E, V or S-Class, fixed price.",
      teaser: "The 23rd Zurich Film Festival takes place from 23 September to 3 October 2027. We take you from Zurich Airport to Sechseläutenplatz or your hotel in around 20 minutes.",
      intro: [
        "For eleven days the Zurich Film Festival shows international premieres, competition films and galas. Its centre is Sechseläutenplatz by the opera house, with the festival centre and the Corso, Le Paris and Piccadilly cinemas; the green carpet is the ZFF's trademark.",
        "Whether you are coming for a premiere, the Zurich Summit or as a guest: your chauffeur meets you in the arrivals hall and drives you straight to your hotel – or, if you like, to the green carpet in the evening.",
      ],
      dates: [
        ["Festival 2027", "Thursday 23 September to Sunday 3 October 2027"],
        ["Centre", "Sechseläutenplatz, Zurich"],
        ["Programme and tickets", "from the festival (zff.com)"],
      ],
      venue: "Sechseläutenplatz",
      transfer: [
        "It is around 12 km from Zurich Airport to the city centre; without traffic the drive takes about 20 minutes. The price depends on the exact address and is shown before you book.",
        "For gala evenings we recommend our hourly chauffeur service: the driver takes you to the premiere, waits nearby and then drives you to the after-party or back to your hotel.",
      ],
      tips: [
        "Traffic around Sechseläutenplatz is heavy on gala evenings – allow some extra time.",
        "We also provide several vehicles for guests and teams of film productions.",
        "Arrive in style at the green carpet in the Mercedes S-Class.",
        "For departures after midnight, book your transfer in advance.",
      ],
      faq: [
        ["When is the Zurich Film Festival 2027?", "From Thursday 23 September to Sunday 3 October 2027 – it is the 23rd edition."],
        ["How long is the drive from the airport to Sechseläutenplatz?", "Around 20 minutes for about 12 km without traffic."],
        ["Can you drive us to the green carpet?", "We drive as close to Sechseläutenplatz as permitted and agree the exact drop-off point with you."],
        ["Do you offer a driver for the whole evening?", "Yes, with our hourly chauffeur service the driver waits and takes you to further appointments."],
      ],
    },
  },
  // ───────────────────────── Watches and Wonders ─────────────────────────
  {
    slug: "watches-and-wonders-geneva-transfer",
    name: "Watches and Wonders Geneva",
    card: "watches-wonders",
    year: 2027,
    start: "2027-04-05",
    end: "2027-04-11",
    bookTo: "Genf",
    routeKey: R("geneva"),
    calcTo: "Palexpo, Grand-Saconnex, Genf",
    calcCoords: { lat: 46.2344, lon: 6.1176 },
    img: "/gallery/13.jpg",
    related: [R("geneva"), R("lausanne"), R("montreux")],
    guides: ["genf-oder-zuerich-flughafen-alpen"],
    de: {
      h1: "Watches and Wonders Geneva 2027: Transfer ab Flughafen Zürich",
      title: "Watches and Wonders 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach Genf zu Watches and Wonders 2027 (5.–11. April) – bis zum Palexpo oder Hotel. Mercedes E-, V- oder S-Klasse.",
      teaser: "Watches and Wonders Geneva findet vom 5. bis 11. April 2027 im Palexpo und in der Genfer Innenstadt statt. Landen Sie in Zürich? Wir fahren Sie ohne Umsteigen direkt zur Messe oder zu Ihrem Hotel in Genf.",
      intro: [
        "Watches and Wonders ist die wichtigste Uhrenmesse der Welt. 2027 dauert sie erstmals eine ganze Woche von Montag bis Sonntag: Zuerst kommen Händler, Presse und Fachleute, danach öffnet der Salon an drei Tagen für das Publikum. Parallel zeigt das Programm «In The City» Uhrmacherei in der ganzen Stadt.",
        "Viele Gäste aus Übersee und Asien landen in Zürich, weil dort mehr Langstreckenflüge ankommen, oder verbinden die Messe mit Terminen in der Deutschschweiz. Mit einem privaten Transfer reisen Sie ohne Umsteigen in Bern oder Lausanne – mit Gepäck und Musterkoffern im selben Fahrzeug.",
      ],
      dates: [
        ["Messewoche 2027", "Montag, 5. bis Sonntag, 11. April 2027"],
        ["Publikumstage", "Freitag, 9. bis Sonntag, 11. April 2027"],
        ["Ort", "Palexpo, Grand-Saconnex (beim Flughafen Genf), und Genfer Innenstadt"],
      ],
      venue: "Palexpo Genf",
      transfer: [
        "Vom Flughafen Zürich nach Genf sind es rund 266 km über die A1; die Fahrt dauert etwa 3 Stunden. Das Palexpo liegt direkt neben dem Flughafen Genf, die Hotels in der Innenstadt erreichen Sie von dort in wenigen Minuten.",
        "Für Termine während der Messewoche – zwischen Palexpo, Hotel, Boutiquen und Abendveranstaltungen – empfehlen wir unseren stundenweisen Chauffeurservice. Für Teams und Händlergruppen stellen wir mehrere Fahrzeuge bereit.",
      ],
      tips: [
        "Hotels in Genf sind in der Messewoche früh ausgebucht – mit Fahrer können Sie auch in Lausanne oder am Genfersee wohnen.",
        "Planen Sie für die Zufahrt zum Palexpo an den Publikumstagen mehr Zeit ein.",
        "Für Musterkoffer und viel Gepäck eignet sich die Mercedes V-Klasse.",
        "Tickets für die Publikumstage gibt es nur beim Veranstalter (watchesandwonders.com).",
      ],
      faq: [
        ["Wann findet Watches and Wonders 2027 statt?", "Von Montag, 5. bis Sonntag, 11. April 2027 in Genf. Für das Publikum ist der Salon von Freitag, 9. bis Sonntag, 11. April geöffnet."],
        ["Wie lange dauert die Fahrt vom Flughafen Zürich nach Genf?", "Rund 3 Stunden für etwa 266 km, je nach Verkehr am Genfersee."],
        ["Fahren Sie direkt zum Palexpo?", "Ja, wir fahren Sie zum Palexpo, zu Ihrem Hotel in Genf oder zu jeder anderen Adresse in der Region."],
        ["Kann ich einen Fahrer für die ganze Messewoche buchen?", "Ja, mit unserem stundenweisen Chauffeurservice, auch für mehrere Tage. Schreiben Sie uns Ihr Programm für ein Angebot."],
      ],
    },
    en: {
      h1: "Watches and Wonders Geneva 2027: transfer from Zurich Airport",
      title: "Watches and Wonders 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to Geneva for Watches and Wonders 2027 (5–11 April) – to Palexpo or your hotel. Mercedes E, V or S-Class, fixed price.",
      teaser: "Watches and Wonders Geneva takes place from 5 to 11 April 2027 at Palexpo and in central Geneva. Landing in Zurich? We drive you without changes straight to the fair or your hotel in Geneva.",
      intro: [
        "Watches and Wonders is the world's most important watch fair. In 2027 it runs for a full week from Monday to Sunday for the first time: retailers, press and professionals come first, then the Salon opens to the public for three days. In parallel, the 'In The City' programme brings watchmaking to the whole city.",
        "Many guests from overseas and Asia land in Zurich, where more long-haul flights arrive, or combine the fair with meetings in German-speaking Switzerland. With a private transfer you travel without changing in Bern or Lausanne – with luggage and sample cases in the same vehicle.",
      ],
      dates: [
        ["Fair week 2027", "Monday 5 to Sunday 11 April 2027"],
        ["Public days", "Friday 9 to Sunday 11 April 2027"],
        ["Venue", "Palexpo, Grand-Saconnex (next to Geneva Airport), and central Geneva"],
      ],
      venue: "Palexpo Geneva",
      transfer: [
        "It is around 266 km from Zurich Airport to Geneva via the A1; the drive takes about 3 hours. Palexpo is right next to Geneva Airport, and the city-centre hotels are a few minutes away.",
        "For appointments during fair week – between Palexpo, hotel, boutiques and evening events – we recommend our hourly chauffeur service. For teams and retailer groups we provide several vehicles.",
      ],
      tips: [
        "Geneva hotels sell out early in fair week – with a driver you can also stay in Lausanne or on Lake Geneva.",
        "Allow extra time for the approach to Palexpo on the public days.",
        "For sample cases and lots of luggage the Mercedes V-Class is ideal.",
        "Tickets for the public days are only sold by the organiser (watchesandwonders.com).",
      ],
      faq: [
        ["When is Watches and Wonders 2027?", "From Monday 5 to Sunday 11 April 2027 in Geneva. The Salon is open to the public from Friday 9 to Sunday 11 April."],
        ["How long is the drive from Zurich Airport to Geneva?", "Around 3 hours for about 266 km, depending on traffic along Lake Geneva."],
        ["Do you drive straight to Palexpo?", "Yes, we drive you to Palexpo, your hotel in Geneva or any other address in the region."],
        ["Can I book a driver for the whole fair week?", "Yes, with our hourly chauffeur service, including over several days. Send us your schedule for a quote."],
      ],
    },
  },

  // ───────────────────────── Zermatt Unplugged ─────────────────────────
  {
    slug: "zermatt-unplugged-transfer",
    name: "Zermatt Unplugged",
    card: "zermatt-unplugged",
    year: 2027,
    start: "2027-04-06",
    end: "2027-04-10",
    bookTo: "Zermatt",
    routeKey: R("zermatt"),
    calcTo: "Zermatt",
    img: "/gallery/4.jpg",
    related: [R("zermatt"), R("saas-fee"), R("verbier")],
    guides: ["zermatt-transfer-flughafen-zuerich-taesch-autofrei"],
    de: {
      h1: "Zermatt Unplugged 2027: Transfer ab Flughafen Zürich",
      title: "Zermatt Unplugged 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach Täsch zu Zermatt Unplugged 2027 (6.–10. April), weiter mit dem Shuttlezug ins autofreie Zermatt. Festpreis pro Fahrzeug.",
      teaser: "Zermatt Unplugged findet vom 6. bis 10. April 2027 statt. Wir fahren Sie vom Flughafen Zürich bis zum Matterhorn Terminal Täsch – von dort bringt Sie der Shuttlezug in wenigen Minuten ins autofreie Zermatt.",
      intro: [
        "Fünf Tage, über 130 Konzerte auf 17 Bühnen und das Matterhorn als Kulisse: Seit 2007 verbindet Zermatt Unplugged akustische Musik mit Frühlingsschnee. Gespielt wird im Hauptzelt, in Bars, Hotels und auf dem Berg.",
        "Zermatt selbst ist autofrei. Unsere Fahrt endet deshalb am Matterhorn Terminal in Täsch; dort steigen Sie mit Ihrem Gepäck direkt in den Shuttlezug nach Zermatt um. So reisen Sie ohne Umsteigen in Bern, Visp und Brig.",
      ],
      dates: [
        ["Festival 2027", "Dienstag, 6. bis Samstag, 10. April 2027"],
        ["Hauptbühne", "Zeltbühne, Bodmenstrasse 14, Zermatt"],
        ["Tickets", "beim Festival (zermatt-unplugged.ch)"],
      ],
      venue: "Zermatt",
      transfer: [
        "Vom Flughafen Zürich nach Täsch rechnen wir rund 3½ Stunden – über Bern und den Autoverlad durch den Lötschberg nach Visp und weiter ins Mattertal. Ab Täsch fährt der Shuttlezug in rund 12 Minuten nach Zermatt.",
        "Für die Rückfahrt holen wir Sie am Terminal in Täsch ab. Planen Sie dafür etwas Reserve für die Bahnfahrt von Zermatt nach Täsch ein.",
      ],
      tips: [
        "Am Terminal Täsch stehen Gepäckwagen bereit; viele Hotels in Zermatt holen Gäste am Bahnhof mit Elektrotaxis ab.",
        "Ostern fällt 2027 kurz vor das Festival – buchen Sie Ihren Transfer frühzeitig.",
        "Für Gruppen mit Ski und Gepäck empfiehlt sich die Mercedes V-Klasse.",
        "Planen Sie die Rückfahrt nach dem letzten Konzert lieber für den nächsten Morgen.",
      ],
      faq: [
        ["Wann findet Zermatt Unplugged 2027 statt?", "Von Dienstag, 6. bis Samstag, 10. April 2027 in Zermatt."],
        ["Kann man mit dem Auto nach Zermatt fahren?", "Nein, Zermatt ist autofrei. Wir fahren Sie bis Täsch; von dort fährt der Shuttlezug in rund 12 Minuten nach Zermatt."],
        ["Wie lange dauert der Transfer vom Flughafen Zürich nach Täsch?", "Rund 3½ Stunden über Bern und den Lötschberg, je nach Verkehr und Wartezeit beim Autoverlad."],
        ["Holen Sie uns für die Rückfahrt wieder ab?", "Ja, am Matterhorn Terminal in Täsch. Buchen Sie die Rückfahrt einfach als zweite Fahrt mit Täsch als Abholort."],
      ],
    },
    en: {
      h1: "Zermatt Unplugged 2027: transfer from Zurich Airport",
      title: "Zermatt Unplugged 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to Täsch for Zermatt Unplugged 2027 (6–10 April), then the shuttle train into car-free Zermatt. Fixed price per vehicle.",
      teaser: "Zermatt Unplugged takes place from 6 to 10 April 2027. We drive you from Zurich Airport to the Matterhorn Terminal Täsch – from there the shuttle train takes you into car-free Zermatt in a few minutes.",
      intro: [
        "Five days, more than 130 concerts on 17 stages and the Matterhorn as backdrop: since 2007 Zermatt Unplugged has combined acoustic music with spring snow. Concerts take place in the main tent, in bars, hotels and up on the mountain.",
        "Zermatt itself is car-free, so our ride ends at the Matterhorn Terminal in Täsch, where you board the shuttle train to Zermatt with your luggage. That way you travel without changing in Bern, Visp and Brig.",
      ],
      dates: [
        ["Festival 2027", "Tuesday 6 to Saturday 10 April 2027"],
        ["Main stage", "Zeltbühne, Bodmenstrasse 14, Zermatt"],
        ["Tickets", "from the festival (zermatt-unplugged.ch)"],
      ],
      venue: "Zermatt",
      transfer: [
        "From Zurich Airport to Täsch we allow around 3½ hours – via Bern and the car train through the Lötschberg to Visp and on into the Matter valley. From Täsch the shuttle train reaches Zermatt in about 12 minutes.",
        "For the return we collect you at the terminal in Täsch. Allow a little extra time for the train from Zermatt to Täsch.",
      ],
      tips: [
        "Luggage trolleys are available at Täsch terminal; many Zermatt hotels collect guests at the station by electric taxi.",
        "Easter 2027 falls shortly before the festival – book your transfer early.",
        "For groups with skis and luggage the Mercedes V-Class is ideal.",
        "Plan the return trip for the morning after the last concert.",
      ],
      faq: [
        ["When is Zermatt Unplugged 2027?", "From Tuesday 6 to Saturday 10 April 2027 in Zermatt."],
        ["Can you drive to Zermatt?", "No, Zermatt is car-free. We drive you to Täsch; from there the shuttle train reaches Zermatt in about 12 minutes."],
        ["How long is the transfer from Zurich Airport to Täsch?", "Around 3½ hours via Bern and the Lötschberg, depending on traffic and waiting time at the car train."],
        ["Do you collect us for the return trip?", "Yes, at the Matterhorn Terminal in Täsch. Simply book the return as a second ride with Täsch as pickup."],
      ],
    },
  },

  // ───────────────────────── Montreux Jazz ─────────────────────────
  {
    slug: "montreux-jazz-festival-transfer",
    name: "Montreux Jazz Festival",
    card: "montreux-jazz",
    year: 2027,
    start: "2027-07-02",
    end: "2027-07-17",
    bookTo: "Montreux",
    routeKey: R("montreux"),
    calcTo: "Montreux",
    img: "/gallery/7.jpg",
    related: [R("montreux"), R("lausanne"), R("geneva")],
    guides: [],
    de: {
      h1: "Montreux Jazz Festival 2027: Transfer ab Flughafen Zürich",
      title: "Montreux Jazz Festival 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach Montreux zum Montreux Jazz Festival 2027 (2.–17. Juli). Mercedes E-, V- oder S-Klasse zum Festpreis, bis vors Hotel.",
      teaser: "Das 61. Montreux Jazz Festival findet vom 2. bis 17. Juli 2027 am Ufer des Genfersees statt. Wir bringen Sie vom Flughafen Zürich direkt nach Montreux – ohne Umsteigen und ohne Parkplatzsuche.",
      intro: [
        "1967 von Claude Nobs gegründet, ist das Montreux Jazz Festival heute eines der bekanntesten Musikfestivals der Welt. Rund 250'000 Besucherinnen und Besucher kommen jedes Jahr – zu den Konzerten im Montreux Music & Convention Centre und zu den vielen Gratisbühnen an den Quais.",
        "Während der zwei Festivalwochen sind Parkplätze in Montreux knapp und die Züge voll. Mit einem privaten Transfer kommen Sie entspannt an: Ihr Chauffeur holt Sie am Flughafen Zürich ab und fährt Sie bis vor Ihr Hotel an der Riviera.",
      ],
      dates: [
        ["Festival 2027", "Freitag, 2. bis Samstag, 17. Juli 2027"],
        ["Hauptspielorte", "Montreux Music & Convention Centre (2m2c), Avenue Claude Nobs 5, und die Quais"],
        ["Tickets", "beim Festival (montreuxjazzfestival.com)"],
      ],
      venue: "Montreux, 2m2c",
      transfer: [
        "Vom Flughafen Zürich nach Montreux sind es rund 244 km über Bern und Vevey; die Fahrt dauert etwa 2 Stunden 40 Minuten. Wir fahren Sie zu Ihrem Hotel in Montreux, Vevey oder an der ganzen Riviera.",
        "Für Konzertabende bietet sich unser stundenweiser Chauffeurservice an: Der Fahrer bringt Sie zum Konzert und holt Sie danach wieder ab – auch spätabends.",
      ],
      tips: [
        "Hotels an der Riviera sind während des Festivals früh ausgebucht – auch Lausanne liegt mit Fahrer nahe.",
        "Viele Konzerte enden spät: Planen Sie die Rückfahrt zum Flughafen erst am nächsten Tag.",
        "Für Gruppen bietet die Mercedes V-Klasse bis zu sieben Plätze.",
        "Die Gratisbühnen an den Quais brauchen kein Ticket – ideal für einen zusätzlichen Abend.",
      ],
      faq: [
        ["Wann findet das Montreux Jazz Festival 2027 statt?", "Vom Freitag, 2. bis Samstag, 17. Juli 2027 – es ist die 61. Ausgabe."],
        ["Wie lange dauert die Fahrt vom Flughafen Zürich nach Montreux?", "Rund 2 Stunden 40 Minuten für etwa 244 km, je nach Verkehr."],
        ["Holen Sie uns nach dem Konzert ab?", "Ja, mit unserem stundenweisen Chauffeurservice oder als Einzelfahrt zur vereinbarten Zeit."],
        ["Fahren Sie auch nach Vevey oder Lausanne?", "Ja, zu jeder Adresse am Genfersee zum Kilometerpreis der jeweiligen Strecke."],
      ],
    },
    en: {
      h1: "Montreux Jazz Festival 2027: transfer from Zurich Airport",
      title: "Montreux Jazz Festival 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to Montreux for the Montreux Jazz Festival 2027 (2–17 July). Mercedes E, V or S-Class at a fixed price, to your hotel.",
      teaser: "The 61st Montreux Jazz Festival takes place on the shores of Lake Geneva from 2 to 17 July 2027. We drive you from Zurich Airport straight to Montreux – no changes, no hunting for parking.",
      intro: [
        "Founded by Claude Nobs in 1967, the Montreux Jazz Festival is today one of the world's best-known music festivals. Around 250,000 visitors come every year – for concerts at the Montreux Music & Convention Centre and the many free stages along the quays.",
        "During the two festival weeks, parking in Montreux is scarce and trains are full. With a private transfer you arrive relaxed: your chauffeur collects you at Zurich Airport and drives you to your hotel on the Riviera.",
      ],
      dates: [
        ["Festival 2027", "Friday 2 to Saturday 17 July 2027"],
        ["Main venues", "Montreux Music & Convention Centre (2m2c), Avenue Claude Nobs 5, and the quays"],
        ["Tickets", "from the festival (montreuxjazzfestival.com)"],
      ],
      venue: "Montreux, 2m2c",
      transfer: [
        "It is around 244 km from Zurich Airport to Montreux via Bern and Vevey; the drive takes about 2 hours 40 minutes. We drive you to your hotel in Montreux, Vevey or anywhere on the Riviera.",
        "For concert evenings our hourly chauffeur service is ideal: the driver takes you to the concert and picks you up afterwards – late at night too.",
      ],
      tips: [
        "Riviera hotels sell out early during the festival – with a driver, Lausanne is close too.",
        "Many concerts end late: plan the airport run for the next day.",
        "For groups the Mercedes V-Class seats up to seven.",
        "The free stages on the quays need no ticket – ideal for an extra evening.",
      ],
      faq: [
        ["When is the Montreux Jazz Festival 2027?", "From Friday 2 to Saturday 17 July 2027 – it is the 61st edition."],
        ["How long is the drive from Zurich Airport to Montreux?", "Around 2 hours 40 minutes for about 244 km, depending on traffic."],
        ["Do you pick us up after the concert?", "Yes, with our hourly chauffeur service or as a single ride at the agreed time."],
        ["Do you also drive to Vevey or Lausanne?", "Yes, to any address on Lake Geneva at the kilometre price for that route."],
      ],
    },
  },

  // ───────────────────────── Omega European Masters ─────────────────────────
  {
    slug: "omega-european-masters-transfer",
    name: "Omega European Masters",
    card: "omega-masters",
    year: 2027,
    start: "2027-09-02",
    end: "2027-09-05",
    bookTo: "Crans-Montana",
    routeKey: R("crans-montana"),
    calcTo: "Crans-Montana",
    img: "/gallery/16.jpg",
    related: [R("crans-montana"), R("sion"), R("leukerbad")],
    guides: [],
    de: {
      h1: "Omega European Masters 2027: Transfer ab Flughafen Zürich",
      title: "Omega European Masters 2027 Transfer ab Zürich",
      description: "Transfer vom Flughafen Zürich nach Crans-Montana zum Omega European Masters 2027 (2.–5. September). Golfgepäck inklusive, Mercedes E-, V- oder S-Klasse.",
      teaser: "Das Omega European Masters findet vom 2. bis 5. September 2027 im Golf-Club Crans-sur-Sierre statt. Wir fahren Sie und Ihr Golfgepäck vom Flughafen Zürich direkt nach Crans-Montana.",
      intro: [
        "Seit Jahrzehnten trifft sich die European Tour im Spätsommer auf dem Sonnenplateau von Crans-Montana. Vier Turniertage, ein Pro-Am und das «Matterhorn Village» machen das Omega European Masters zu einem der stimmungsvollsten Golfturniere Europas – mit Blick vom Matterhorn bis zum Mont Blanc.",
        "Golfbags passen nicht in jeden Zug ohne Umsteigen – in unsere Fahrzeuge schon. Ihr Chauffeur holt Sie am Flughafen Zürich ab und bringt Sie bis vor Ihr Hotel oder direkt zum Golfplatz.",
      ],
      dates: [
        ["Turnier 2027", "Donnerstag, 2. bis Sonntag, 5. September 2027"],
        ["Ort", "Golf-Club Crans-sur-Sierre, Rue du Prado 20, Crans-Montana"],
        ["Tickets", "beim Veranstalter (omegaeuropeanmasters.com)"],
      ],
      venue: "Golf-Club Crans-sur-Sierre",
      transfer: [
        "Je nach Verkehrslage fährt Ihr Chauffeur über Lausanne und das Rhonetal oder nimmt den Autoverlad durch den Lötschberg; ab Sierre geht es hinauf aufs Plateau. Rechnen Sie mit rund 3 bis 3½ Stunden.",
        "Golfbags reisen kostenlos mit. Für Gruppen mit mehreren Bags empfehlen wir die Mercedes V-Klasse; für Wege zwischen Hotel, Golfplatz und Abendanlässen den stundenweisen Chauffeurservice.",
      ],
      tips: [
        "Hotels in Crans-Montana sind in der Turnierwoche schnell ausgebucht – buchen Sie Unterkunft und Transfer früh.",
        "Melden Sie die Anzahl Golfbags bei der Buchung an.",
        "Der Turniersonntag ist der Hauptreisetag: Planen Sie die Rückfahrt zum Flughafen eher für Montag.",
        "Für Repräsentationsfahrten bietet sich die Mercedes S-Klasse an.",
      ],
      faq: [
        ["Wann findet das Omega European Masters 2027 statt?", "Von Donnerstag, 2. bis Sonntag, 5. September 2027 im Golf-Club Crans-sur-Sierre in Crans-Montana."],
        ["Wie lange dauert der Transfer vom Flughafen Zürich nach Crans-Montana?", "Rund 3 bis 3½ Stunden, je nach Route über Lausanne oder den Lötschberg und nach Verkehr."],
        ["Kann ich meine Golfausrüstung mitnehmen?", "Ja, Golfbags reisen kostenlos mit. Für mehrere Bags wählen Sie die V-Klasse."],
        ["Fahren Sie direkt zum Golfplatz?", "Ja, zum Golf-Club Crans-sur-Sierre oder zu jeder Adresse in Crans-Montana."],
      ],
    },
    en: {
      h1: "Omega European Masters 2027: transfer from Zurich Airport",
      title: "Omega European Masters 2027 Transfer from Zurich",
      description: "Transfer from Zurich Airport to Crans-Montana for the Omega European Masters 2027 (2–5 September). Golf bags included, Mercedes E, V or S-Class.",
      teaser: "The Omega European Masters takes place at Golf-Club Crans-sur-Sierre from 2 to 5 September 2027. We drive you and your golf bags from Zurich Airport straight to Crans-Montana.",
      intro: [
        "For decades the European Tour has met in late summer on the sunny plateau of Crans-Montana. Four tournament days, a Pro-Am and the 'Matterhorn Village' make the Omega European Masters one of Europe's most atmospheric golf events – with views from the Matterhorn to Mont Blanc.",
        "Golf bags don't fit on every train without changes – but they fit in our vehicles. Your chauffeur collects you at Zurich Airport and brings you to your hotel or straight to the course.",
      ],
      dates: [
        ["Tournament 2027", "Thursday 2 to Sunday 5 September 2027"],
        ["Venue", "Golf-Club Crans-sur-Sierre, Rue du Prado 20, Crans-Montana"],
        ["Tickets", "from the organiser (omegaeuropeanmasters.com)"],
      ],
      venue: "Golf-Club Crans-sur-Sierre",
      transfer: [
        "Depending on traffic your chauffeur drives via Lausanne and the Rhône valley or takes the car train through the Lötschberg; from Sierre the road climbs to the plateau. Allow around 3 to 3½ hours.",
        "Golf bags travel free. For groups with several bags we recommend the Mercedes V-Class, and for trips between hotel, course and evening events our hourly chauffeur service.",
      ],
      tips: [
        "Crans-Montana hotels sell out fast in tournament week – book accommodation and transfer early.",
        "Tell us the number of golf bags when you book.",
        "Tournament Sunday is the main travel day: plan the airport run for Monday if you can.",
        "The Mercedes S-Class suits representative trips.",
      ],
      faq: [
        ["When is the Omega European Masters 2027?", "From Thursday 2 to Sunday 5 September 2027 at Golf-Club Crans-sur-Sierre in Crans-Montana."],
        ["How long is the transfer from Zurich Airport to Crans-Montana?", "Around 3 to 3½ hours, depending on the route via Lausanne or the Lötschberg and on traffic."],
        ["Can I bring my golf equipment?", "Yes, golf bags travel free. For several bags choose the V-Class."],
        ["Do you drive straight to the golf course?", "Yes, to Golf-Club Crans-sur-Sierre or any address in Crans-Montana."],
      ],
    },
  },
];

export const findEventPage = (slug: string) => eventPages.find((e) => e.slug === slug);
/** Liste kartı → sayfa */
export const eventPageForCard = (card: string) => eventPages.find((e) => e.card === card);
