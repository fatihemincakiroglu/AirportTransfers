// ─────────────────────────────────────────────────────────────
//  ALP ROTALARI — DE/EN SEO metinleri (routeDataAlpine.ts ile aynı 36 rota)
//  Yapı mevcut routeContent ile aynı. Fiyat/süre/km elle yazılmaz: {PRICE}, {DUR}, {KM}
//  yer tutucuları routeContent.getRouteContent içinde config'ten doldurulur.
//  İlk iki SSS (süre, fiyat) her rota için aynı kalıptan üretilir; diğer ikisi rotaya özeldir.
// ─────────────────────────────────────────────────────────────
import type { RouteContent } from "./routeContent";
import type { RouteMeta } from "./routeMeta";

type Side = {
  name: string;          // metinde geçen ad
  via: string;           // süre cevabındaki güzergâh açıklaması
  intro: [string, string];
  about: string;
  faq: [string, string][]; // rotaya özel 2 soru
  meta: string;          // meta açıklama (120–160 karakter)
};
type Entry = { slug: string; de: Side; en: Side };

const E: Entry[] = [
  // ───────────── Graubünden ─────────────
  {
    slug: "zurich-airport-to-klosters",
    de: {
      name: "Klosters", via: "über die A3 bis Landquart und durch das Prättigau",
      intro: [
        "Vom Gate direkt ins Prättigau: Unser privater Transfer bringt Sie in rund {DUR} vom Flughafen Zürich nach Klosters – über die A3 entlang des Walensees und ab Landquart durch das Prättigau. Ihr Chauffeur erwartet Sie mit Namensschild in der Ankunftshalle und lädt Ski- und Golfgepäck für Sie ein.",
        "Klosters ist ruhiger als das benachbarte Davos und bei Familien wie bei Stammgästen beliebt. Wir fahren Sie direkt vor Ihr Chalet, Hotel oder zur Talstation der Gotschna- oder Madrisabahn – zum Festpreis pro Fahrzeug, rund um die Uhr.",
      ],
      about: "Das Dorf am Eingang zum Parsenn-Skigebiet ist seit Jahrzehnten Rückzugsort internationaler Gäste. Über die Gotschnabahn erreichen Sie das gemeinsame Skigebiet mit Davos, die Madrisa ist ideal für Familien; im Sommer locken Wanderwege und der Golfplatz im Talboden.",
      faq: [
        ["Fahren Sie auch weiter nach Davos oder ins Unterengadin?", "Ja. Davos liegt rund 20 Minuten weiter; ins Unterengadin fahren wir über den Flüelapass oder mit dem Autoverlad Vereina ab Klosters Selfranga."],
        ["Können Sie direkt zur Gotschnabahn fahren?", "Gerne – zur Talstation Gotschna, zur Madrisabahn in Klosters Dorf oder zu jeder anderen Adresse im Ort."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Klosters in rund {DUR}, bis vor Chalet oder Hotel. Festpreis, Skigepäck gratis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Klosters", via: "via the A3 to Landquart and through the Prättigau valley",
      intro: [
        "From the gate straight into the Prättigau: our private transfer takes you from Zurich Airport to Klosters in around {DUR} – along Lake Walen on the A3 and from Landquart up through the Prättigau valley. Your chauffeur meets you with a name sign in arrivals and loads your ski or golf luggage.",
        "Klosters is quieter than neighbouring Davos and loved by families and loyal regulars alike. We drop you right at your chalet, hotel or the Gotschna or Madrisa valley station – at a fixed price per vehicle, around the clock.",
      ],
      about: "The village at the gateway to the Parsenn ski area has been a retreat for international guests for decades. The Gotschna cable car links you to the ski area shared with Davos, Madrisa is ideal for families, and in summer hiking trails and the valley golf course beckon.",
      faq: [
        ["Do you also continue to Davos or the Lower Engadine?", "Yes. Davos is about 20 minutes further on; to the Lower Engadine we drive over the Flüela Pass or use the Vereina car train from Klosters Selfranga."],
        ["Can you drop us at the Gotschna cable car?", "Of course – at the Gotschna valley station, the Madrisa lift in Klosters Dorf or any other address in the village."],
      ],
      meta: "Private transfer from Zürich Airport to Klosters, right to your chalet or hotel. Ski luggage free, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-arosa",
    de: {
      name: "Arosa", via: "über die A3/A13 bis Chur und die kurvenreiche Bergstrasse durch das Schanfigg",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Arosa: zügig über die Autobahn bis Chur, danach auf der berühmten Strasse mit ihren zahllosen Kehren durch das Schanfigg hinauf auf 1'800 Meter. Unsere Chauffeure kennen die Strecke und sind im Winter mit Winterreifen und Erfahrung unterwegs.",
        "Sie steigen am Terminal ein und erst vor Ihrem Hotel wieder aus – ohne Umsteigen in Chur, ohne Koffertragen. Skigepäck und Kindersitze sind im Festpreis pro Fahrzeug inbegriffen.",
      ],
      about: "Arosa liegt am Ende des Schanfigg in einem sonnigen Hochtal. Seit 2014 verbindet die Urdenbahn das Skigebiet mit Lenzerheide zu Arosa Lenzerheide, einem der grössten Skigebiete Graubündens. Bekannt sind auch das Arosa Humorfestival, der Bärenpark und der Obersee mitten im Ort.",
      faq: [
        ["Ist die Strasse nach Arosa im Winter befahrbar?", "Ja, die Strasse ab Chur wird ganzjährig geräumt. Bei starkem Schneefall kann die Fahrt etwas länger dauern; wir planen das ein und informieren Sie bei Bedarf."],
        ["Können wir in Chur einen Zwischenstopp machen?", "Kurze Stopps, etwa für Einkäufe, sind nach Absprache möglich. Geben Sie den Wunsch einfach bei der Buchung an."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Arosa ohne Umsteigen in Chur, bis vors Hotel. Festpreis, Winterflotte, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Arosa", via: "via the A3/A13 to Chur and the winding mountain road through the Schanfigg valley",
      intro: [
        "The transfer from Zurich Airport to Arosa takes around {DUR}: swiftly along the motorway to Chur, then up the famous road with its countless hairpins through the Schanfigg valley to 1,800 m. Our chauffeurs know the route well and drive with winter tyres and experience in the cold season.",
        "You get in at the terminal and out at your hotel – no change in Chur, no hauling suitcases. Ski luggage and child seats are included in the fixed price per vehicle.",
      ],
      about: "Arosa sits at the end of the Schanfigg valley in a sunny high basin. Since 2014 the Urden cable car has linked it with Lenzerheide to form Arosa Lenzerheide, one of Graubünden's largest ski areas. The village is also known for its humour festival, its bear sanctuary and the Obersee lake right in the centre.",
      faq: [
        ["Is the road to Arosa open in winter?", "Yes, the road from Chur is cleared all year round. In heavy snowfall the drive can take a little longer; we plan for this and keep you informed if needed."],
        ["Can we make a stop in Chur?", "Short stops, for shopping for example, are possible by arrangement. Just mention it when you book."],
      ],
      meta: "Private transfer from Zürich Airport to Arosa with no change in Chur, right to your hotel. Winter-ready fleet, ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-lenzerheide",
    de: {
      name: "Lenzerheide", via: "über die A3/A13 bis Chur und hinauf über Churwalden",
      intro: [
        "In rund {DUR} sind Sie vom Flughafen Zürich in Lenzerheide: über die Autobahn bis Chur und dann über Churwalden hinauf auf die Passhöhe zwischen Rothorn und Piz Scalottas. Ihr Chauffeur holt Sie in der Ankunftshalle ab und fährt Sie direkt zu Hotel, Ferienwohnung oder Talstation.",
        "Lenzerheide ist eines der beliebtesten Familienziele Graubündens – mit entsprechend viel Gepäck. Unsere Mercedes V-Klasse bietet Platz für bis zu sieben Personen samt Ski und Kinderwagen, zum Festpreis pro Fahrzeug.",
      ],
      about: "Der Ferienort am Heidsee gehört zum Skigebiet Arosa Lenzerheide und ist regelmässig Austragungsort von Weltcuprennen im Ski alpin, Biathlon und Mountainbike. Im Sommer laden der Heidsee, der Bikepark und die Wanderwege rund um das Rothorn ein.",
      faq: [
        ["Fahren Sie auch nach Valbella oder Churwalden?", "Ja, Valbella, Churwalden, Parpan und Lantsch/Lenz erreichen wir zum entsprechenden Kilometerpreis – die genaue Adresse geben Sie bei der Buchung an."],
        ["Passen Ski und Kinderwagen ins Fahrzeug?", "Ja. Skitaschen sind kostenlos (max. 4 pro Fahrzeug); für Familien mit viel Gepäck empfehlen wir die V-Klasse."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Lenzerheide in rund {DUR}. Festpreis, bis 7 Personen, Ski und Kindersitze gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Lenzerheide", via: "via the A3/A13 to Chur and up through Churwalden",
      intro: [
        "You reach Lenzerheide from Zurich Airport in around {DUR}: along the motorway to Chur, then up through Churwalden to the high pass between the Rothorn and Piz Scalottas. Your chauffeur collects you in arrivals and drives you straight to your hotel, holiday flat or valley station.",
        "Lenzerheide is one of Graubünden's favourite family destinations – with luggage to match. Our Mercedes V-Class seats up to seven people plus skis and buggies, at a fixed price per vehicle.",
      ],
      about: "The resort by the Heidsee lake is part of the Arosa Lenzerheide ski area and regularly hosts World Cup races in alpine skiing, biathlon and mountain biking. In summer the lake, the bike park and the trails around the Rothorn draw visitors.",
      faq: [
        ["Do you also drive to Valbella or Churwalden?", "Yes, Valbella, Churwalden, Parpan and Lantsch/Lenz are all served at the corresponding kilometre price – just enter the exact address when booking."],
        ["Will skis and a buggy fit in the car?", "Yes. Ski bags are free (max. 4 per vehicle); for families with lots of luggage we recommend the V-Class."],
      ],
      meta: "Private transfer from Zürich Airport to Lenzerheide. Up to 7 passengers, skis and child seats free, fixed price per vehicle. Book your ride online.",
    },
  },
  {
    slug: "zurich-airport-to-laax",
    de: {
      name: "Laax", via: "über die A3/A13 bis Reichenau und hinauf über Flims",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Laax – über die Autobahn bis Reichenau und dann hinauf über Flims ins Herz der Surselva. Ihr Chauffeur setzt Sie direkt bei der Talstation in Laax Murschetg, beim rocksresort oder an Ihrer Unterkunft ab.",
        "Laax zieht Freestyler, Familien und Geniesser gleichermassen an. Board- und Skitaschen reisen kostenlos mit; für Gruppen steht die Mercedes V-Klasse mit bis zu sieben Plätzen bereit.",
      ],
      about: "Flims Laax Falera bildet eines der grössten Skigebiete der Schweiz und ist für seine Snowparks und die Halfpipe international bekannt. Im Sommer locken der Caumasee und der Crestasee, Biketrails und die Rheinschlucht Ruinaulta – der «Swiss Grand Canyon».",
      faq: [
        ["Halten Sie direkt in Laax Murschetg?", "Ja, wir fahren bis zur Talstation in Murschetg, zum rocksresort oder zu jeder Adresse in Laax, Falera oder Flims."],
        ["Nehmen Sie Snowboards und Sportausrüstung mit?", "Ja, Ski- und Snowboardtaschen sind kostenlos (max. 4 pro Fahrzeug). Für Bikes sprechen Sie uns bitte vorab an."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Laax bis zur Talstation oder ins Hotel. Festpreis, Snowboard- und Skitaschen gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Laax", via: "via the A3/A13 to Reichenau and up through Flims",
      intro: [
        "The transfer from Zurich Airport to Laax takes around {DUR} – along the motorway to Reichenau, then up through Flims into the heart of the Surselva. Your chauffeur drops you right at the Laax Murschetg valley station, the rocksresort or your accommodation.",
        "Laax attracts freestylers, families and connoisseurs alike. Board and ski bags travel free of charge, and for groups the Mercedes V-Class offers up to seven seats.",
      ],
      about: "Flims Laax Falera is one of Switzerland's largest ski areas and internationally known for its snow parks and halfpipe. In summer the Cauma and Cresta lakes, bike trails and the Ruinaulta Rhine gorge – the 'Swiss Grand Canyon' – draw visitors.",
      faq: [
        ["Do you stop right at Laax Murschetg?", "Yes, we drive to the Murschetg valley station, the rocksresort or any address in Laax, Falera or Flims."],
        ["Do you carry snowboards and sports gear?", "Yes, ski and snowboard bags are free (max. 4 per vehicle). For bikes, please contact us in advance."],
      ],
      meta: "Private transfer from Zürich Airport to Laax, to the valley station or your hotel. Snowboard and ski bags free, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-flims",
    de: {
      name: "Flims", via: "über die A3/A13 bis Reichenau und hinauf nach Flims",
      intro: [
        "In rund {DUR} bringt Sie unser Chauffeurservice vom Flughafen Zürich nach Flims – über die Autobahn bis Reichenau und dann hinauf auf die Sonnenterrasse über der Rheinschlucht. Ob Flims Dorf oder Flims Waldhaus: Wir fahren bis vor Ihre Tür.",
        "Mit Flugverfolgung, Meet & Greet und Festpreis pro Fahrzeug beginnt Ihr Aufenthalt entspannt – ob Skiwoche im Winter oder Wanderferien am Caumasee.",
      ],
      about: "Flims ist Teil des Skigebiets Flims Laax Falera. Bekannt ist der Ort für den türkisblauen Caumasee im Wald, die Rheinschlucht Ruinaulta und die Tektonikarena Sardona, die zum UNESCO-Welterbe gehört. Waldhaus mit seinen historischen Grandhotels ist seit über hundert Jahren ein Ferienort.",
      faq: [
        ["Fahren Sie nach Flims Dorf und Flims Waldhaus?", "Ja, beide Ortsteile sowie Fidaz und alle Hotels im Gebiet erreichen wir direkt."],
        ["Lohnt sich der Transfer auch im Sommer?", "Ja – viele Gäste kommen im Sommer zum Wandern und Biken. Der Festpreis gilt ganzjährig, Fahrräder bitte vorab anmelden."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Flims Dorf oder Waldhaus in rund {DUR}. Festpreis, Meet & Greet, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Flims", via: "via the A3/A13 to Reichenau and up to Flims",
      intro: [
        "Our chauffeur service takes you from Zurich Airport to Flims in around {DUR} – along the motorway to Reichenau, then up onto the sunny terrace above the Rhine gorge. Whether Flims Dorf or Flims Waldhaus, we drive you to your door.",
        "With flight tracking, meet & greet and a fixed price per vehicle, your stay starts relaxed – whether it's a ski week in winter or a hiking holiday by Lake Cauma.",
      ],
      about: "Flims is part of the Flims Laax Falera ski area. The village is known for the turquoise Caumasee lake in the forest, the Ruinaulta Rhine gorge and the Sardona Tectonic Arena, a UNESCO World Heritage site. Waldhaus, with its historic grand hotels, has been a resort for more than a century.",
      faq: [
        ["Do you drive to both Flims Dorf and Flims Waldhaus?", "Yes, we serve both parts of the village as well as Fidaz and every hotel in the area directly."],
        ["Is the transfer worthwhile in summer too?", "Yes – many guests come in summer for hiking and biking. The fixed price applies all year; please register bikes in advance."],
      ],
      meta: "Private transfer from Zürich Airport to Flims Dorf or Waldhaus. Meet & greet, ski luggage free, fixed price per vehicle. Book your ride online.",
    },
  },
  {
    slug: "zurich-airport-to-pontresina",
    de: {
      name: "Pontresina", via: "über Chur und den Julierpass via St. Moritz",
      intro: [
        "Rund {DUR} dauert die Fahrt vom Flughafen Zürich nach Pontresina – über Chur, den Julierpass und St. Moritz ins Oberengadin. Unsere Chauffeure fahren die Passstrasse ganzjährig und kennen die Verhältnisse im Winter.",
        "Pontresina ist Ausgangspunkt für Bernina, Diavolezza und Morteratsch. Wir bringen Sie und Ihr Gepäck direkt vor Ihr Hotel – zum Festpreis pro Fahrzeug, ohne Umsteigen.",
      ],
      about: "Das Bergsteigerdorf am Fuss der Berninagruppe liegt auf 1'800 Metern. Von hier führen Wege zum Morteratschgletscher, die Bahn zur Diavolezza und der Bernina Express über den Berninapass. Im Winter locken Langlaufloipen, im Sommer Hochtouren und das Val Roseg.",
      faq: [
        ["Ist der Julierpass im Winter offen?", "Ja, der Julierpass wird ganzjährig offen gehalten. Bei sehr starkem Schneefall kann es zu Verzögerungen kommen; ausnahmsweise fahren wir über den Autoverlad Albula oder Vereina."],
        ["Bringen Sie uns auch zur Diavolezza-Talstation?", "Ja, zur Diavolezza, zum Morteratsch oder zu jeder Adresse in Pontresina und im Oberengadin."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Pontresina über den Julierpass, bis vors Hotel. Festpreis, Winterflotte, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Pontresina", via: "via Chur and the Julier Pass through St. Moritz",
      intro: [
        "The drive from Zurich Airport to Pontresina takes around {DUR} – via Chur, the Julier Pass and St. Moritz into the Upper Engadine. Our chauffeurs drive the pass road all year round and know the winter conditions well.",
        "Pontresina is the base for Bernina, Diavolezza and Morteratsch. We bring you and your luggage straight to your hotel – at a fixed price per vehicle, with no changes.",
      ],
      about: "The mountaineering village at the foot of the Bernina range lies at 1,800 m. Paths lead to the Morteratsch glacier, a cable car climbs to the Diavolezza and the Bernina Express crosses the Bernina Pass. In winter there are cross-country trails, in summer high-alpine tours and the Val Roseg.",
      faq: [
        ["Is the Julier Pass open in winter?", "Yes, the Julier Pass is kept open all year. Very heavy snowfall can cause delays; in exceptional cases we use the Albula or Vereina car train."],
        ["Can you take us to the Diavolezza valley station?", "Yes, to Diavolezza, Morteratsch or any address in Pontresina and the Upper Engadine."],
      ],
      meta: "Private transfer from Zürich Airport to Pontresina over the Julier Pass, right to your hotel. Winter-ready fleet, ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-silvaplana",
    de: {
      name: "Silvaplana", via: "über Chur und den Julierpass",
      intro: [
        "Direkt vom Julierpass hinunter an den See: In rund {DUR} sind Sie vom Flughafen Zürich in Silvaplana. Ihr Chauffeur fährt über Chur und den Julier und setzt Sie an Ihrer Unterkunft am Silvaplanersee ab.",
        "Ob Skiferien am Corvatsch oder Kitesurfen im Sommer: Ihre Ausrüstung reist im selben Fahrzeug, und der Festpreis pro Fahrzeug steht schon bei der Buchung fest.",
      ],
      about: "Silvaplana liegt zwischen Silvaplanersee und Champfèrsee am Fuss des Julierpasses. Der Malojawind macht den See zu einem der bekanntesten Kitesurf- und Windsurfreviere Europas; im Winter erschliesst der Corvatsch Pisten mit Blick über die Engadiner Seenplatte.",
      faq: [
        ["Fahren Sie auch nach Surlej oder Sils?", "Ja, Surlej, Champfèr, Sils und Maloja erreichen wir direkt – geben Sie einfach Ihre Adresse an."],
        ["Kann ich Kitesurf-Ausrüstung mitnehmen?", "Ja, sprechen Sie sperriges Material bitte bei der Buchung an; in der V-Klasse ist dafür in der Regel Platz."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Silvaplana über den Julierpass, bis zur Unterkunft. Festpreis, Ski- und Sportgepäck. Privater Transfer, online buchen.",
    },
    en: {
      name: "Silvaplana", via: "via Chur and the Julier Pass",
      intro: [
        "Straight down from the Julier Pass to the lake: you reach Silvaplana from Zurich Airport in around {DUR}. Your chauffeur drives via Chur and the Julier and drops you at your accommodation on Lake Silvaplana.",
        "Whether it's a ski holiday on the Corvatsch or kitesurfing in summer, your gear travels in the same vehicle, and the fixed price per vehicle is set when you book.",
      ],
      about: "Silvaplana lies between Lake Silvaplana and Lake Champfèr at the foot of the Julier Pass. The Maloja wind makes the lake one of Europe's best-known kitesurfing and windsurfing spots; in winter the Corvatsch offers slopes overlooking the Engadine lakes.",
      faq: [
        ["Do you also drive to Surlej or Sils?", "Yes, we serve Surlej, Champfèr, Sils and Maloja directly – just enter your address."],
        ["Can I bring kitesurfing equipment?", "Yes, please mention bulky gear when booking; there is usually room for it in the V-Class."],
      ],
      meta: "Private transfer from Zürich Airport to Silvaplana over the Julier Pass, to your door. Ski and sports luggage welcome, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-celerina",
    de: {
      name: "Celerina", via: "über Chur, den Julierpass und St. Moritz",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Celerina – über Chur und den Julierpass, vorbei an St. Moritz. Ihr Chauffeur holt Sie in der Ankunftshalle ab und fährt Sie bis vor Hotel oder Chalet.",
        "Celerina ist die ruhigere Alternative zum Nachbarort St. Moritz und dennoch mitten im Skigebiet Corviglia–Marguns. Skigepäck und Kindersitze sind im Festpreis pro Fahrzeug enthalten.",
      ],
      about: "Das Dorf im Oberengadin ist bekannt als Zielort des Olympia Bobrun St. Moritz–Celerina und des legendären Cresta Run. Über die Marguns-Bahn gelangen Sie direkt ins Skigebiet Corviglia; die romanische Kirche San Gian ist ein Wahrzeichen des Engadins.",
      faq: [
        ["Bringen Sie uns zur Talstation Marguns?", "Ja, zur Talstation Marguns oder zu jeder Adresse in Celerina, St. Moritz und Samedan."],
        ["Fahren Sie auch zum Flugplatz Samedan?", "Ja, Fahrten zwischen dem Flughafen Zürich bzw. dem Engadin Airport Samedan und Ihrer Unterkunft sind möglich."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Celerina über den Julierpass, bis vors Hotel. Festpreis, Skigepäck gratis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Celerina", via: "via Chur, the Julier Pass and St. Moritz",
      intro: [
        "The transfer from Zurich Airport to Celerina takes around {DUR} – via Chur and the Julier Pass, past St. Moritz. Your chauffeur meets you in arrivals and drives you right to your hotel or chalet.",
        "Celerina is the quieter alternative to neighbouring St. Moritz, yet sits right in the Corviglia–Marguns ski area. Ski luggage and child seats are included in the fixed price per vehicle.",
      ],
      about: "The Upper Engadine village is known as the finish of the Olympia Bob Run St. Moritz–Celerina and the legendary Cresta Run. The Marguns lift takes you straight into the Corviglia ski area, and the Romanesque church of San Gian is an Engadine landmark.",
      faq: [
        ["Can you drop us at the Marguns valley station?", "Yes, at the Marguns valley station or any address in Celerina, St. Moritz and Samedan."],
        ["Do you also drive to Samedan airfield?", "Yes, journeys between Zurich Airport or Engadin Airport Samedan and your accommodation are possible."],
      ],
      meta: "Private transfer from Zürich Airport to Celerina over the Julier Pass, to your hotel. Ski luggage free, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-scuol",
    de: {
      name: "Scuol", via: "über Landquart und Klosters, je nach Jahreszeit über den Flüelapass oder mit dem Autoverlad Vereina",
      intro: [
        "Ins Unterengadin ohne Umsteigen: Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Scuol. Je nach Jahreszeit und Strassenzustand fährt Ihr Chauffeur über den Flüelapass oder nimmt ab Klosters den Autoverlad durch den Vereinatunnel.",
        "Scuol ist bekannt für sein Thermalbad und die Engadiner Dörfer mit Sgraffito-Häusern. Wir bringen Sie bis vor Ihr Hotel – zum Festpreis pro Fahrzeug, inklusive Gepäck.",
      ],
      about: "Der Hauptort des Unterengadins liegt am Inn, umgeben von Schweizerischem Nationalpark und Lischanagruppe. Das Bogn Engiadina mit seinen Mineralquellen, das Skigebiet Motta Naluns und Dörfer wie Guarda, Ftan und Sent machen die Region zu einem Ganzjahresziel.",
      faq: [
        ["Wie fahren Sie im Winter ins Unterengadin?", "Über den Flüelapass, sofern er offen ist, oder mit dem Autoverlad durch den Vereinatunnel ab Klosters Selfranga – Ihr Chauffeur wählt die zuverlässigste Variante."],
        ["Fahren Sie auch nach Guarda, Ftan oder Sent?", "Ja, alle Orte im Unterengadin erreichen wir direkt. Geben Sie bei der Buchung einfach die genaue Adresse an."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Scuol ins Unterengadin, ohne Umsteigen. Festpreis, Skigepäck gratis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Scuol", via: "via Landquart and Klosters, depending on the season over the Flüela Pass or by the Vereina car train",
      intro: [
        "To the Lower Engadine without changing trains: the transfer from Zurich Airport to Scuol takes around {DUR}. Depending on season and road conditions, your chauffeur drives over the Flüela Pass or takes the car train through the Vereina tunnel from Klosters.",
        "Scuol is known for its thermal baths and Engadine villages with sgraffito-decorated houses. We bring you right to your hotel – at a fixed price per vehicle, luggage included.",
      ],
      about: "The main town of the Lower Engadine lies on the Inn, surrounded by the Swiss National Park and the Lischana range. The Bogn Engiadina spa with its mineral springs, the Motta Naluns ski area and villages such as Guarda, Ftan and Sent make the region a year-round destination.",
      faq: [
        ["How do you reach the Lower Engadine in winter?", "Over the Flüela Pass when it is open, or by the car train through the Vereina tunnel from Klosters Selfranga – your chauffeur picks the most reliable option."],
        ["Do you also drive to Guarda, Ftan or Sent?", "Yes, we reach every village in the Lower Engadine directly. Just enter the exact address when booking."],
      ],
      meta: "Private transfer from Zürich Airport to Scuol in the Lower Engadine, no changes. Ski luggage free, meet & greet, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-savognin",
    de: {
      name: "Savognin", via: "über die A3/A13 bis Chur und die Julierstrasse durch Tiefencastel",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Savognin – über Chur, Tiefencastel und die Julierstrasse ins Surses. Ihr Chauffeur fährt Sie direkt zu Ferienwohnung, Hotel oder Talstation.",
        "Savognin ist ein ruhiges Familienskigebiet mit viel Sonne. Gepäck, Ski und Kindersitze reisen im Festpreis pro Fahrzeug mit – ohne Umsteigen in Chur oder Tiefencastel.",
      ],
      about: "Savognin ist der Hauptort des Surses (Oberhalbstein) im Parc Ela, dem grössten Naturpark der Schweiz. Das Skigebiet ist bei Familien beliebt, im Sommer locken der Lai da Marmorera, Wanderwege und Bikerouten; die barocken Kirchen prägen das Dorfbild.",
      faq: [
        ["Fahren Sie auch nach Bivio oder Marmorera?", "Ja, alle Orte im Surses bis Bivio erreichen wir direkt – zum Kilometerpreis der jeweiligen Adresse."],
        ["Können Sie uns zur Talstation fahren?", "Ja, gerne direkt zur Talstation der Bergbahnen Savognin oder zu Ihrer Unterkunft."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Savognin im Surses, bis vor die Unterkunft. Festpreis, Familienfahrzeuge, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Savognin", via: "via the A3/A13 to Chur and the Julier road through Tiefencastel",
      intro: [
        "The transfer from Zurich Airport to Savognin takes around {DUR} – via Chur, Tiefencastel and the Julier road into the Surses valley. Your chauffeur drives you straight to your holiday flat, hotel or valley station.",
        "Savognin is a quiet, sunny family ski area. Luggage, skis and child seats travel within the fixed price per vehicle – with no change in Chur or Tiefencastel.",
      ],
      about: "Savognin is the main village of the Surses (Oberhalbstein) in Parc Ela, Switzerland's largest nature park. Its ski area is popular with families; in summer the Lai da Marmorera lake, hiking trails and bike routes beckon, and baroque churches shape the village.",
      faq: [
        ["Do you also drive to Bivio or Marmorera?", "Yes, every village in the Surses up to Bivio is served directly – at the kilometre price for that address."],
        ["Can you take us to the valley station?", "Yes, straight to the Savognin mountain railway valley station or to your accommodation."],
      ],
      meta: "Private transfer from Zürich Airport to Savognin in the Surses, to your door. Family vehicles, ski luggage free, fixed price per vehicle. Book online.",
    },
  },
  // ───────────── Bern ─────────────
  {
    slug: "zurich-airport-to-gstaad",
    de: {
      name: "Gstaad", via: "über Bern, Thun und das Simmental",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Gstaad – über Bern und Thun, dann durch das Simmental ins Saanenland. Ihr Chauffeur erwartet Sie in der Ankunftshalle und fährt Sie bis vor Ihr Hotel oder Chalet.",
        "Gstaad steht für diskreten Luxus. Entsprechend legen wir Wert auf gepflegte Fahrzeuge, Pünktlichkeit und Ruhe an Bord – in der E-, V- oder S-Klasse, zum Festpreis pro Fahrzeug.",
      ],
      about: "Das Dorf im Saanenland ist mit seiner autofreien Promenade, den Chalets und Grandhotels wie dem Gstaad Palace einer der exklusivsten Ferienorte der Alpen. Im Sommer finden das Menuhin Festival und das Tennisturnier statt, im Winter verbinden Bergbahnen die Skigebiete rund um Gstaad und Glacier 3000.",
      faq: [
        ["Fahren Sie direkt zum Gstaad Palace und zu Chalets?", "Ja, zu jedem Hotel und Privatchalet in Gstaad, Saanen, Schönried und Saanenmöser – auch über Privatstrassen, sofern zufahrbar."],
        ["Bieten Sie Fahrzeuge der Premium Class an?", "Ja, die Mercedes S-Klasse ist für bis zu drei Gäste buchbar; für Familien und Gruppen empfehlen wir die V-Klasse mit bis zu sieben Plätzen."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Gstaad, bis vors Hotel oder Chalet. Mercedes E-, V- oder S-Klasse zum Festpreis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Gstaad", via: "via Bern, Thun and the Simmental valley",
      intro: [
        "The transfer from Zurich Airport to Gstaad takes around {DUR} – via Bern and Thun, then through the Simmental valley into the Saanenland. Your chauffeur meets you in arrivals and drives you to your hotel or chalet.",
        "Gstaad stands for discreet luxury, so we focus on immaculate vehicles, punctuality and a calm ride – in the E, V or S-Class, at a fixed price per vehicle.",
      ],
      about: "With its car-free promenade, chalets and grand hotels such as the Gstaad Palace, the Saanenland village is one of the most exclusive resorts in the Alps. Summer brings the Menuhin Festival and the tennis tournament; in winter lifts connect the ski areas around Gstaad and Glacier 3000.",
      faq: [
        ["Do you drive directly to the Gstaad Palace and to chalets?", "Yes, to every hotel and private chalet in Gstaad, Saanen, Schönried and Saanenmöser – including private roads where access is possible."],
        ["Do you offer Premium Class vehicles?", "Yes, the Mercedes S-Class can be booked for up to three guests; for families and groups we recommend the V-Class with up to seven seats."],
      ],
      meta: "Private transfer from Zürich Airport to Gstaad, right to your hotel or chalet. Mercedes E, V or S-Class at a fixed price, meet & greet. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-saanen",
    de: {
      name: "Saanen", via: "über Bern, Thun und das Simmental",
      intro: [
        "In rund {DUR} sind Sie vom Flughafen Zürich in Saanen – über Bern, Thun und das Simmental ins Saanenland, nur wenige Minuten vor Gstaad. Ihr Chauffeur bringt Sie bis vor die Haustür Ihres Chalets oder Hotels.",
        "Ob Ferienwoche, Konzertbesuch beim Menuhin Festival oder Anreise zum Privatchalet: Mit Festpreis pro Fahrzeug, Flugverfolgung und Meet & Greet reisen Sie stressfrei.",
      ],
      about: "Saanen ist das historische Zentrum des Saanenlands mit sorgfältig erhaltenen Holzhäusern und der Mauritiuskirche, in der Yehudi Menuhin seine ersten Festivalkonzerte gab. Der kleine Flugplatz Saanen, Langlaufloipen und Wanderwege machen den Ort ganzjährig attraktiv.",
      faq: [
        ["Wie weit ist Saanen von Gstaad entfernt?", "Nur etwa drei Kilometer. Wir fahren selbstverständlich auch zu Adressen in Gstaad, Schönried oder Rougemont."],
        ["Holen Sie auch am Flugplatz Saanen ab?", "Ja, Transfers zwischen dem Flugplatz Saanen und dem Flughafen Zürich oder Ihrer Unterkunft sind möglich – bitte bei der Buchung angeben."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Saanen im Saanenland, bis vors Chalet. Festpreis, Meet & Greet, Flugverfolgung. Privater Transfer, online buchen.",
    },
    en: {
      name: "Saanen", via: "via Bern, Thun and the Simmental valley",
      intro: [
        "You reach Saanen from Zurich Airport in around {DUR} – via Bern, Thun and the Simmental valley into the Saanenland, just minutes before Gstaad. Your chauffeur brings you right to the door of your chalet or hotel.",
        "Whether it's a holiday week, a concert at the Menuhin Festival or arrival at a private chalet, a fixed price per vehicle, flight tracking and meet & greet make the journey stress-free.",
      ],
      about: "Saanen is the historic centre of the Saanenland, with carefully preserved wooden houses and St Mauritius church, where Yehudi Menuhin gave his first festival concerts. The small Saanen airfield, cross-country trails and hiking paths make it attractive all year.",
      faq: [
        ["How far is Saanen from Gstaad?", "Only about three kilometres. We naturally also drive to addresses in Gstaad, Schönried or Rougemont."],
        ["Do you pick up at Saanen airfield?", "Yes, transfers between Saanen airfield and Zurich Airport or your accommodation are possible – please mention it when booking."],
      ],
      meta: "Private transfer from Zürich Airport to Saanen in the Saanenland, right to your chalet. Meet & greet, flight tracking, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-muerren",
    de: {
      name: "Mürren", via: "über Bern und Interlaken bis Stechelberg (Talstation Schilthornbahn)",
      intro: [
        "Mürren ist autofrei – wir bringen Sie so nah wie möglich heran: In rund {DUR} fährt Ihr Chauffeur vom Flughafen Zürich über Bern und Interlaken bis zur Talstation der Schilthornbahn in Stechelberg. Von dort erreichen Sie Mürren in wenigen Minuten mit der Luftseilbahn.",
        "Auf Wunsch setzen wir Sie stattdessen in Lauterbrunnen ab, wo die Seilbahn zur Grütschalp und die Bahn nach Mürren starten. Der Festpreis pro Fahrzeug gilt inklusive Gepäck und Meet & Greet.",
      ],
      about: "Das autofreie Bergdorf thront auf einer Felsterrasse hoch über dem Lauterbrunnental mit Blick auf Eiger, Mönch und Jungfrau. Die Schilthornbahn führt weiter zum Piz Gloria, bekannt aus dem James-Bond-Film «Im Geheimdienst Ihrer Majestät»; im Winter lockt das Inferno-Rennen.",
      faq: [
        ["Kann man mit dem Auto nach Mürren fahren?", "Nein, Mürren ist autofrei. Wir fahren Sie bis Stechelberg (Schilthornbahn) oder Lauterbrunnen; das letzte Stück legen Sie mit der Seilbahn bzw. Bahn zurück."],
        ["Wo endet die Fahrt genau?", "Standardmässig an der Talstation der Schilthornbahn in Stechelberg. Wünschen Sie Lauterbrunnen Bahnhof, geben Sie dies bei der Buchung an."],
      ],
      meta: "Transfer vom Flughafen Zürich nach Mürren bis zur Schilthornbahn in Stechelberg. Festpreis, Gepäck inklusive, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Mürren", via: "via Bern and Interlaken to Stechelberg (Schilthorn cable car valley station)",
      intro: [
        "Mürren is car-free – so we take you as close as possible: in around {DUR} your chauffeur drives from Zurich Airport via Bern and Interlaken to the Schilthorn cable car valley station in Stechelberg. From there the cable car reaches Mürren in a few minutes.",
        "If you prefer, we drop you in Lauterbrunnen instead, where the cable car to Grütschalp and the train to Mürren depart. The fixed price per vehicle includes luggage and meet & greet.",
      ],
      about: "The car-free mountain village perches on a rock terrace high above the Lauterbrunnen valley, facing the Eiger, Mönch and Jungfrau. The Schilthorn cable car continues to Piz Gloria, famous from the James Bond film 'On Her Majesty's Secret Service'; in winter the Inferno race draws crowds.",
      faq: [
        ["Can you drive to Mürren by car?", "No, Mürren is car-free. We drive you to Stechelberg (Schilthorn cable car) or Lauterbrunnen; you cover the last stretch by cable car or train."],
        ["Where exactly does the ride end?", "By default at the Schilthorn cable car valley station in Stechelberg. If you prefer Lauterbrunnen station, please say so when booking."],
      ],
      meta: "Transfer from Zürich Airport to Mürren via the Schilthorn cable car in Stechelberg. Luggage included, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-lauterbrunnen",
    de: {
      name: "Lauterbrunnen", via: "über Bern und Interlaken",
      intro: [
        "Ins Tal der 72 Wasserfälle: Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Lauterbrunnen – über Bern und Interlaken. Ihr Chauffeur setzt Sie an Ihrer Unterkunft oder am Bahnhof ab, von wo die Bahnen nach Wengen und Mürren starten.",
        "Ohne Umsteigen in Bern, Interlaken Ost und mit dem ganzen Gepäck im selben Fahrzeug beginnt Ihre Reise ins Jungfraugebiet entspannt – zum Festpreis pro Fahrzeug.",
      ],
      about: "Das Lauterbrunnental zählt zu den eindrücklichsten Trogtälern der Alpen. Der Staubbachfall stürzt fast 300 Meter direkt neben dem Dorf in die Tiefe, die Trümmelbachfälle tosen im Berginnern. Lauterbrunnen ist Ausgangspunkt für Wengen, Mürren, Schilthorn und das Jungfraujoch.",
      faq: [
        ["Fahren Sie bis zum Bahnhof Lauterbrunnen?", "Ja, wir fahren bis zum Bahnhof, zum Parkhaus oder zu Ihrer Unterkunft im Dorf und im Tal bis Stechelberg."],
        ["Können Sie uns auch nach Wengen bringen?", "Wengen ist autofrei; wir fahren bis Lauterbrunnen, von dort fährt die Bahn in rund 15 Minuten nach Wengen."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Lauterbrunnen in rund {DUR}, bis zur Unterkunft oder zum Bahnhof. Festpreis, Gepäck inklusive. Privater Transfer, online buchen.",
    },
    en: {
      name: "Lauterbrunnen", via: "via Bern and Interlaken",
      intro: [
        "Into the valley of 72 waterfalls: the transfer from Zurich Airport to Lauterbrunnen takes around {DUR} – via Bern and Interlaken. Your chauffeur drops you at your accommodation or at the station, where trains to Wengen and Mürren depart.",
        "With no change in Bern or Interlaken Ost and all your luggage in the same vehicle, your trip into the Jungfrau region starts relaxed – at a fixed price per vehicle.",
      ],
      about: "The Lauterbrunnen valley is one of the most striking U-shaped valleys in the Alps. The Staubbach Falls plunge almost 300 m right beside the village, and the Trümmelbach Falls thunder inside the mountain. Lauterbrunnen is the starting point for Wengen, Mürren, the Schilthorn and the Jungfraujoch.",
      faq: [
        ["Do you drive to Lauterbrunnen station?", "Yes, we drive to the station, the car park or your accommodation in the village and along the valley to Stechelberg."],
        ["Can you take us to Wengen?", "Wengen is car-free; we drive to Lauterbrunnen, from where the train reaches Wengen in about 15 minutes."],
      ],
      meta: "Private transfer from Zürich Airport to Lauterbrunnen, to your accommodation or the station. Luggage included, fixed price per vehicle. Book your ride online.",
    },
  },
  {
    slug: "zurich-airport-to-adelboden",
    de: {
      name: "Adelboden", via: "über Bern, Thun, Spiez und Frutigen",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Adelboden – über Bern, Thun und Spiez, dann durch das Engstligental hinauf. Ihr Chauffeur bringt Sie direkt zu Hotel, Chalet oder Talstation.",
        "Adelboden ist bei Familien und Skifans gleichermassen beliebt. Ski, Kinderwagen und Kindersitze reisen im Festpreis pro Fahrzeug mit; für Gruppen steht die V-Klasse bereit.",
      ],
      about: "Das Bergdorf im Berner Oberland ist jedes Jahr im Januar Schauplatz des Weltcup-Riesenslaloms am Chuenisbärgli. Das Skigebiet Adelboden-Lenk, die Engstligenfälle und zahlreiche Wanderwege machen Adelboden zu einem Ganzjahresziel.",
      faq: [
        ["Fahren Sie auch zum Weltcup am Chuenisbärgli?", "Ja. Während des Weltcups ist der Verkehr dicht und es gelten Sperrungen; buchen Sie frühzeitig, wir planen die Fahrzeit entsprechend."],
        ["Erreichen Sie auch Frutigen oder Kandersteg?", "Ja, beide Orte liegen auf dem Weg bzw. in der Nähe und sind zum jeweiligen Kilometerpreis buchbar."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Adelboden, bis vors Hotel oder Chalet. Festpreis, Ski und Kindersitze gratis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Adelboden", via: "via Bern, Thun, Spiez and Frutigen",
      intro: [
        "The transfer from Zurich Airport to Adelboden takes around {DUR} – via Bern, Thun and Spiez, then up through the Engstligen valley. Your chauffeur takes you straight to your hotel, chalet or valley station.",
        "Adelboden is equally popular with families and ski fans. Skis, buggies and child seats travel within the fixed price per vehicle, and the V-Class is ready for groups.",
      ],
      about: "Every January the Bernese Oberland village hosts the World Cup giant slalom on the Chuenisbärgli. The Adelboden-Lenk ski area, the Engstligen Falls and numerous hiking trails make Adelboden a year-round destination.",
      faq: [
        ["Do you also drive to the World Cup at Chuenisbärgli?", "Yes. During the World Cup traffic is heavy and roads are closed; book early and we'll plan the journey time accordingly."],
        ["Do you also reach Frutigen or Kandersteg?", "Yes, both are on the way or nearby and can be booked at the corresponding kilometre price."],
      ],
      meta: "Private transfer from Zürich Airport to Adelboden, to your hotel or chalet. Skis and child seats free, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-lenk",
    de: {
      name: "Lenk", via: "über Bern, Thun und das Simmental",
      intro: [
        "Bis ans Ende des Simmentals: In rund {DUR} fährt Sie Ihr Chauffeur vom Flughafen Zürich über Bern und Thun nach Lenk im Simmental. Sie steigen am Terminal ein und an Ihrer Unterkunft wieder aus.",
        "Lenk ist ein familienfreundlicher Ferienort mit Skigebiet, Wellness und Wanderwegen. Gepäck, Ski und Kindersitze sind im Festpreis pro Fahrzeug enthalten.",
      ],
      about: "Lenk liegt am Fuss des Wildstrubels, wo die Simme entspringt – die Simmenfälle sind ein beliebtes Ausflugsziel. Das Skigebiet ist mit Adelboden verbunden, und die Schwefelquellen machen Lenk seit dem 19. Jahrhundert zum Kurort.",
      faq: [
        ["Ist das Skigebiet mit Adelboden verbunden?", "Ja, Adelboden-Lenk bildet ein gemeinsames Skigebiet. Wir fahren Sie zur Talstation Betelberg oder Metsch."],
        ["Fahren Sie auch nach Zweisimmen oder St. Stephan?", "Ja, alle Orte im Simmental erreichen wir direkt zum Kilometerpreis der jeweiligen Adresse."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Lenk im Simmental, bis zur Unterkunft. Festpreis, Ski und Kindersitze gratis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Lenk", via: "via Bern, Thun and the Simmental valley",
      intro: [
        "To the end of the Simmental valley: in around {DUR} your chauffeur drives you from Zurich Airport via Bern and Thun to Lenk im Simmental. You get in at the terminal and out at your accommodation.",
        "Lenk is a family-friendly resort with a ski area, wellness and hiking trails. Luggage, skis and child seats are included in the fixed price per vehicle.",
      ],
      about: "Lenk lies at the foot of the Wildstrubel, where the Simme river rises – the Simmen Falls are a popular excursion. The ski area is linked with Adelboden, and sulphur springs have made Lenk a spa resort since the 19th century.",
      faq: [
        ["Is the ski area linked with Adelboden?", "Yes, Adelboden-Lenk is one shared ski area. We drive you to the Betelberg or Metsch valley station."],
        ["Do you also drive to Zweisimmen or St. Stephan?", "Yes, every village in the Simmental valley is served directly at the kilometre price for that address."],
      ],
      meta: "Private transfer from Zürich Airport to Lenk im Simmental, to your door. Skis and child seats free, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  // ───────────── Valais ─────────────
  {
    slug: "zurich-airport-to-saas-fee",
    de: {
      name: "Saas-Fee", via: "über Bern und den Lötschberg-Autoverlad nach Visp und ins Saastal",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Saas-Fee – über Bern, den Autoverlad durch den Lötschberg und ab Visp durch das Saastal. Saas-Fee ist autofrei: Wir fahren Sie bis zum Parkhaus am Dorfeingang, wo Elektrotaxis und Hotelfahrzeuge bereitstehen.",
        "Den Lötschberg-Autoverlad organisiert Ihr Chauffeur. Ihr Gepäck lädt der Chauffeur am Dorfeingang aus – auf Wunsch organisieren wir das Weiterkommen mit Ihrem Hotel.",
      ],
      about: "Das «Gletscherdorf» liegt auf 1'800 Metern, umgeben von dreizehn Viertausendern. Die Metro Alpin führt zum Allalin auf 3'500 Meter mit dem höchstgelegenen Drehrestaurant der Welt; das Gletscherskigebiet ermöglicht Skifahren bis weit in den Frühling.",
      faq: [
        ["Kann man mit dem Auto nach Saas-Fee fahren?", "Nur bis zum Parkhaus am Dorfeingang – der Ort selbst ist autofrei. Von dort bringen Elektrotaxis oder Hotelshuttles Sie und Ihr Gepäck zur Unterkunft."],
        ["Fahren Sie auch nach Saas-Grund oder Saas-Almagell?", "Ja, beide Orte sind mit dem Auto erreichbar; wir fahren direkt zu Ihrer Unterkunft."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Saas-Fee bis zum Dorfeingang, via Lötschberg. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Saas-Fee", via: "via Bern and the Lötschberg car train to Visp and into the Saas valley",
      intro: [
        "The transfer from Zurich Airport to Saas-Fee takes around {DUR} – via Bern, the car train through the Lötschberg and from Visp up the Saas valley. Saas-Fee is car-free: we drive you to the car park at the village entrance, where electric taxis and hotel vehicles wait.",
        "Your chauffeur takes care of the Lötschberg car train and unloads your luggage at the village entrance – on request we coordinate the last stretch with your hotel.",
      ],
      about: "The 'glacier village' lies at 1,800 m, surrounded by thirteen four-thousand-metre peaks. The Metro Alpin climbs to the Allalin at 3,500 m with the world's highest revolving restaurant, and the glacier ski area allows skiing well into spring.",
      faq: [
        ["Can you drive to Saas-Fee by car?", "Only to the car park at the village entrance – the village itself is car-free. From there electric taxis or hotel shuttles take you and your luggage to your accommodation."],
        ["Do you also drive to Saas-Grund or Saas-Almagell?", "Yes, both are accessible by car; we drive directly to your accommodation."],
      ],
      meta: "Private transfer from Zürich Airport to Saas-Fee village entrance via the Lötschberg. Ski luggage free, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-crans-montana",
    de: {
      name: "Crans-Montana", via: "je nach Verkehrslage über Bern und Lausanne oder mit dem Lötschberg-Autoverlad und weiter über Sierre",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Crans-Montana. Je nach Verkehr und Jahreszeit wählt Ihr Chauffeur die Route über Lausanne oder den Lötschberg-Autoverlad und fährt ab Sierre hinauf auf das Sonnenplateau.",
        "Ob Golfturnier, Skiweekend oder Seminar: Sie reisen ohne Umsteigen, das Gepäck bleibt im Fahrzeug, und der Festpreis pro Fahrzeug steht schon bei der Buchung fest.",
      ],
      about: "Das Hochplateau über dem Rhonetal gilt als einer der sonnigsten Orte der Schweiz, mit Blick vom Matterhorn bis zum Mont Blanc. Crans-Montana ist Austragungsort des Omega European Masters im Golf und von Weltcuprennen; im Winter bietet das Skigebiet Pisten bis zum Plaine-Morte-Gletscher.",
      faq: [
        ["Welche Route fährt der Chauffeur?", "Je nach Verkehrslage und Jahreszeit über Lausanne und das Rhonetal oder mit dem Lötschberg-Autoverlad. Der Festpreis bleibt gleich."],
        ["Fahren Sie zum Golfclub und zu den Hotels in Crans?", "Ja, zu jeder Adresse in Crans, Montana, Aminona oder Lens – auch direkt zum Golfplatz."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Crans-Montana, ohne Umsteigen bis vors Hotel. Festpreis, Golf- und Skigepäck. Privater Transfer, online buchen.",
    },
    en: {
      name: "Crans-Montana", via: "depending on traffic via Bern and Lausanne or by the Lötschberg car train and on via Sierre",
      intro: [
        "The transfer from Zurich Airport to Crans-Montana takes around {DUR}. Depending on traffic and season your chauffeur chooses the route via Lausanne or the Lötschberg car train and climbs from Sierre up to the sunny plateau.",
        "Whether it's a golf tournament, a ski weekend or a seminar, you travel without changes, your luggage stays in the car, and the fixed price per vehicle is set when you book.",
      ],
      about: "The high plateau above the Rhône valley is one of Switzerland's sunniest spots, with views from the Matterhorn to Mont Blanc. Crans-Montana hosts the Omega European Masters golf tournament and World Cup races; in winter its slopes reach up to the Plaine Morte glacier.",
      faq: [
        ["Which route does the chauffeur take?", "Depending on traffic and season, via Lausanne and the Rhône valley or by the Lötschberg car train. The fixed price stays the same."],
        ["Do you drive to the golf club and the hotels in Crans?", "Yes, to any address in Crans, Montana, Aminona or Lens – including straight to the golf course."],
      ],
      meta: "Private transfer from Zürich Airport to Crans-Montana with no changes, right to your hotel. Golf and ski luggage welcome, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-leukerbad",
    de: {
      name: "Leukerbad", via: "je nach Verkehrslage mit dem Lötschberg-Autoverlad oder über Lausanne und das Rhonetal",
      intro: [
        "In den grössten alpinen Thermalbadeort der Schweiz: Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Leukerbad. Ihr Chauffeur fährt je nach Lage über den Lötschberg-Autoverlad oder das Rhonetal und ab Leuk hinauf ans Ende des Dalatals.",
        "Ideal für Erholungsurlaub: Sie reisen ohne Umsteigen und ohne Koffertragen, und der Festpreis pro Fahrzeug steht schon bei der Buchung fest.",
      ],
      about: "Leukerbad liegt auf 1'400 Metern am Fuss der mächtigen Gemmiwand. Täglich sprudeln Millionen Liter Thermalwasser aus den Quellen und speisen die Bäder des Ortes. Die Gemmibahn führt zum historischen Passübergang, im Winter laden das Skigebiet Torrent und Langlaufloipen ein.",
      faq: [
        ["Welche Route fährt der Chauffeur?", "Je nach Verkehrslage mit dem Lötschberg-Autoverlad oder über Lausanne und das Rhonetal. Der Festpreis bleibt gleich."],
        ["Fahren Sie direkt zu den Thermalhotels?", "Ja, wir fahren bis vor Ihr Hotel in Leukerbad oder zu jeder anderen Adresse im Ort."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Leukerbad, bis vors Thermalhotel. Festpreis, Meet & Greet, Gepäck inklusive. Privater Transfer, online buchen.",
    },
    en: {
      name: "Leukerbad", via: "depending on traffic by the Lötschberg car train or via Lausanne and the Rhône valley",
      intro: [
        "To Switzerland's largest alpine thermal spa: the transfer from Zurich Airport to Leukerbad takes around {DUR}. Depending on conditions your chauffeur drives via the Lötschberg car train or the Rhône valley and from Leuk up to the end of the Dala valley.",
        "Ideal for a restful break: you travel without changes and without carrying suitcases, and the fixed price per vehicle is set when you book.",
      ],
      about: "Leukerbad lies at 1,400 m at the foot of the mighty Gemmi wall. Millions of litres of thermal water flow from its springs each day, feeding the village's baths. The Gemmi cable car climbs to the historic pass, and in winter the Torrent ski area and cross-country trails beckon.",
      faq: [
        ["Which route does the chauffeur take?", "Depending on traffic, by the Lötschberg car train or via Lausanne and the Rhône valley. The fixed price stays the same."],
        ["Do you drive straight to the thermal hotels?", "Yes, we drive right to your hotel in Leukerbad or any other address in the village."],
      ],
      meta: "Private transfer from Zürich Airport to Leukerbad, right to your spa hotel. Luggage included, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-nendaz",
    de: {
      name: "Nendaz", via: "über Bern und Lausanne ins Rhonetal und ab Sion hinauf",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Haute-Nendaz – über Bern, Lausanne und das Rhonetal, ab Sion hinauf auf die Sonnenterrasse. Ihr Chauffeur bringt Sie direkt vor Chalet oder Hotel.",
        "Nendaz ist Teil des Skigebiets 4 Vallées. Ski- und Snowboardtaschen reisen kostenlos mit, und für Familien und Gruppen steht die V-Klasse mit bis zu sieben Plätzen bereit.",
      ],
      about: "Haute-Nendaz liegt über dem Rhonetal und ist mit Verbier, Veysonnaz und Thyon zu den 4 Vallées verbunden, einem der grössten Skigebiete der Schweiz. Im Sommer führen Wanderwege entlang der historischen Suonen («Bisses»), und das Alphornfestival zieht viele Besucher an.",
      faq: [
        ["Fahren Sie nach Haute-Nendaz oder Siviez?", "Zu beiden: Haute-Nendaz, Siviez (Super-Nendaz) und alle Chalets in der Region erreichen wir direkt."],
        ["Können wir auch in Verbier abgeholt werden?", "Ja, Fahrten von Verbier oder anderen Orten der 4 Vallées zum Flughafen Zürich sind möglich – geben Sie einfach den Abholort an."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Nendaz in den 4 Vallées, bis vors Chalet. Festpreis, Skigepäck gratis, bis 7 Personen. Privater Transfer, online buchen.",
    },
    en: {
      name: "Nendaz", via: "via Bern and Lausanne into the Rhône valley and up from Sion",
      intro: [
        "The transfer from Zurich Airport to Haute-Nendaz takes around {DUR} – via Bern, Lausanne and the Rhône valley, then up from Sion onto the sunny terrace. Your chauffeur takes you right to your chalet or hotel.",
        "Nendaz is part of the 4 Vallées ski area. Ski and snowboard bags travel free, and the V-Class with up to seven seats is available for families and groups.",
      ],
      about: "Haute-Nendaz sits above the Rhône valley and is linked with Verbier, Veysonnaz and Thyon to form the 4 Vallées, one of Switzerland's largest ski areas. In summer trails follow the historic irrigation channels (bisses), and the alphorn festival attracts many visitors.",
      faq: [
        ["Do you drive to Haute-Nendaz or Siviez?", "Both: we reach Haute-Nendaz, Siviez (Super-Nendaz) and every chalet in the area directly."],
        ["Can we be picked up in Verbier too?", "Yes, journeys from Verbier or other 4 Vallées resorts to Zurich Airport are possible – just enter the pickup location."],
      ],
      meta: "Private transfer from Zürich Airport to Nendaz in the 4 Vallées, right to your chalet. Ski luggage free, up to 7 passengers, fixed price. Book online.",
    },
  },
  // ───────────── Merkez İsviçre ─────────────
  {
    slug: "zurich-airport-to-andermatt",
    de: {
      name: "Andermatt", via: "über die A4/A2 durch das Urnerland und die Schöllenenschlucht",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Andermatt – über die Autobahn entlang des Urnersees und hinauf durch die Schöllenenschlucht. Ihr Chauffeur setzt Sie direkt vor Ihrem Hotel ab, ob im Dorf oder in Andermatt Reuss.",
        "Andermatt hat sich zu einem Ganzjahresziel mit Hotellerie auf hohem Niveau entwickelt. Wir fahren Sie zum Festpreis pro Fahrzeug – Ski-, Golf- und Kindersitze inklusive.",
      ],
      about: "Das Dorf im Urserental liegt am Kreuzungspunkt von Gotthard-, Furka- und Oberalppass. Mit Andermatt Swiss Alps, The Chedi und dem Golfplatz im Talboden hat sich der Ort stark gewandelt; die SkiArena Andermatt-Sedrun-Disentis verbindet die Skigebiete über den Oberalppass.",
      faq: [
        ["Ist Andermatt im Winter erreichbar?", "Ja, die Strasse durch die Schöllenenschlucht ist ganzjährig offen. Die Passstrassen über Furka und Oberalp sind dagegen im Winter gesperrt."],
        ["Fahren Sie direkt zu The Chedi oder zum Radisson?", "Ja, zu jedem Hotel und Apartment in Andermatt und Andermatt Reuss sowie zur Talstation Gütsch-Express."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Andermatt in rund {DUR}, bis vors Hotel. Festpreis, Ski- und Golfgepäck, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Andermatt", via: "via the A4/A2 through Uri and the Schöllenen gorge",
      intro: [
        "The transfer from Zurich Airport to Andermatt takes around {DUR} – along the motorway beside Lake Uri and up through the Schöllenen gorge. Your chauffeur drops you right at your hotel, whether in the village or in Andermatt Reuss.",
        "Andermatt has become a year-round destination with high-end hotels. We drive you at a fixed price per vehicle – ski bags, golf bags and child seats included.",
      ],
      about: "The village in the Urseren valley lies where the Gotthard, Furka and Oberalp passes meet. Andermatt Swiss Alps, The Chedi and the valley golf course have transformed it, and the SkiArena Andermatt-Sedrun-Disentis links the ski areas across the Oberalp Pass.",
      faq: [
        ["Can you reach Andermatt in winter?", "Yes, the road through the Schöllenen gorge is open all year. The Furka and Oberalp pass roads, however, are closed in winter."],
        ["Do you drive straight to The Chedi or the Radisson?", "Yes, to every hotel and apartment in Andermatt and Andermatt Reuss as well as to the Gütsch-Express valley station."],
      ],
      meta: "Private transfer from Zürich Airport to Andermatt, right to your hotel. Ski and golf luggage welcome, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-sedrun",
    de: {
      name: "Sedrun", via: "im Sommer über Andermatt und den Oberalppass, im Winter über Chur und Disentis",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Sedrun. Im Sommer fährt Ihr Chauffeur über Andermatt und den Oberalppass, im Winter – wenn der Pass gesperrt ist – über Chur und die Surselva via Disentis.",
        "So erreichen Sie das ruhige Bergdorf ohne Umsteigen und mit dem ganzen Gepäck im Fahrzeug, zum Festpreis pro Fahrzeug.",
      ],
      about: "Sedrun ist der Hauptort der Gemeinde Tujetsch in der Surselva und Teil der SkiArena Andermatt-Sedrun-Disentis. Der Glacier Express hält im Dorf, und nahe dem Oberalppass liegt der Lai da Tuma, die Quelle des Rheins.",
      faq: [
        ["Ist der Oberalppass im Winter offen?", "Nein, die Passstrasse ist im Winter gesperrt. Wir fahren dann über Chur und Disentis; die Fahrzeit kann dadurch etwas länger sein."],
        ["Fahren Sie auch nach Disentis?", "Ja, Disentis und alle Orte der Surselva erreichen wir zum Kilometerpreis der jeweiligen Adresse."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Sedrun, ganzjährig ohne Umsteigen. Festpreis, Skigepäck gratis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Sedrun", via: "in summer via Andermatt and the Oberalp Pass, in winter via Chur and Disentis",
      intro: [
        "The transfer from Zurich Airport to Sedrun takes around {DUR}. In summer your chauffeur drives via Andermatt and the Oberalp Pass; in winter, when the pass is closed, via Chur and the Surselva through Disentis.",
        "That way you reach the quiet mountain village without changes and with all your luggage in the vehicle, at a fixed price per vehicle.",
      ],
      about: "Sedrun is the main village of Tujetsch in the Surselva and part of the SkiArena Andermatt-Sedrun-Disentis. The Glacier Express stops here, and near the Oberalp Pass lies Lai da Tuma, the source of the Rhine.",
      faq: [
        ["Is the Oberalp Pass open in winter?", "No, the pass road is closed in winter. We then drive via Chur and Disentis, so the journey may take a little longer."],
        ["Do you also drive to Disentis?", "Yes, Disentis and every village in the Surselva are served at the kilometre price for that address."],
      ],
      meta: "Private transfer from Zürich Airport to Sedrun, all year with no changes. Ski luggage free, meet & greet, fixed price per vehicle. Book online.",
    },
  },
  // ───────────── Doğu İsviçre ─────────────
  {
    slug: "zurich-airport-to-flumserberg",
    de: {
      name: "Flumserberg", via: "über die A3 entlang des Walensees und hinauf ab Flums",
      intro: [
        "Das nächstgelegene grosse Skigebiet ab Zürich: In rund {DUR} sind Sie vom Flughafen Zürich auf dem Flumserberg – über die A3 entlang des Walensees und ab Flums hinauf zur Tannenbodenalp.",
        "Ideal für Tagesausflüge und Wochenenden: Ihr Chauffeur bringt Sie bis vors Hotel oder zur Talstation, auf Wunsch holen wir Sie am Abend wieder ab.",
      ],
      about: "Der Flumserberg liegt auf einer Sonnenterrasse hoch über dem Walensee mit Blick auf die Churfirsten. Das Skigebiet reicht bis auf über 2'200 Meter; im Sommer locken Wanderwege, der Seilpark und der Panoramablick über das Seeztal.",
      faq: [
        ["Bieten Sie auch Tagesausflüge mit Rückfahrt an?", "Ja. Buchen Sie Hin- und Rückfahrt einzeln, oder nutzen Sie unseren stundenweisen Chauffeurservice für einen ganzen Tag."],
        ["Fahren Sie bis zur Tannenbodenalp?", "Ja, bis zur Tannenbodenalp, nach Tannenheim oder zu jeder Adresse in Flumserberg und Flums."],
      ],
      meta: "Taxi vom Flughafen Zürich zum Flumserberg in rund {DUR}, ideal für Tagesausflüge. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Flumserberg", via: "via the A3 along Lake Walen and up from Flums",
      intro: [
        "The closest large ski area to Zurich: you reach Flumserberg from Zurich Airport in around {DUR} – along Lake Walen on the A3 and up from Flums to the Tannenbodenalp.",
        "Ideal for day trips and weekends: your chauffeur takes you to your hotel or the valley station, and on request we pick you up again in the evening.",
      ],
      about: "Flumserberg sits on a sunny terrace high above Lake Walen, facing the Churfirsten peaks. Its ski area reaches over 2,200 m; in summer hiking trails, a rope park and panoramic views over the Seez valley draw visitors.",
      faq: [
        ["Do you offer day trips with a return ride?", "Yes. Book outbound and return separately, or use our hourly chauffeur service for a full day."],
        ["Do you drive up to the Tannenbodenalp?", "Yes, to the Tannenbodenalp, Tannenheim or any address in Flumserberg and Flums."],
      ],
      meta: "Private transfer from Zürich Airport to Flumserberg, ideal for day trips. Ski luggage free, meet & greet, fixed price per vehicle. Book your ride online.",
    },
  },
  {
    slug: "zurich-airport-to-wildhaus",
    de: {
      name: "Wildhaus", via: "über Wil und das Toggenburg",
      intro: [
        "Ins Toggenburg ohne Umsteigen: Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Wildhaus – über Wil und durch das Toggenburg hinauf zwischen Säntis und Churfirsten.",
        "Wildhaus ist ein beliebtes Ziel für Familienferien, Skiwochenenden und Wanderungen. Gepäck, Ski und Kindersitze reisen im Festpreis pro Fahrzeug mit.",
      ],
      about: "Wildhaus liegt auf der Passhöhe zwischen Toggenburg und Rheintal, eingerahmt von Säntis und Churfirsten. Hier wurde der Reformator Ulrich Zwingli geboren – sein Geburtshaus ist heute Museum. Das Skigebiet Wildhaus–Unterwasser und der Klangweg ziehen ganzjährig Gäste an.",
      faq: [
        ["Fahren Sie auch nach Unterwasser oder Alt St. Johann?", "Ja, alle Orte im oberen Toggenburg erreichen wir direkt zum Kilometerpreis der jeweiligen Adresse."],
        ["Können Sie uns zur Talstation bringen?", "Ja, zur Talstation Oberdorf oder Gamplüt in Wildhaus sowie zur Iltiosbahn in Unterwasser."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Wildhaus im Toggenburg, bis zur Unterkunft. Festpreis, Ski und Kindersitze gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Wildhaus", via: "via Wil and the Toggenburg valley",
      intro: [
        "To the Toggenburg without changes: the transfer from Zurich Airport to Wildhaus takes around {DUR} – via Wil and up through the Toggenburg valley between the Säntis and the Churfirsten.",
        "Wildhaus is a favourite for family holidays, ski weekends and hiking. Luggage, skis and child seats travel within the fixed price per vehicle.",
      ],
      about: "Wildhaus sits on the pass between the Toggenburg and the Rhine valley, framed by the Säntis and the Churfirsten. It is the birthplace of the reformer Ulrich Zwingli, whose house is now a museum. The Wildhaus–Unterwasser ski area and the Klangweg sound trail attract guests all year.",
      faq: [
        ["Do you also drive to Unterwasser or Alt St. Johann?", "Yes, every village in the upper Toggenburg is served directly at the kilometre price for that address."],
        ["Can you take us to the valley station?", "Yes, to the Oberdorf or Gamplüt valley station in Wildhaus or the Iltios lift in Unterwasser."],
      ],
      meta: "Private transfer from Zürich Airport to Wildhaus in the Toggenburg, to your door. Skis and child seats free, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-bad-ragaz",
    de: {
      name: "Bad Ragaz", via: "über die A3 entlang des Walensees",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Bad Ragaz – zügig über die A3 entlang des Walensees bis ins St. Galler Rheintal. Ihr Chauffeur bringt Sie direkt vor Ihr Hotel oder zur Klinik.",
        "Ob Wellnessaufenthalt, Golfwoche oder medizinische Behandlung: Sie reisen ohne Umsteigen und mit dem ganzen Gepäck im Fahrzeug, zum Festpreis pro Fahrzeug.",
      ],
      about: "Bad Ragaz ist seit dem 19. Jahrhundert Kurort; das Thermalwasser stammt aus der wildromantischen Taminaschlucht. Das Grand Resort mit Thermalbad und Golfplätzen, das Pizol-Skigebiet und die Weinberge der Bündner Herrschaft prägen die Region im Heidiland.",
      faq: [
        ["Fahren Sie direkt zum Grand Resort Bad Ragaz?", "Ja, zum Grand Resort, zu den Kliniken und zu jedem Hotel in Bad Ragaz und Umgebung."],
        ["Bieten Sie Fahrten für Patientinnen und Patienten an?", "Ja, wir fahren gerne Gäste zu Kur- und Klinikaufenthalten; bitte teilen Sie besondere Bedürfnisse bei der Buchung mit."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Bad Ragaz in rund {DUR}, bis vors Resort oder zur Klinik. Festpreis, Meet & Greet. Privater Transfer, online buchen.",
    },
    en: {
      name: "Bad Ragaz", via: "via the A3 along Lake Walen",
      intro: [
        "The transfer from Zurich Airport to Bad Ragaz takes around {DUR} – swiftly along Lake Walen on the A3 into the St. Gallen Rhine valley. Your chauffeur takes you straight to your hotel or clinic.",
        "Whether it's a spa stay, a golf week or medical treatment, you travel without changes and with all your luggage in the car, at a fixed price per vehicle.",
      ],
      about: "Bad Ragaz has been a spa town since the 19th century; its thermal water comes from the dramatic Tamina gorge. The Grand Resort with its thermal baths and golf courses, the Pizol ski area and the vineyards of the Bündner Herrschaft shape this part of Heidiland.",
      faq: [
        ["Do you drive straight to the Grand Resort Bad Ragaz?", "Yes, to the Grand Resort, the clinics and every hotel in and around Bad Ragaz."],
        ["Do you drive patients too?", "Yes, we are happy to drive guests to spa and clinic stays; please mention any special needs when booking."],
      ],
      meta: "Private transfer from Zürich Airport to Bad Ragaz, right to your resort or clinic. Meet & greet, flight tracking, fixed price per vehicle. Book online.",
    },
  },
  // ───────────── Avusturya ─────────────
  {
    slug: "zurich-airport-to-lech",
    de: {
      name: "Lech am Arlberg", via: "über St. Margrethen, Feldkirch und Bludenz bis zum Arlberg und über den Flexenpass",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Lech am Arlberg – über das St. Galler Rheintal, Feldkirch und Bludenz bis zum Arlberg, dann über den Flexenpass. Ihr Chauffeur kennt die Strecke im Winter und fährt mit Winterausrüstung.",
        "Für die Fahrt nach Österreich genügen gültige Reisedokumente. Ski- und Snowboardtaschen reisen kostenlos mit; für Familien steht die V-Klasse mit bis zu sieben Plätzen bereit.",
      ],
      about: "Lech gehört mit Zürs, St. Anton, St. Christoph und Stuben zum Skigebiet Ski Arlberg, dem grössten zusammenhängenden Skigebiet Österreichs. Das Dorf ist bekannt für exklusive Hotels, die Skirunde «Der Weisse Ring» und viel Schnee bis in den Frühling.",
      faq: [
        ["Ist der Flexenpass im Winter befahrbar?", "Ja, die Flexenstrasse ist im Winter grundsätzlich offen. Bei Lawinengefahr kann sie kurzzeitig gesperrt werden; in diesem Fall informieren wir Sie und passen die Abholung an."],
        ["Brauche ich für die Fahrt nach Österreich etwas Besonderes?", "Nur gültige Reisedokumente (Pass oder Identitätskarte). Um Route, Vignette und Grenzübertritt kümmert sich Ihr Chauffeur."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Lech am Arlberg über den Flexenpass. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Lech am Arlberg", via: "via St. Margrethen, Feldkirch and Bludenz to the Arlberg and over the Flexen Pass",
      intro: [
        "The transfer from Zurich Airport to Lech am Arlberg takes around {DUR} – through the St. Gallen Rhine valley, Feldkirch and Bludenz to the Arlberg, then over the Flexen Pass. Your chauffeur knows the route in winter and drives with winter equipment.",
        "For the trip to Austria all you need are valid travel documents. Ski and snowboard bags travel free, and the V-Class with up to seven seats is ready for families.",
      ],
      about: "Together with Zürs, St. Anton, St. Christoph and Stuben, Lech forms Ski Arlberg, Austria's largest connected ski area. The village is known for exclusive hotels, the 'Der Weisse Ring' ski circuit and plenty of snow well into spring.",
      faq: [
        ["Is the Flexen Pass passable in winter?", "Yes, the Flexen road is generally open in winter. It may close briefly when avalanche risk is high; if so we'll inform you and adjust the pickup."],
        ["Do I need anything special to travel to Austria?", "Only valid travel documents (passport or ID card). Your chauffeur takes care of the route, vignette and border crossing."],
      ],
      meta: "Private transfer from Zürich Airport to Lech am Arlberg over the Flexen Pass. ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-zuers",
    de: {
      name: "Zürs am Arlberg", via: "über Feldkirch und Bludenz bis zum Arlberg und über den Flexenpass",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Zürs – über Feldkirch und Bludenz bis zum Arlberg und hinauf über den Flexenpass auf 1'700 Meter. Ihr Chauffeur bringt Sie direkt vor Ihr Hotel.",
        "Zürs ist ein reiner Wintersportort mit Skifahren direkt ab der Hoteltür. Skigepäck reist kostenlos mit, und für die Fahrt nach Österreich genügen gültige Reisedokumente.",
      ],
      about: "Zürs gilt als eine der Wiegen des alpinen Skilaufs; hier entstand 1937 einer der ersten Skilifte Österreichs. Der Ort ist Teil von Ski Arlberg und über den «Weissen Ring» mit Lech verbunden; die meisten Hotels öffnen nur im Winter.",
      faq: [
        ["Sind die Hotels in Zürs auch im Sommer geöffnet?", "Die meisten Hotels öffnen nur in der Wintersaison. Für Sommeraufenthalte empfehlen wir Lech oder St. Anton – wir fahren alle Orte am Arlberg an."],
        ["Was passiert bei einer Sperrung der Flexenstrasse?", "Bei Lawinengefahr kann die Strasse kurzzeitig gesperrt werden. Wir beobachten die Lage und stimmen die Abholzeit mit Ihnen ab."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Zürs am Arlberg, bis vors Hotel. Festpreis, Winterflotte, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Zürs am Arlberg", via: "via Feldkirch and Bludenz to the Arlberg and over the Flexen Pass",
      intro: [
        "The transfer from Zurich Airport to Zürs takes around {DUR} – via Feldkirch and Bludenz to the Arlberg and up over the Flexen Pass to 1,700 m. Your chauffeur takes you straight to your hotel.",
        "Zürs is a pure winter-sports resort with skiing right from the hotel door. Ski luggage travels free, and valid travel documents are all you need for Austria.",
      ],
      about: "Zürs is considered one of the cradles of alpine skiing; one of Austria's first ski lifts was built here in 1937. The village is part of Ski Arlberg and linked with Lech via 'Der Weisse Ring'; most hotels open only in winter.",
      faq: [
        ["Are the hotels in Zürs open in summer?", "Most hotels open only for the winter season. For summer stays we recommend Lech or St. Anton – we serve every village on the Arlberg."],
        ["What if the Flexen road is closed?", "When avalanche risk is high the road may close briefly. We monitor the situation and agree the pickup time with you."],
      ],
      meta: "Private transfer from Zürich Airport to Zürs am Arlberg, to your hotel. winter-ready fleet, ski luggage free. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-st-anton",
    de: {
      name: "St. Anton am Arlberg", via: "über Feldkirch und Bludenz und durch den Arlbergtunnel",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach St. Anton am Arlberg – über Feldkirch und Bludenz und durch den Arlbergtunnel ins Stanzertal. Ihr Chauffeur bringt Sie bis vor Hotel oder Chalet.",
        "Für die Fahrt nach Österreich genügen gültige Reisedokumente. Ski- und Snowboardtaschen reisen kostenlos mit.",
      ],
      about: "St. Anton gilt als Wiege des modernen Skilaufs: 1921 gründete Hannes Schneider hier eine der ersten Skischulen der Welt. Heute ist der Ort Teil von Ski Arlberg, bekannt für anspruchsvolle Abfahrten, Freeride-Gelände und ein lebhaftes Après-Ski.",
      faq: [
        ["Fahren Sie durch den Arlbergtunnel oder über den Pass?", "In der Regel durch den Arlbergtunnel. Ist der Tunnel gesperrt, fahren wir über die Arlberg-Passstrasse via St. Christoph."],
        ["Fahren Sie auch nach St. Jakob oder Pettneu?", "Ja, alle Orte im Stanzertal erreichen wir direkt; geben Sie bei der Buchung einfach die Adresse an."],
      ],
      meta: "Taxi vom Flughafen Zürich nach St. Anton am Arlberg durch den Arlbergtunnel. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "St. Anton am Arlberg", via: "via Feldkirch and Bludenz and through the Arlberg tunnel",
      intro: [
        "The transfer from Zurich Airport to St. Anton am Arlberg takes around {DUR} – via Feldkirch and Bludenz and through the Arlberg tunnel into the Stanzer valley. Your chauffeur takes you right to your hotel or chalet.",
        "For the trip to Austria all you need are valid travel documents. Ski and snowboard bags travel free.",
      ],
      about: "St. Anton is considered the cradle of modern skiing: in 1921 Hannes Schneider founded one of the world's first ski schools here. Today the village is part of Ski Arlberg, known for challenging runs, freeride terrain and lively après-ski.",
      faq: [
        ["Do you drive through the Arlberg tunnel or over the pass?", "Usually through the Arlberg tunnel. If the tunnel is closed, we take the Arlberg Pass road via St. Christoph."],
        ["Do you also drive to St. Jakob or Pettneu?", "Yes, every village in the Stanzer valley is served directly; just enter the address when booking."],
      ],
      meta: "Private transfer from Zürich Airport to St. Anton am Arlberg through the Arlberg tunnel. Ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-ischgl",
    de: {
      name: "Ischgl", via: "über Feldkirch, den Arlbergtunnel und Landeck ins Paznaun",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Ischgl – über Feldkirch und durch den Arlbergtunnel, dann ab Landeck hinein ins Paznauntal. Ihr Chauffeur setzt Sie direkt vor Ihrem Hotel ab.",
        "Für die Fahrt nach Österreich genügen gültige Reisedokumente. Für Gruppen mit viel Ausrüstung empfehlen wir die V-Klasse mit bis zu sieben Plätzen.",
      ],
      about: "Ischgl bildet mit dem Schweizer Samnaun die Silvretta Arena, eines der grössten Skigebiete der Alpen mit grenzüberschreitenden Abfahrten. Bekannt sind die «Top of the Mountain»-Konzerte zum Saisonstart und -ende sowie das lebhafte Après-Ski.",
      faq: [
        ["Fahren Sie auch nach Samnaun oder Galtür?", "Ja, Galtür, Kappl, See und das zollfreie Samnaun erreichen wir zum Kilometerpreis der jeweiligen Adresse."],
        ["Lohnt sich die Buchung für eine Gruppe?", "Ja – der Preis gilt pro Fahrzeug. In der V-Klasse reisen bis zu sieben Personen mit Skigepäck zum selben Festpreis."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Ischgl ins Paznaun, ohne Umsteigen. Festpreis, bis 7 Personen. Privater Transfer, online buchen.",
    },
    en: {
      name: "Ischgl", via: "via Feldkirch, the Arlberg tunnel and Landeck into the Paznaun valley",
      intro: [
        "The transfer from Zurich Airport to Ischgl takes around {DUR} – via Feldkirch and through the Arlberg tunnel, then from Landeck into the Paznaun valley. Your chauffeur drops you right at your hotel.",
        "For the trip to Austria all you need are valid travel documents. For groups with lots of gear we recommend the V-Class with up to seven seats.",
      ],
      about: "Together with Swiss Samnaun, Ischgl forms the Silvretta Arena, one of the largest ski areas in the Alps with cross-border runs. It is famous for the 'Top of the Mountain' concerts at the start and end of the season and for its lively après-ski.",
      faq: [
        ["Do you also drive to Samnaun or Galtür?", "Yes, Galtür, Kappl, See and duty-free Samnaun are served at the kilometre price for that address."],
        ["Is booking worthwhile for a group?", "Yes – the price is per vehicle. In the V-Class up to seven people with ski luggage travel for the same fixed price."],
      ],
      meta: "Private transfer from Zürich Airport to Ischgl in the Paznaun with no changes. Up to 7 passengers, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-soelden",
    de: {
      name: "Sölden", via: "über Feldkirch, den Arlbergtunnel und das Inntal ins Ötztal",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Sölden – über Feldkirch, den Arlbergtunnel und das Inntal, dann hinein ins Ötztal. Ihr Chauffeur bringt Sie und Ihr Gepäck bis vor die Hoteltür.",
        "Für die Fahrt nach Österreich genügen gültige Reisedokumente. Skigepäck und Kindersitze reisen kostenlos mit.",
      ],
      about: "Sölden ist mit seinen beiden Gletschern Rettenbach und Tiefenbach schneesicher von Herbst bis Frühling und Schauplatz des alljährlichen Weltcup-Auftakts. Auf dem Gaislachkogl befindet sich das 007 Elements, eine Erlebniswelt zum James-Bond-Film «Spectre», der hier gedreht wurde.",
      faq: [
        ["Fahren Sie auch zum Weltcup-Auftakt nach Sölden?", "Ja. Rund um das Weltcup-Wochenende ist der Verkehr im Ötztal dicht; buchen Sie früh, wir planen genügend Zeit ein."],
        ["Erreichen Sie auch Obergurgl oder Hochgurgl?", "Ja, beide Orte liegen hinter Sölden im Ötztal und sind zum Kilometerpreis der jeweiligen Adresse buchbar."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Sölden im Ötztal, ohne Umsteigen. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Sölden", via: "via Feldkirch, the Arlberg tunnel and the Inn valley into the Ötztal",
      intro: [
        "The transfer from Zurich Airport to Sölden takes around {DUR} – via Feldkirch, the Arlberg tunnel and the Inn valley, then into the Ötztal. Your chauffeur brings you and your luggage right to the hotel door.",
        "For the trip to Austria all you need are valid travel documents. Ski luggage and child seats travel free.",
      ],
      about: "With its two glaciers, Rettenbach and Tiefenbach, Sölden is snow-sure from autumn to spring and hosts the annual World Cup season opener. On the Gaislachkogl stands 007 Elements, an installation dedicated to the James Bond film 'Spectre', which was shot here.",
      faq: [
        ["Do you also drive to the World Cup opener in Sölden?", "Yes. Traffic in the Ötztal is heavy around the World Cup weekend; book early and we'll allow enough time."],
        ["Do you also reach Obergurgl or Hochgurgl?", "Yes, both lie beyond Sölden in the Ötztal and can be booked at the kilometre price for that address."],
      ],
      meta: "Private transfer from Zürich Airport to Sölden in the Ötztal with no changes. Ski luggage free, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-st-christoph",
    de: {
      name: "St. Christoph am Arlberg", via: "über Feldkirch und Bludenz bis zur Arlberg-Passhöhe",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach St. Christoph – über Feldkirch und Bludenz bis hinauf zur Passhöhe des Arlbergs auf 1'800 Meter. Ihr Chauffeur bringt Sie direkt vor Ihr Hotel.",
        "Für die Fahrt nach Österreich genügen gültige Reisedokumente; Ski- und Snowboardtaschen reisen kostenlos mit.",
      ],
      about: "Der kleine Weiler auf der Arlberg-Passhöhe geht auf ein Hospiz aus dem 14. Jahrhundert zurück. Heute liegt St. Christoph mitten in Ski Arlberg, mit direktem Pistenanschluss nach St. Anton, Stuben und weiter nach Lech und Zürs.",
      faq: [
        ["Ist die Arlberg-Passstrasse im Winter offen?", "Ja, die Passstrasse nach St. Christoph wird im Winter geräumt. Bei Lawinengefahr kann es kurzfristige Sperrungen geben; wir halten Sie auf dem Laufenden."],
        ["Fahren Sie direkt zum Hospiz-Hotel?", "Ja, zum Arlberg Hospiz und zu jedem anderen Hotel in St. Christoph."],
      ],
      meta: "Taxi vom Flughafen Zürich nach St. Christoph am Arlberg, bis vors Hotel. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "St. Christoph am Arlberg", via: "via Feldkirch and Bludenz up to the top of the Arlberg Pass",
      intro: [
        "The transfer from Zurich Airport to St. Christoph takes around {DUR} – via Feldkirch and Bludenz up to the top of the Arlberg Pass at 1,800 m. Your chauffeur takes you straight to your hotel.",
        "For the trip to Austria all you need are valid travel documents, and ski and snowboard bags travel free.",
      ],
      about: "The small hamlet at the top of the Arlberg Pass dates back to a 14th-century hospice. Today St. Christoph lies right in the middle of Ski Arlberg, with direct piste links to St. Anton, Stuben and on to Lech and Zürs.",
      faq: [
        ["Is the Arlberg Pass road open in winter?", "Yes, the pass road to St. Christoph is cleared in winter. High avalanche risk can cause short closures; we'll keep you informed."],
        ["Do you drive straight to the Hospiz hotel?", "Yes, to the Arlberg Hospiz and every other hotel in St. Christoph."],
      ],
      meta: "Private transfer from Zürich Airport to St. Christoph am Arlberg, to your hotel. ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-stuben",
    de: {
      name: "Stuben am Arlberg", via: "über Feldkirch und Bludenz ins Klostertal",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Stuben am Arlberg – über Feldkirch und Bludenz und durch das Klostertal an den Westfuss des Arlbergs. Ihr Chauffeur bringt Sie bis vor die Unterkunft.",
        "Stuben ist das ursprünglichste Dorf am Arlberg und ein Geheimtipp für Tiefschneefans. Skigepäck reist kostenlos mit; für Österreich genügen gültige Reisedokumente.",
      ],
      about: "Das kleine Dorf ist Geburtsort des Skipioniers Hannes Schneider und gilt als einer der schneereichsten Orte der Alpen. Über die Albonabahn und die Flexenbahn ist Stuben direkt mit St. Anton, Zürs und Lech im Skigebiet Ski Arlberg verbunden.",
      faq: [
        ["Ist Stuben mit dem übrigen Skigebiet verbunden?", "Ja, über die Albona- und die Flexenbahn erreichen Sie St. Anton, St. Christoph, Zürs und Lech auf Ski."],
        ["Fahren Sie auch ins Klostertal oder nach Klösterle?", "Ja, alle Orte im Klostertal erreichen wir zum Kilometerpreis der jeweiligen Adresse."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Stuben am Arlberg, bis zur Unterkunft. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Stuben am Arlberg", via: "via Feldkirch and Bludenz through the Kloster valley",
      intro: [
        "The transfer from Zurich Airport to Stuben am Arlberg takes around {DUR} – via Feldkirch and Bludenz and through the Kloster valley to the western foot of the Arlberg. Your chauffeur takes you right to your accommodation.",
        "Stuben is the most authentic village on the Arlberg and an insider tip for powder fans. Ski luggage travels free, and valid travel documents are all you need for Austria.",
      ],
      about: "The small village is the birthplace of ski pioneer Hannes Schneider and one of the snowiest places in the Alps. The Albona and Flexen lifts connect Stuben directly with St. Anton, Zürs and Lech in the Ski Arlberg area.",
      faq: [
        ["Is Stuben linked with the rest of the ski area?", "Yes, the Albona and Flexen lifts take you on skis to St. Anton, St. Christoph, Zürs and Lech."],
        ["Do you also drive into the Kloster valley or to Klösterle?", "Yes, every village in the Kloster valley is served at the kilometre price for that address."],
      ],
      meta: "Private transfer from Zürich Airport to Stuben am Arlberg, to your door. ski luggage free, fixed price per vehicle. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-montafon",
    de: {
      name: "Montafon", via: "über St. Margrethen, Feldkirch und Bludenz bis Schruns",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich ins Montafon – über das Rheintal, Feldkirch und Bludenz bis nach Schruns. Ihr Chauffeur bringt Sie direkt zu Ihrer Unterkunft in Schruns, Tschagguns, St. Gallenkirch oder Gaschurn.",
        "Der Preis auf dieser Seite gilt bis Schruns; für weiter hinten im Tal gelegene Orte berechnen wir den Kilometerpreis der genauen Adresse. Für Österreich genügen gültige Reisedokumente.",
      ],
      about: "Das Montafon ist ein rund 40 Kilometer langes Tal im Süden Vorarlbergs zwischen Rätikon, Silvretta und Verwall. Die Skigebiete Silvretta Montafon, Golm und Gargellen, die Silvretta-Hochalpenstrasse im Sommer und urige Dörfer machen das Tal zu einem Ganzjahresziel.",
      faq: [
        ["Für welchen Ort gilt der angezeigte Preis?", "Für Schruns, den Hauptort des Tals. Geben Sie bei der Buchung Ihre genaue Adresse an – der Preis wird dann für diese Strecke berechnet."],
        ["Fahren Sie auch nach Gargellen oder Partenen?", "Ja, alle Orte im Montafon erreichen wir direkt, zum Kilometerpreis der jeweiligen Adresse."],
      ],
      meta: "Taxi vom Flughafen Zürich ins Montafon, bis Schruns, Tschagguns oder Gaschurn. Festpreis, Gepäck inklusive. Privater Transfer, online buchen.",
    },
    en: {
      name: "Montafon", via: "via St. Margrethen, Feldkirch and Bludenz to Schruns",
      intro: [
        "The transfer from Zurich Airport to the Montafon takes around {DUR} – through the Rhine valley, Feldkirch and Bludenz to Schruns. Your chauffeur takes you straight to your accommodation in Schruns, Tschagguns, St. Gallenkirch or Gaschurn.",
        "The price on this page applies to Schruns; for villages further up the valley we calculate the kilometre price for your exact address. Valid travel documents are all you need for Austria.",
      ],
      about: "The Montafon is a valley around 40 km long in southern Vorarlberg, between the Rätikon, Silvretta and Verwall ranges. The Silvretta Montafon, Golm and Gargellen ski areas, the Silvretta High Alpine Road in summer and rustic villages make it a year-round destination.",
      faq: [
        ["Which village does the price shown apply to?", "To Schruns, the valley's main village. Enter your exact address when booking and the price is calculated for that route."],
        ["Do you also drive to Gargellen or Partenen?", "Yes, every village in the Montafon is served directly at the kilometre price for that address."],
      ],
      meta: "Private transfer from Zürich Airport to the Montafon – Schruns, Tschagguns or Gaschurn. fixed price per vehicle. Book online.",
    },
  },
  // ───────────── İtalya ─────────────
  {
    slug: "zurich-airport-to-livigno",
    de: {
      name: "Livigno", via: "über Chur, den Julier- oder Flüelapass und Zernez durch den Munt-la-Schera-Tunnel",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Livigno – über Chur und das Engadin bis Zernez und dann durch den einspurigen Munt-la-Schera-Tunnel ins italienische Hochtal. Ihr Chauffeur kennt die Strecke und die Tunnelzeiten.",
        "Für die Fahrt nach Italien genügen gültige Reisedokumente. Ski- und Snowboardtaschen reisen kostenlos mit.",
      ],
      about: "Livigno liegt auf rund 1'800 Metern in einem abgelegenen Hochtal der Lombardei und ist zollfreies Gebiet. Bei den Olympischen Winterspielen 2026 war Livigno Austragungsort der Freestyle- und Snowboardwettbewerbe; das Skigebiet ist für seine Snowparks bekannt.",
      faq: [
        ["Wann ist der Munt-la-Schera-Tunnel befahrbar?", "Der Tunnel ist einspurig und wird abwechselnd in beide Richtungen befahren. Ihr Chauffeur plant die Fahrt entsprechend ein."],
        ["Was gilt beim Zoll in Livigno?", "Livigno ist zollfreies Gebiet. Bei der Rückreise in die Schweiz gelten die Schweizer Freimengen; Ihr Chauffeur hält bei Bedarf am Zoll."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Livigno durch den Munt-la-Schera-Tunnel. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Livigno", via: "via Chur, the Julier or Flüela Pass and Zernez through the Munt la Schera tunnel",
      intro: [
        "The transfer from Zurich Airport to Livigno takes around {DUR} – via Chur and the Engadine to Zernez, then through the single-lane Munt la Schera tunnel into the Italian high valley. Your chauffeur knows the route and the tunnel timings.",
        "For the trip to Italy all you need are valid travel documents. Ski and snowboard bags travel free.",
      ],
      about: "Livigno lies at around 1,800 m in a remote high valley in Lombardy and is a duty-free zone. At the 2026 Winter Olympics it hosted the freestyle and snowboard events, and its ski area is known for its snow parks.",
      faq: [
        ["When can you drive through the Munt la Schera tunnel?", "The tunnel is single-lane with alternating one-way traffic. Your chauffeur plans the journey accordingly."],
        ["What about customs in Livigno?", "Livigno is duty-free. On returning to Switzerland the Swiss allowances apply; your chauffeur stops at customs if needed."],
      ],
      meta: "Private transfer from Zürich Airport to Livigno via the Munt la Schera tunnel. Ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-bormio",
    de: {
      name: "Bormio", via: "über Chur, das Engadin und Livigno bzw. je nach Saison über Tirano",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Bormio – über Chur und das Engadin und je nach Saison und Strassenlage via Livigno oder über den Berninapass und Tirano ins Veltlin. Ihr Chauffeur wählt die passende Route.",
        "Für die Fahrt nach Italien genügen gültige Reisedokumente. Ski- und Golfgepäck reisen kostenlos mit.",
      ],
      about: "Bormio im oberen Veltlin ist bekannt für die Stelvio-Piste, auf der bei den Olympischen Winterspielen 2026 die alpinen Herrenrennen ausgetragen wurden, und für seine Thermalbäder, die schon die Römer kannten. Im Sommer ist Bormio Ausgangspunkt für das Stilfserjoch.",
      faq: [
        ["Welche Route fährt der Chauffeur?", "Je nach Saison und Pässen über Livigno (Munt-la-Schera-Tunnel) oder über den Berninapass und Tirano. Der Festpreis bleibt gleich."],
        ["Fahren Sie direkt zu den Thermalbädern?", "Ja, zu den Bagni di Bormio, zur Therme im Ort und zu jedem Hotel in Bormio und Valdidentro."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Bormio im Veltlin, ohne Umsteigen. Festpreis, Skigepäck gratis. Privater Transfer, online buchen.",
    },
    en: {
      name: "Bormio", via: "via Chur, the Engadine and Livigno or, depending on season, via Tirano",
      intro: [
        "The transfer from Zurich Airport to Bormio takes around {DUR} – via Chur and the Engadine and, depending on season and road conditions, via Livigno or over the Bernina Pass and Tirano into the Valtellina. Your chauffeur chooses the right route.",
        "For the trip to Italy all you need are valid travel documents. Ski and golf luggage travel free.",
      ],
      about: "Bormio in the upper Valtellina is known for the Stelvio piste, which hosted the men's alpine races at the 2026 Winter Olympics, and for thermal baths already known to the Romans. In summer it is the starting point for the Stelvio Pass.",
      faq: [
        ["Which route does the chauffeur take?", "Depending on season and passes, via Livigno (Munt la Schera tunnel) or over the Bernina Pass and Tirano. The fixed price stays the same."],
        ["Do you drive straight to the thermal baths?", "Yes, to Bagni di Bormio, the spa in town and every hotel in Bormio and Valdidentro."],
      ],
      meta: "Private transfer from Zürich Airport to Bormio in the Valtellina with no changes. Ski luggage free, fixed price. Book online.",
    },
  },
  {
    slug: "zurich-airport-to-madesimo",
    de: {
      name: "Madesimo", via: "über Chur und im Sommer über den Splügenpass, im Winter über den San Bernardino und Chiavenna",
      intro: [
        "Rund {DUR} dauert der Transfer vom Flughafen Zürich nach Madesimo. Im Sommer fährt Ihr Chauffeur über den Splügenpass, im Winter – wenn der Pass gesperrt ist – durch den San-Bernardino-Tunnel und via Chiavenna hinauf ins Valle Spluga.",
        "Gepäck ist im Festpreis pro Fahrzeug enthalten, und für Italien genügen gültige Reisedokumente; für Gruppen steht die V-Klasse mit bis zu sieben Plätzen bereit.",
      ],
      about: "Madesimo liegt auf rund 1'550 Metern im Valle Spluga in der Lombardei. Das Skigebiet ist für den Canalone, eine der steilsten Abfahrten Italiens, und für Freeride-Gelände bekannt; im Sommer locken Wanderwege und der historische Splügenpass.",
      faq: [
        ["Ist der Splügenpass im Winter offen?", "Nein, der Splügenpass ist im Winter gesperrt. Wir fahren dann durch den San-Bernardino-Tunnel und via Chiavenna – ohne Mehrkosten für Sie."],
        ["Fahren Sie auch nach Campodolcino?", "Ja, Campodolcino und alle Orte im Valle Spluga erreichen wir zum Kilometerpreis der jeweiligen Adresse."],
      ],
      meta: "Taxi vom Flughafen Zürich nach Madesimo im Valle Spluga. Festpreis, ganzjährig ohne Umsteigen. Privater Transfer, online buchen.",
    },
    en: {
      name: "Madesimo", via: "via Chur and, in summer, over the Splügen Pass, in winter via the San Bernardino and Chiavenna",
      intro: [
        "The transfer from Zurich Airport to Madesimo takes around {DUR}. In summer your chauffeur drives over the Splügen Pass; in winter, when the pass is closed, through the San Bernardino tunnel and via Chiavenna up into the Valle Spluga.",
        "Luggage is included in the fixed price per vehicle, valid travel documents are all you need for Italy, and the V-Class with up to seven seats is available for groups.",
      ],
      about: "Madesimo lies at around 1,550 m in the Valle Spluga in Lombardy. Its ski area is known for the Canalone, one of Italy's steepest runs, and for freeride terrain; in summer hiking trails and the historic Splügen Pass beckon.",
      faq: [
        ["Is the Splügen Pass open in winter?", "No, the Splügen Pass is closed in winter. We then drive through the San Bernardino tunnel and via Chiavenna – at no extra cost to you."],
        ["Do you also drive to Campodolcino?", "Yes, Campodolcino and every village in the Valle Spluga are served at the kilometre price for that address."],
      ],
      meta: "Private transfer from Zürich Airport to Madesimo in the Valle Spluga. all year with no changes, fixed price. Book online.",
    },
  },
];

const build = (s: Side, de: boolean): RouteContent => ({
  intro: [...s.intro],
  aboutTitle: de ? `Über ${s.name}` : `About ${s.name}`,
  about: s.about,
  faq: [
    de
      ? [`Wie lange dauert der Transfer vom Flughafen Zürich nach ${s.name}?`, `Für die rund {KM} km rechnen wir mit etwa {DUR} – ${s.via}. Je nach Verkehr, Wetter und Strassenzustand kann die Fahrt länger dauern; wir planen einen Puffer ein.`]
      : [`How long does the transfer from Zurich Airport to ${s.name} take?`, `For the roughly {KM} km we allow around {DUR} – ${s.via}. Depending on traffic, weather and road conditions the drive can take longer; we plan in a buffer.`],
    de
      ? [`Was kostet ein Taxi vom Flughafen Zürich nach ${s.name}?`, `Ab CHF {PRICE} in der Business Class (Mercedes E-Klasse) – Festpreis pro Fahrzeug, nicht pro Person, inkl. MwSt. und Gebühren.`]
      : [`How much is a taxi from Zurich Airport to ${s.name}?`, `From CHF {PRICE} in Business Class (Mercedes E-Class) – a fixed price per vehicle, not per person, including VAT and fees.`],
    ...s.faq,
  ],
});

export const alpineRouteContent: Record<string, { de: RouteContent; en: RouteContent }> = Object.fromEntries(
  E.map((e) => [e.slug, { de: build(e.de, true), en: build(e.en, false) }]),
);

export const alpineRouteMeta: Record<string, { de: RouteMeta; en: RouteMeta }> = Object.fromEntries(
  E.map((e) => [e.slug, {
    de: { title: `Flughafen Zürich nach ${e.de.name} Taxi – Privater Transfer`, description: e.de.meta },
    en: { title: `Zürich Airport to ${e.en.name} Private Transfer`, description: e.en.meta },
  }]),
);
