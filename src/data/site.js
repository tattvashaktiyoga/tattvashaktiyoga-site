// ============================ EDIT ME ============================
// Single source of truth for the hub. Add a link by copying a line in `links`.
// A `type:"form"` link needs a matching entry in `forms`.
// Set GA_ID + WEBAPP_URL when you have them (blank = feature simply stays off).
// =================================================================
export const site = {
  name: "TATTVA SHAKTI YOGA",
  sub: "Guru · Shishya · Parampara",
  tagline: "Yoga rooted in Tantra and the classical texts — breath, calm, and healing.",
  signoff: "॥ SHIVOHAM ॥",

  GA_ID: import.meta.env.PUBLIC_PREVIEW ? "" : "G-LW2ETQ7QGN",        // GA4 id (analytics on; loads after cookie consent)
  META_PIXEL_ID: "1083751777597344",   // Meta Pixel (loads only after cookie consent; no advanced matching)
  WEBAPP_URL: "https://script.google.com/macros/s/AKfycbwhnfVyoPvF7ymlbBuypAagnBkn0zHjA0y-HnIYJMls7PGzIlt8RSGRONoPpos4hLUYyQ/exec",   // Apps Script /exec URL (native guide form + click logging)

  // Events auto-feed: paste the two "Publish to web -> CSV" links from the YS Events sheet.
  // Blank = the Events page uses the built-in list below (still auto-hides past dates).
  eventsCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQurwDFxEAjf94Per8cVx0Uo3xmliRXFq2DRg_98H7yaBg0OZ_RUQaHVEAiXPVniyPBLsdJyGiUOn8K/pub?gid=675903072&single=true&output=csv",     // published CSV of the "Events" tab
  settingsCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQurwDFxEAjf94Per8cVx0Uo3xmliRXFq2DRg_98H7yaBg0OZ_RUQaHVEAiXPVniyPBLsdJyGiUOn8K/pub?gid=301183497&single=true&output=csv",   // published CSV of the "Settings" tab (B1 = months ahead)
  eventsFallbackMonths: 6,
  // Weekly timetable + pricing: published CSV of the "Schedule" tab. Blank = use `schedule` below.
  scheduleCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQurwDFxEAjf94Per8cVx0Uo3xmliRXFq2DRg_98H7yaBg0OZ_RUQaHVEAiXPVniyPBLsdJyGiUOn8K/pub?gid=2000180042&single=true&output=csv",
  // Built-in fallback for the weekly timetable (the sheet's Schedule tab overrides it live).
  // key must match the Key column in the sheet. was = regular price in ₹/month (blank = no strike-through).
  schedule: [
    { key: "morning", name: "Morning sessions", days: "Mon, Wed & Fri", time: "6:00–7:00 AM IST", was: 2000, now: "FREE", show: true },
    { key: "evening", name: "Sunday evening (English)",    days: "Sunday",         time: "5:30 PM IST",      was: 1000, now: "FREE", show: true }
  ],
  // New-site calendar: published CSV of the "TSY Calendar" tab of the YS Events sheet. Blank = the built-in copy in src/data/calendar.js.
  calendarCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQurwDFxEAjf94Per8cVx0Uo3xmliRXFq2DRg_98H7yaBg0OZ_RUQaHVEAiXPVniyPBLsdJyGiUOn8K/pub?gid=1634425591&single=true&output=csv",   // TSY Calendar tab (published 4 Dec 2026)
  // Live class times (20 Dec 2026): published CSV of the "TSY Classes" tab. Read by src/components/ClassTimes.astro; blank = built-in times only.
  classTimesCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQurwDFxEAjf94Per8cVx0Uo3xmliRXFq2DRg_98H7yaBg0OZ_RUQaHVEAiXPVniyPBLsdJyGiUOn8K/pub?gid=1246326252&single=true&output=csv",
  statsCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQurwDFxEAjf94Per8cVx0Uo3xmliRXFq2DRg_98H7yaBg0OZ_RUQaHVEAiXPVniyPBLsdJyGiUOn8K/pub?gid=1155328677&single=true&output=csv",      // published CSV of the "Stats" tab (for a future "by the numbers" section)

  // Hero video: drop a calm 6–10s muted clip at /public/assets/hero.mp4 and set the path
  // below to turn the hero image into an autoplay video that settles on the still photo.
  // Blank = static photo only (recommended until you have a good, well-lit clip).
  heroVideo: "/assets/hero_v4.mp4",   // v4 (Full HD 1920x1080); autoplay muted; settles on hero-endingimage_v4.png

  // Phase 0.5 switch: set to true once the welcome video / YouTube push is live to show
  // the "Watch on YouTube" (red, primary) + "Join Free" (teal outline) hero CTA. false = single Join Free button.
  heroYouTubeCta: false,

  // Tattva Shakti Yoga Home hero: the Pancha Tattva video (space → air → fire → water → earth → emblem).
  // It plays once, then fades into the animated tattva wheel. Blank = the wheel only. Put the file in /public/assets/ and set the path, e.g. "/assets/tsy-hero.mp4".
  tsyHeroVideo: "/assets/hero/tsy-hero-a.mp4",
  tsyHeroPoster: "/assets/hero/tsy-hero-a-poster.jpg",

  forms: {
    shakti: { url: "https://docs.google.com/forms/d/e/1FAIpQLSdF5ib8TpBWRSy9AC2S5EigYn1itvVHiPHT8XaBpkOXQBxCsw/viewform", entry: "entry.1379156727" },
    heal:   { url: "https://docs.google.com/forms/d/e/1FAIpQLSc7w2bCU0zpoVQRrd5SDrQ2QstUF_4MHDyXXBCN5R1-6e0i8Q/viewform", entry: "entry.1672993159" }
  },

  // Native on-site registration (replaces the Google Forms once switched over).
  // waGroup = the WhatsApp sub-group link shown on the thank-you screen (blank = we say we'll message them).
  registration: {
    shakti: { path: "/sessions/register/",      defaultSource: "Website-Sessions", waGroup: "https://chat.whatsapp.com/Bw1tcHDpqcvJqFRCP2I2tp" },
    heal:   { path: "/nadi-shodhana/register/", defaultSource: "Website-Nadi",     waGroup: "https://chat.whatsapp.com/Bw1tcHDpqcvJqFRCP2I2tp" }  // 2 Jan 2027: workshops use the Updates group (old classes group); old HEAL group E4TK… retired
  },

  // One registration page per workshop / course: /register/<slug>/ (slugs in src/data/offerings.js).
  // waGroup = that offer's WhatsApp group (blank = the thank-you screen says we'll message them).
  // defaultSource = the SOURCE tag logged when the visitor has no ?src.
  offerRegistration: {
    "the-breath":                      { defaultSource: "Website-Breath",       waGroup: "" },
    "yoga-nidra":                      { defaultSource: "Website-Nidra",        waGroup: "" },
    "women-wellness-awareness":        { defaultSource: "Website-WomenTalk",    waGroup: "" },
    "stress-relief-intro":             { defaultSource: "Website-StressIntro",  waGroup: "" },
    "pancha-mahabhuta-shakti-kriya":   { defaultSource: "Website-PMSK",         waGroup: "" },
    "pranayama-and-chanting":          { defaultSource: "Website-Pranayama",    waGroup: "" },
    "pancha-tattva-yoga-intermediate": { defaultSource: "Website-PTY-Inter",    waGroup: "" },
    "women-wellness":                  { defaultSource: "Website-WomenCourse",  waGroup: "" },
    "stress-relief":                   { defaultSource: "Website-Stress",       waGroup: "" },
    "pancha-tattva-yoga-nidra":        { defaultSource: "Website-PTY-Nidra",    waGroup: "" }
  },

  contact: {
    general: "namaste@tattvashaktiyoga.com",
    workshops: "namaste@tattvashaktiyoga.com"
  },
  // The WhatsApp Community is the ANNOUNCEMENTS group only. It does NOT enrol anyone
  // in a specific session/workshop — those have their own sub-groups, entered via registration.
  whatsappCommunity: "https://chat.whatsapp.com/LVShguYTaB64N99IV1qMxf",
  // Direct 1:1 WhatsApp for quick questions near CTAs (wa.me needs country code, no +/spaces)
  whatsappCurrency: "https://wa.me/917065317849?text=" + encodeURIComponent("Namaste! The Tattva Shakti Yoga website shows me the wrong currency for where I live."),
  whatsappDirect: "https://wa.me/917065317849?text=" + encodeURIComponent("Namaste! I have a question about the Tattva Shakti Yoga sessions."),

  links: [
    { id: "about",   label: "About Tattva Shakti Yoga", type: "page", href: "/about/" },
    { id: "shakti",  label: "Book a FREE trial class", sub: "Live online · Mon · Wed · Fri", type: "page", href: "/sessions/register/" },
    { id: "heal",    label: "Nadi Shodhana — The Healing Breath", sub: "FREE workshop", type: "page", href: "/nadi-shodhana/" },
    { id: "breathe", label: "Yogic Breathing Guide", sub: "FREE PDF + workshop invite", type: "page", href: "/guide/" }
  ],

  socials: [
    { label: "YouTube",   icon: "brand-youtube",   color: "#FF0000", href: "https://www.youtube.com/@tattvashaktiyoga?sub_confirmation=1" },
    { label: "Instagram", icon: "brand-instagram", color: "#E1306C", href: "https://www.instagram.com/tattvashaktiyoga/" },
    { label: "Facebook",  icon: "brand-facebook",  color: "#1877F2", href: "https://www.facebook.com/tattvashaktiyoga" },
    { label: "WhatsApp",  icon: "brand-whatsapp",  color: "#25D366", href: "https://chat.whatsapp.com/LVShguYTaB64N99IV1qMxf" },
    { label: "Threads",   icon: "brand-threads",   color: "#000000", href: "https://www.threads.com/@tattvashaktiyoga" }
  ]
};

// ?src -> funnel SOURCE vocabulary (falls back to "Website")
export const SRC_MAP = {
  youtube: "YouTube", yt: "YouTube",
  "ad-a": "Ad-A-Brand", "ad-b": "Ad-B-Benefit",   // A/B creative attribution (Meta ads)
  ig: "IG-profile", "ig-profile": "IG-profile", instagram: "IG-profile",
  fb: "FB-profile", "fb-profile": "FB-profile", facebook: "FB-profile",
  threads: "Threads-profile", "threads-profile": "Threads-profile",
  wa: "WhatsApp", whatsapp: "WhatsApp",
  qr: "QR", email: "Email", website: "Website"
};
