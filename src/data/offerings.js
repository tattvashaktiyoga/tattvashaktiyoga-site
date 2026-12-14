// Offerings of Tattva Shakti Yoga. Source: "Offerings Framework" Claude Doc (Dec 2026).
// Prices are the doc's suggested prices: change them here only. inr / usd as numbers; null = FREE.
// USD rule: about 1.5 x INR at ~Rs 88/$; Rs 1,100 items stay at $15.

export const promise = [
  { t: "Focus on the Pancha Tattvas", s: "Every class works with the five elements", d: "Every class works with the five elements, earth, water, fire, air and space, in body and mind, so you understand why a practice helps and how to tailor it to your own make-up." },
  { t: "Small batches", s: "No more than 20 in a class", d: "No more than 20 people in a class, so the teacher can see everyone." },
  { t: "Personal attention", s: "Corrected by name, not a tile on a screen", d: "The teacher watches you and corrects you by name. You are not a small tile on a laptop screen that nobody looks at." },
  { t: "Talk to your teacher", s: "Ask questions, get answers the same day", d: "Ask questions before and after class, share how your body feels, and get an answer the same day, in class or on WhatsApp." },
  { t: "Teachers who know you", s: "A small family of teachers who come to know you", d: "A small family of teachers who come to know your name, your level and any health condition you have told them about." },
  { t: "Never miss out", s: "Missed a class? Join the other slot", d: "Missed the morning class? Join the other slot the same day." },
  { t: "Authentic teaching", s: "Rooted in the Guru–Shishya Parampara", d: "Rooted in the Guru–Shishya Parampara and the classical texts, not a fitness routine with Sanskrit names." }
];

// Times as IANA zone + local hour/minute so the page can show each visitor their own time.
export const slots = [
  { key: "india", name: "India morning", days: "Mon · Wed · Fri", tz: "Asia/Kolkata", h: 6, m: 0, label: "6:00 AM IST", lang: "", suits: "Also suits US evenings (the day before)" },
  { key: "us", name: "US morning", days: "Mon · Wed · Fri", tz: "America/New_York", h: 7, m: 0, label: "7:00 AM US Eastern", lang: "English", suits: "Also suits India evenings and UAE afternoons" }
];

export const classShape = "45 minutes: 2–3 min settle and breath, 30 min asana for the day's theme, 10 min pranayama and/or relaxation, 2 min closing chant.";

export const calendar = {
  head: ["Week", "Monday · General (newcomers join)", "Wednesday · Body theme", "Friday · Practice theme"],
  rows: [
    ["Week 1", "Full-body class", "Spine and back", "Strength and stamina"],
    ["Week 2", "Full-body class", "Hips and lower body", "Flexibility and stretching"],
    ["Week 3", "Full-body class", "Balance and core", "Pranayama and meditation"],
    ["Week 4", "Full-body class", "Neck, shoulders and upper body", "Relaxation and restorative practice"],
    ["Week 5", "Full-body class", "Joints and mobility", "Surya Namaskar flow"]
  ]
};

export const plans = [
  { key: "monthly", name: "Monthly", inr: 1100, usd: 15, per: "1 month", note: "" },
  { key: "quarterly", name: "Quarterly", inr: 2999, usd: 41, per: "3 months", note: "Save about 9%" },
  { key: "halfyearly", name: "Half-yearly", inr: 5499, usd: 75, per: "6 months", note: "Save about 17%" }
];
export const founding = { inr: 799, usd: 12, months: 3, window: "15 Jan – 14 Feb 2027", cap: 50 };

export const workshops = [
  { slug: "the-breath", name: "Breathe Better, Live Better", aka: ["The Breath"], len: "1 hr", inr: null, usd: null, often: "Every 2 months", what: "How breathing works, why it shapes stress, sleep and focus, and Yogic Breathing taught and practised in full.", next: "Leads to the Nadi Shodhana workshop, a Pancha Tattva Yoga (Basic) trial, and Swara Yoga with the Masters.", href: "/workshops/the-breath/" },
  { slug: "nadi-shodhana", page: "/nadi-shodhana/", name: "Nadi Shodhana · The Healing Breath", len: "1 hr", inr: null, usd: null, often: "Every 2 months", what: "The classical alternate-nostril breath: the Nadis, the mudra, the technique, the practice and the cautions.", next: "Leads to the Pranayama and Chanting course.", href: "/nadi-shodhana/register/" },
  { slug: "yoga-nidra", name: "Yoga Nidra", len: "45 min", inr: null, usd: null, often: "Monthly", what: "Guided yogic sleep for deep rest and a quieter mind.", next: "Leads to the Pancha Tattva Yoga Nidra and the Stress Relief course.", href: "/workshops/yoga-nidra/" },
  { slug: "women-wellness-awareness", name: "Women Wellness Awareness", len: "1 hr", inr: null, usd: null, often: "Every 2 months", what: "Awareness of women's health through the stages of life, with gentle practices.", next: "Leads to the Women Wellness course.", href: "/workshops/women-wellness-awareness/" },
  { slug: "stress-relief-intro", name: "Stress Relief · FREE intro", len: "About 1 hr", inr: null, usd: null, often: "New dates on the calendar", what: "How stress starts in the mind and shows in the breath and body, with three simple practices to calm it.", next: "Leads to the Stress Relief course.", href: "/workshops/stress-relief-intro/" },
  { slug: "pancha-mahabhuta-shakti-kriya", page: "/pancha-mahabhuta-shakti-kriya/", name: "Pancha Mahabhuta Shakti Kriya", len: "2 × 2 hrs, one weekend", inr: 1100, usd: 15, often: "Monthly", what: "Practices to balance the five elements, earth, water, fire, air and space, in body and mind.", next: "Open to all; leads to Tattva Shakti Vigyaan with the Masters, 1:1 guidance and retreats.", href: "/register/pancha-mahabhuta-shakti-kriya/" }
];

// Special sessions (intro shown above them on the Offerings page)
export const specialsIntro = "From time to time, Tattva Shakti Yoga brings you special sessions to deepen your practice and keep step with the yogic calendar: full moons, festivals and seasonal practices from our lineage.";
export const specials = [
  { name: "Moon Meditation", when: "On selected full-moon days", len: "30 min", who: "FREE and open to all" },
  { name: "Pancha Tattva Dharana Kriya", when: "Once in 3 months", len: "45 min", who: "FREE for members, students and alumni; newcomers at a nominal contribution" }
];

// page = its own info page, where one exists · slug = the registration page /register/<slug>/ (Nadi Shodhana keeps /nadi-shodhana/register/)
export const courses = [
  { slug: "pranayama-and-chanting", href: "/courses/pranayama-and-chanting/", name: "Pranayama and Chanting", len: "2 months", sched: "Mon · Wed · Fri, 7:00–7:30 AM IST", tz: "Asia/Kolkata", h: 7, m: 0, inr: 2000, usd: 27, alt: "or ₹1,100 / $15 a month", who: "Only for those who have learnt Nadi Shodhana with us" },
  { slug: "pancha-tattva-yoga-intermediate", href: "/courses/pancha-tattva-yoga-intermediate/", name: "Pancha Tattva Yoga (Intermediate)", len: "2 months", sched: "Weekends", inr: 2000, usd: 27, alt: "or ₹1,100 / $15 a month", who: "Open: the next step after Pancha Tattva Yoga (Basic), leading to Pancha Mahabhuta Shakti Kriya and Tattva Shakti Vigyaan" },
  { slug: "women-wellness", href: "/courses/women-wellness/", name: "Women Wellness", len: "1 month", sched: "Weekends", inr: 1100, usd: 15, alt: "", who: "Women, after the FREE awareness workshop" },
  { slug: "stress-relief", href: "/courses/stress-relief/", name: "Stress Relief", len: "1 month", sched: "Weekends", inr: 1100, usd: 15, alt: "", who: "Open to all" },
  { slug: "pancha-tattva-yoga-nidra", href: "/courses/pancha-tattva-yoga-nidra/", name: "Pancha Tattva Yoga Nidra", len: "4 sessions of 45 min", sched: "Weekends", inr: 499, usd: 8, alt: "", who: "Open to all" }
];

export const personal = [
  { name: "Consultation", what: "60 min: health history, goals and a first practice plan", inr: 1500, usd: 25 },
  { name: "Guided practice", what: "4 × 60 min over a month, with a written practice plan", inr: 5000, usd: 85 },
  { name: "Yoga therapy", what: "8 × 60 min over 6–8 weeks, plan adjusted each week, WhatsApp check-ins", inr: 9000, usd: 150 }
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
    items: [{ n: "Pancha Tattva Yoga · Trial class", href: "/sessions/register/" }, { n: "Breathe Better, Live Better", href: "/workshops/the-breath/" }, { n: "Nadi Shodhana", href: "/nadi-shodhana/" }, { n: "Yoga Nidra", href: "/workshops/yoga-nidra/" }, { n: "Women Wellness talk", href: "/workshops/women-wellness-awareness/" }, { n: "Stress Relief intro", href: "/workshops/stress-relief-intro/" }],
    gain: ["Calmer breath", "A first take-away practice", "A feel for our teaching"] },
  { step: "Regular practice", name: "Practise", href: "#classes",
    items: [{ n: "Pancha Tattva Yoga (Basic)", href: "/pancha-tattva-yoga/" }, { n: "Pranayama and Chanting", href: "/courses/pranayama-and-chanting/" }, { n: "Women Wellness", href: "/courses/women-wellness/" }, { n: "Stress Relief", href: "/courses/stress-relief/" }, { n: "Pancha Tattva Yoga Nidra", href: "/courses/pancha-tattva-yoga-nidra/" }],
    gain: ["Regular practice", "Strength and flexibility", "Better sleep and a calmer mind", "Understanding of the Pancha Tattvas", "Stress: its causes and therapeutic practices"], main: true },
  { step: "Deeper practice", name: "Deepen", href: "#courses",
    items: [{ n: "Pancha Tattva Yoga (Intermediate)", href: "/courses/pancha-tattva-yoga-intermediate/" }, { n: "Pancha Mahabhuta Shakti Kriya", href: "/pancha-mahabhuta-shakti-kriya/" }, { n: "1:1 and Yoga therapy", href: "/personal/" }],
    gain: ["Regular practice", "Deeper understanding of the Pancha Tattvas in your physical and mental make-up", "Practice fitted to your make-up", "Lasting changes at the physical, mental and emotional planes"] },
  { step: "Sadhana", name: "Awaken", href: "#deeper",
    items: [{ n: "Pancha Tattva Yoga Retreats", href: "/retreats/" }, { n: "Swara Yoga · with the Masters", href: "https://shaktimultiversity.com/course/swar-yoga-basic", ext: true }, { n: "Tattva Shakti Vigyaan · with the Masters", href: "https://shaktimultiversity.com/course/tattva-shakti-vigyaan-first-initiation", ext: true }],
    gain: ["Lifestyle changes and personal mastery through personal guidance", "The five elements brought into balance", "Deep rest in silence, nature and satsang", "Spiritual guidance from the Living Masters of an unbroken, sacred Guru lineage"] }
];

// Courses with the Masters at Shakti Multiversity (chips in "Go deeper"; open their pages in a new tab)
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
