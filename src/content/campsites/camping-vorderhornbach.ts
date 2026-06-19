import type { CampsiteConfig } from "../types";

/**
 * Lechtal Camping Vorderhornbach — honest config aus raw/digest + images/manifest.
 * Bilderarmer Lead: nur 4 verwertbare eigene Fotos (Winter-/Bergbild als og:image,
 * 2 Hütten-Innenräume) + Logo + ADAC-Award. Fremde camping.info-Thumbnails, der
 * Lageplan und alle <800px-Bilder wurden bewusst NICHT verwendet (siehe REPORT.md).
 */
const IMG = "/campsites/camping-vorderhornbach";

const campsite: CampsiteConfig = {
  name: "Lechtal Camping Vorderhornbach",
  shortName: "Vorderhornbach",
  slug: "camping-vorderhornbach",
  ort: "Vorderhornbach",
  region: "Tirol",
  brandKind: "Naturcamping",
  regionLong: "Naturpark Tiroler Lechtal · Tirol · Österreich",

  heroVariant: "center",

  claim: "Naturcamping am Hornbach und Lech",
  claimEmphasis: "am Hornbach und Lech",
  emailDetail: "euer Naturerlebnisbad mit Bergquellwasser",
  intro:
    "Ein kleiner Naturcampingplatz mitten im Naturpark Lechtal — zwischen Lechtaler und Allgäuer Alpen, am wilden Hornbach. Dein ruhiges Basislager für Berge und Wasser von April bis Oktober.",

  logo: { src: `${IMG}/logo.png`, alt: "Logo Lechtal Camping Vorderhornbach" },

  statement: {
    text: "Unser Badeteich wird allein von der Bergquelle der Grubachspitze gespeist — ganz ohne Chemie.",
    emphasis: "ganz ohne Chemie",
  },

  // Keine eigenen, verwertbaren Außen-/Amenity-Fotos in der Library → Pillar-Block bleibt leer
  // (Sektion blendet sich aus). Die Stärken stehen ehrlich in den USPs + im Vertrauensband.
  pillars: [],

  usps: [
    "Eigenes Bergquell-Badebad",
    "Urige Hütten zu mieten",
    "50 Naturstellplätze",
    "Mitten im Naturpark Lechtal",
    "Lechtal Aktiv-Card inklusive",
    "Am Lech-Rad- & Wanderweg",
  ],

  trust: {
    heading: "Klein, ruhig und mitten in der Natur",
    headingEmphasis: "mitten in der Natur",
    intro:
      "Rund 50 Stellplätze, ein chemiefreier Bergquell-Badeteich und urige Hütten — dazu Sanitäranlagen, WLAN, Aufenthaltsraum und das Bistro mit Sonnenterrasse und Bergblick.",
  },

  awards: [
    { label: "ADAC Klassifikation 2025 · Tipp · 4 Sterne", image: { src: `${IMG}/adac-tipp-2025.png`, alt: "ADAC Tipp 2025 — 4 Sterne" } },
  ],

  saison: { von: "April", bis: "Oktober" },

  hero: {
    aerial: { src: `${IMG}/hero-lechtal-berge.webp`, alt: "Lageplan des Lechtal Camping Vorderhornbach mit Naturerlebnisbad Badino, Stellplätzen und Hütten am Hornbach" },
  },

  // Camping-Showcase ohne eigene Amenity-Fotos → leer (Sektion blendet sich aus).
  camping: {
    heading: "Camping am Hornbach",
    intro:
      "Naturstellplätze von rund 30 bis 128 m² und eine Zeltwiese direkt am Wasser — für Zelt, Wohnwagen und Wohnmobil.",
    features: [],
  },

  mobilheime: {
    heading: "Urige Hütten zum Mieten",
    intro:
      "Neu am Platz: kleine Holzhütten für ein bis vier Personen, mitten in der Natur — ideal, wenn du ohne eigenes Zelt anreist.",
    items: [
      {
        name: "Hütte Resi",
        kind: "Stockbett-Hütte · 1–4 Personen",
        text: "Urige Hütte mit Stockbett für ein bis vier Gäste — gemütlich eingerichtet, mitten in der Natur.",
        image: { src: `${IMG}/huette-resi.webp`, alt: "Innenraum der Hütte Resi — Stockbett mit Tiroler Hirsch-Bettwäsche, Geweihdeko und Fell auf dem Boden" },
        features: ["1–4 Personen", "Stockbett"],
      },
      {
        name: "Hütte Heidi",
        kind: "Stockbett-Hütte · 1–4 Personen",
        text: "Kleine Holzhütte mit zwei Stockbetten für bis zu vier Personen — Schlafsack mitbringen, den Rest macht die Natur.",
        image: { src: `${IMG}/huette-heidi.webp`, alt: "Innenraum der Hütte Heidi — Holz-Stockbett mit karierter Bettwäsche und Geweih an der Holzwand" },
        features: ["1–4 Personen", "2 Stockbetten", "Schlafsack mitbringen"],
      },
    ],
  },

  anreise: {
    heading: "Dein Weg ins Lechtal",
    modes: [
      { title: "Mit dem Auto", text: "Über die Fernpassstraße B179 ins Tiroler Lechtal, dann Richtung Steeg bis Vorderhornbach 113 — Parkplätze am Platz." },
      { title: "Mit Bahn & Bus", text: "Bahnhof Reutte in Tirol, weiter mit dem Lechtal-Bus Richtung Steeg bis Vorderhornbach — Abholung auf Anfrage." },
      { title: "Lage", text: "Mitten im Naturpark Tiroler Lechtal, direkt am Lechwanderweg und Lechradweg zwischen Lechtaler und Allgäuer Alpen." },
    ],
  },

  // Keine 4 verwertbaren, ungenutzten Fotos übrig → Galerie bleibt leer (Sektion blendet sich aus).
  galerie: {
    heading: "Rund um den Platz",
    headingEmphasis: "den Platz",
    intro: "Ein paar Eindrücke aus dem Lechtal rund um Vorderhornbach.",
    tag: "Naturpark Lechtal",
    images: [],
  },

  booking: {
    heading: "Sichere dir deinen Platz am Lech",
    headingEmphasis: "deinen Platz am Lech",
    intro:
      "Wähle Zeitraum und Personen — die Buchung läuft über den Online-Kalender, gerne auch direkt per Telefon oder E-Mail.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreise lt. Preisliste 2018 für 2 Personen, inkl. Kurtaxe, Lechtal Aktiv-Card & Eintritt Naturerlebnisbad; Strompauschale 3 € / Tag extra. Hütten auf Anfrage — bitte aktuelle Preise bestätigen.",
    highlight: {
      title: "Bad & Aktiv-Card inklusive",
      text: "Eintritt ins Naturerlebnisbad Badino und die Lechtal Aktiv-Card sind im Stellplatzpreis enthalten.",
    },
    categories: [
      { id: "stellplatz", label: "Stellplatz", perNight: 33.5, perExtraGuest: 8 },
      { id: "zelt", label: "Zeltplatz", perNight: 23, perExtraGuest: 8 },
      { id: "huette", label: "Hütte" },
    ],
  },

  kontakt: {
    coords: { lat: 47.367213, lng: 10.546259 },
    tel: "+43 676 4308480",
    telHref: "tel:+436764308480",
    mail: "lechtalcamping@gmail.com",
    adresse: "Vorderhornbach 113 · 6645 Vorderhornbach · Tirol",
  },

  languages: ["DE"],

  nav: [
    { label: "Hütten", href: "#mobilheime" },
    { label: "Anreise", href: "#anreise" },
    { label: "Preise", href: "#booking" },
  ],
};

export default campsite;
