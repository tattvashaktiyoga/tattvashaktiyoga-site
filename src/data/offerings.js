// Offerings of Tattva Shakti Yoga. Source: "Offerings Framework" Claude Doc (Dec 2026).
// Prices are the doc's suggested prices: change them here only. inr / usd as numbers; null = FREE.
// USD rule (2 Jan 2027, Ashish): $ ≈ ₹ ÷ 36.5, rounded (₹1,100 = $30, ₹2,000 = $55, ₹499 = $14, ₹1,500 = $40, ₹5,000 = $135, ₹9,000 = $245).
// Exception (27 Dec 2026, Ashish): Pancha Tattva Yoga plans in USD are $30 a month, $82 quarterly, $150 half-yearly, $275 yearly (same savings as INR). Yearly ₹9,999 / $275 added 1 Jan 2027.

export const promise = [
  { t: "Focus on the Pancha Tattvas", s: "Every class works with the five elements", d: "Every class works with the five elements, earth, water, fire, air and space, in body and mind, so you understand why a practice helps and how to tailor it to your own make-up." },
  { t: "Small batches", s: "No more than 20 in a class", d: "No more than 20 people in a class, so the teacher can see everyone." },
  { t: "Guided live", s: "A teacher who can see and guide the class", d: "Classes are live, so the teacher can see the group and guide the practice as it happens, not a recorded video." },
  { t: "Talk to your teacher", s: "Room to ask questions", d: "Ask questions before and after class and share how your body feels, in class or on WhatsApp." },
  { t: "Teachers who know you", s: "A small family of teachers who come to know you", d: "A small family of teachers who come to know your level and any health condition you have told them about." },
  { t: "Never miss out", s: "Missed a class? Join the other slot", d: "Missed the morning class? Join the other slot the same day." },
  { t: "Authentic teaching", s: "Rooted in the Guru–Shishya Parampara", d: "Rooted in the Guru–Shishya Parampara and the classical texts, not a fitness routine with Sanskrit names." }
];

// Times as IANA zone + local hour/minute so the page can show each visitor their own time.
export const slots = [
  { key: "india", name: "India morning", days: "Mon · Wed · Fri", tz: "Asia/Kolkata", h: 6, m: 15, label: "6:15 AM IST", lang: "", suits: "Also suits US evenings (the day before)" },
  { key: "us", name: "US morning", days: "Mon · Wed · Fri", tz: "America/New_York", h: 8, m: 0, label: "8:00 AM US Eastern", lang: "English", suits: "Also suits India evenings and late afternoons in the UAE" }
];

export const classShape = "45 minutes of breathwork, asanas, pranayama, relaxation and meditation.";

// Weekly rhythm (agreed 17 Dec 2026; detail in the Offerings doc, Course Content tab):
// Monday = a general class on all five Tattvas (best day for newcomers); Wednesday and Friday = one Tattva per session,
// Prithvi → Jala → Agni → Vayu → Akasha, then the cycle repeats. DRAFT for discussion (17 Dec 2026): tattvaCycle is NOT shown
// on the site yet; publish by adding it back to the Pancha Tattva Yoga page and FAQ once agreed. Classes begin Monday 1 February 2027.
export const ptyStart = "Monday 1 February 2027";
export const tattvaCycle = [
  { n: "Prithvi", en: "earth", focus: "stability and grounding" },
  { n: "Jala", en: "water", focus: "flow and ease in the hips and spine" },
  { n: "Agni", en: "fire", focus: "energy, core and digestion" },
  { n: "Vayu", en: "air", focus: "breath, chest and openness" },
  { n: "Akasha", en: "space", focus: "stillness and inner awareness" }
];

export const plans = [
  { key: "monthly", name: "Monthly", inr: 1100, usd: 30, per: "1 month", pm: "Pay month to month", note: "" },
  { key: "quarterly", name: "Quarterly", inr: 2999, usd: 82, per: "3 months", pm: "₹1,000 / $27 a month", note: "Save about 9%" },
  { key: "halfyearly", name: "Half-yearly", inr: 5499, usd: 150, per: "6 months", pm: "₹917 / $25 a month", note: "Save about 17%" },
  { key: "yearly", name: "Yearly", inr: 9999, usd: 275, per: "12 months", pm: "₹833 / $23 a month", note: "Save about 24%" }
];
export const founding = { inr: 799, usd: 22, months: 3, window: "15 Jan – 29 Jan 2027", cap: 30, until: "2027-01-29T23:59:59+05:30" };

export const workshops = [
  { slug: "the-breath", name: "Breathe Better, Live Better", aka: ["The Breath"], len: "1 hr", inr: null, usd: null, often: "Every 2 months", what: "How breathing works, why it shapes stress, sleep and focus, and Yogic Breathing taught and practised in full.", next: "Leads to the Nadi Shodhana workshop, a Pancha Tattva Yoga (Basic) trial, and Swara Yoga with the Masters.", href: "/workshops/the-breath/" },
  { slug: "nadi-shodhana", page: "/nadi-shodhana/", name: "Nadi Shodhana · The Healing Breath", len: "1 hr", inr: null, usd: null, often: "Every 2 months", what: "The classical alternate-nostril breath: the Nadis, the mudra, the technique, the practice and the cautions.", next: "Leads to the Pranayama and Chanting course.", href: "/nadi-shodhana/register/" },
  { slug: "yoga-nidra", later: true, name: "Yoga Nidra", len: "45 min", inr: null, usd: null, often: "Monthly", what: "Guided yogic sleep for deep rest and a quieter mind.", next: "Leads to the Pancha Tattva Yoga Nidra and the Stress Relief course.", href: "/workshops/yoga-nidra/" },
  { slug: "women-wellness-awareness", later: true, name: "Women Wellness Awareness", len: "1 hr", inr: null, usd: null, often: "Every 2 months", what: "Awareness of women's health through the stages of life, with gentle practices.", next: "Leads to the Women Wellness course.", href: "/workshops/women-wellness-awareness/" },
  { slug: "stress-relief-intro", name: "Stress Relief · FREE intro", len: "About 1 hr", inr: null, usd: null, often: "New dates on the calendar", what: "How stress starts in the mind and shows in the breath and body, with three simple practices to calm it.", next: "Leads to the Stress Relief course.", href: "/workshops/stress-relief-intro/" },
  { slug: "pancha-mahabhuta-shakti-kriya", page: "/pancha-mahabhuta-shakti-kriya/", name: "Pancha Mahabhuta Shakti Kriya", len: "2 × 2 hrs, one weekend", inr: 1100, usd: 30, often: "Monthly", what: "Practices to balance the five elements, earth, water, fire, air and space, in body and mind.", next: "Open to all; leads to Tattva Shakti Vigyaan with the Masters, 1:1 guidance and retreats.", href: "/register/pancha-mahabhuta-shakti-kriya/" }
];

// Special sessions (intro shown above them on the Offerings page)
export const specialsIntro = "From time to time, Tattva Shakti Yoga brings you special sessions to deepen your practice and keep step with the yogic calendar: full moons, festivals and seasonal practices from our lineage.";
export const specials = [
  { name: "Moon Meditation", when: "On selected full-moon days", len: "30 min", who: "FREE and open to all" },
  { name: "Pancha Tattva Dharana Kriya", when: "Once in 3 months", len: "45 min", who: "FREE for members, students and alumni; newcomers at a nominal contribution" }
];

// page = its own info page, where one exists · slug = the registration page /register/<slug>/ (Nadi Shodhana keeps /nadi-shodhana/register/)
export const courses = [
  { slug: "pranayama-and-chanting", href: "/courses/pranayama-and-chanting/", name: "Pranayama and Chanting", len: "6 weeks", sched: "Mon · Wed · Fri, 7:15–7:55 AM IST", ctLabel: "7:15–7:55 AM IST", tz: "Asia/Kolkata", h: 7, m: 15, inr: 2000, usd: 55, alt: "", who: "Only for those who have learnt Nadi Shodhana with us" },
  { slug: "pancha-tattva-yoga-intermediate", href: "/courses/pancha-tattva-yoga-intermediate/", name: "Pancha Tattva Yoga (Intermediate)", len: "2 months", sched: "Weekends", inr: 2000, usd: 55, alt: "or ₹1,100 / $30 a month", who: "Open: the next step after Pancha Tattva Yoga (Basic), leading to Pancha Mahabhuta Shakti Kriya and Tattva Shakti Vigyaan" },
  { slug: "women-wellness", later: true, href: "/courses/women-wellness/", name: "Women Wellness", len: "1 month", sched: "Weekends", inr: 1100, usd: 30, alt: "", who: "Women, after the FREE awareness workshop" },
  { slug: "stress-relief", href: "/courses/stress-relief/", name: "Stress Relief", len: "1 month", sched: "Weekends", inr: 1100, usd: 30, alt: "", who: "Open to all" },
  { slug: "pancha-tattva-yoga-nidra", later: true, href: "/courses/pancha-tattva-yoga-nidra/", name: "Pancha Tattva Yoga Nidra", len: "4 sessions of 45 min", sched: "Weekends", inr: 499, usd: 14, alt: "", who: "Open to all" }
];

export const personal = [
  { name: "Consultation", what: "60 min: health history, goals and a first practice plan", inr: 1500, usd: 40 },
  { name: "Guided practice", what: "4 × 60 min over a month, with a written practice plan", inr: 5000, usd: 135 },
  { name: "Yoga therapy", what: "8 × 60 min over 6–8 weeks, plan adjusted each week, WhatsApp check-ins", inr: 9000, usd: 245 }
];

export const retreats = [
  { name: "Weekend retreat", len: "2 days, 1 night", where: "India (venue to be announced)", core: "Introduction to the yogic lifestyle, cleansing practices, silence, pranayama and chanting, Nadi Shodhana, satsang" },
  { name: "Himalayan retreat", len: "5 days", where: "Anand Shakti Ashram, near Dehradun", core: "Ashram living, daily sadhana, silence, nature walks, Pancha Mahabhuta Shakti Kriya, Tantra and the classical texts, seva, satsang with the Masters" },
  { name: "Women's retreat", len: "3 days", where: "To be announced", core: "Women's wellness practices, Yoga Nidra, circle sharing" }
];

export const corporate = [
  { name: "Breathe and Reset", len: "30 min", fmt: "Online", what: "Yogic Breathing, a 3-minute reset before meetings, two desk stretches, a wind-down breath for sleep, a practice card" },
  { name: "Stress to Calm", len: "60 min", fmt: "Online or on-site", what: "Yogic Breathing and Yoga Nidra; why breath calms the nervous system" },
  { name: "Desk Yoga", len: "30 min", fmt: "Online or on-site", what: "Release for neck, shoulders, eyes and back at the desk" },
  { name: "Focus for Leaders", len: "60–90 min", fmt: "On-site", what: "Breath for focus and decisions; Nadi Shodhana basics" },
  { name: "Women's Wellness (8 March)", len: "60 min", fmt: "Online or on-site", what: "Women's health practices and awareness" },
  { name: "International Yoga Day (21 June)", len: "45–60 min", fmt: "On-site or online", what: "A full guided practice for all staff" },
  { name: "4-week Wellness Series", len: "4 × 45 min", fmt: "Online", what: "One session a week, with a practice sheet each week" }
];

export const webinars = [
  { name: "Breathe Your Way out of Stress", len: "45 min" },
  { name: "Sleep Better, the Yogic Way", len: "45 min" },
  { name: "Healthy Spine for Desk Workers", len: "45 min" },
  { name: "Focus and Calm with Nadi Shodhana", len: "60 min" },
  { name: "Women's Health and Hormonal Balance", len: "60 min" },
  { name: "Yoga beyond Exercise: the Ancient Science of Wellbeing", len: "45 min" },
  { name: "International Yoga Day Live", len: "45 min" }
];

// The offer ladder: what you practise and what you gain at each step (mirrors the doc's diagram).
export const path = [
  { step: "FREE", name: "Discover", href: "#workshops",
    items: [{ n: "Pancha Tattva Yoga · Trial class", href: "/sessions/register/" }, { n: "Breathe Better, Live Better", href: "/workshops/the-breath/" }, { n: "Nadi Shodhana", href: "/nadi-shodhana/" }, { n: "Stress Relief intro", href: "/workshops/stress-relief-intro/" }],
    gain: ["Calmer breath", "A take-away practice", "A feel for our teaching"] },
  { step: "Regular practice", name: "Practise", href: "#classes",
    items: [{ n: "Pancha Tattva Yoga (Basic)", href: "/pancha-tattva-yoga/" }, { n: "Pranayama and Chanting", href: "/courses/pranayama-and-chanting/" }, { n: "Stress Relief", href: "/courses/stress-relief/" }],
    gain: ["Regular practice", "Strength and flexibility", "Better sleep, calmer mind", "The Pancha Tattvas explained", "Tools for stress"], main: true },
  { step: "Deeper practice", name: "Deepen", href: "#courses",
    items: [{ n: "Pancha Tattva Yoga (Intermediate)", href: "/courses/pancha-tattva-yoga-intermediate/" }, { n: "Pancha Mahabhuta Shakti Kriya", href: "/pancha-mahabhuta-shakti-kriya/" }, { n: "1:1 and Yoga therapy", href: "/personal/" }],
    gain: ["The Pancha Tattvas in your make-up", "Practice fitted to you", "Lasting change in body, mind and emotions"] },
  { step: "Sadhana", name: "Awaken", href: "#deeper",
    items: [{ n: "Pancha Tattva Yoga Retreats", href: "/retreats/" }, { n: "Swara Yoga · with the Masters", href: "https://shaktimultiversity.com/course/swar-yoga-basic", ext: true }, { n: "Tattva Shakti Vigyaan · with the Masters", href: "https://shaktimultiversity.com/course/tattva-shakti-vigyaan-first-initiation", ext: true }],
    gain: ["Personal mastery, with guidance", "The five elements in balance", "Silence, nature and satsang", "Guidance from the Living Masters"] }
];

// Courses with the Masters at Shakti Multiversity (chips in "Go deeper"; open their pages in a new tab)
// Offerings marked later: true are kept for later (14 Dec 2026): not shown, no pages, not in the sitemap.
export const live = (o) => !o.later;
export const laterNames = [...workshops, ...courses].filter((o) => o.later).map((o) => o.name);

export const mastersCourses = [
  { n: "Swara Yoga", href: "https://shaktimultiversity.com/course/swar-yoga-basic" },
  { n: "Tattva Shakti Vigyaan", href: "https://shaktimultiversity.com/course/tattva-shakti-vigyaan-first-initiation" }
];

export const retreatsWhy = "A few days where practice becomes the day itself: silence, nature, simple living and satsang, in a small group close to the lineage. You return with a deeper practice and a calmer mind.";

// One page per workshop / course: /workshops/<slug>/ and /courses/<slug>/ (details + form). Nadi Shodhana and
// Pancha Mahabhuta Shakti Kriya keep an info page + a registration page. Old /register/<slug>/ links forward.
export function registerPath(slug) {
  if (slug === "nadi-shodhana") return "/nadi-shodhana/register/";
  if (slug === "pancha-mahabhuta-shakti-kriya") return "/register/pancha-mahabhuta-shakti-kriya/";
  return (courses.some((c) => c.slug === slug) ? "/courses/" : "/workshops/") + slug + "/";
}
// Match a calendar title to an offer (used by /calendar/ and the registration pages' "next date")
export function offerForTitle(title) {
  const t = String(title || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const all = [...workshops.map((w) => ({ ...w, kind: "workshop" })), ...courses.map((c) => ({ ...c, kind: "course" }))];
  // longest name first, so "Pancha Tattva Yoga Nidra" wins over "Yoga Nidra"
  // each offer can also match its former names (aka), e.g. "The Breath" (renamed 11 Dec 2026)
  const norm = (x) => x.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const names = all.flatMap((o) => [o.name, ...(o.aka || [])].map((n) => ({ o, n: norm(n) })));
  const hit = names.sort((a, b) => b.n.length - a.n.length).find((x) => t.startsWith(x.n));
  return hit ? hit.o : null;
}
