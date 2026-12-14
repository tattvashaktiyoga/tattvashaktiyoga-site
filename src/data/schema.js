// Structured data for Google rich results (14 Dec 2026): Course, Event and Person.
// Base.astro adds these to its JSON-LD graph when a page passes `schema`.
// Events come from the built-in calendar (src/data/calendar.js): only rows with Status "Scheduled",
// a date in the future and a time like "7:00 PM IST", so nothing unconfirmed is announced to Google.
import { calendar } from './calendar.js';
import { offerForTitle } from './offerings.js';

const org = (SITE) => ({ "@id": SITE + "#org" });

export function courseSchema(o, SITE, path) {
  const c = {
    "@type": "Course",
    "name": o.name,
    "description": String(o.what || o.who || o.name).replace(/<[^>]+>/g, ''),
    "url": SITE + path.replace(/^\//, ''),
    "provider": org(SITE),
    "inLanguage": "en",
    "hasCourseInstance": { "@type": "CourseInstance", "courseMode": "Online", "courseWorkload": o.len || undefined }
  };
  if (o.inr) c.offers = { "@type": "Offer", "category": "Paid", "price": o.inr, "priceCurrency": "INR", "url": SITE + path.replace(/^\//, '') };
  return c;
}

function istStart(date, time) {
  const m = String(time || '').match(/^(\d{1,2}):(\d{2})\s*(AM|PM)\s*IST$/i);
  if (!m) return null;
  let h = +m[1] % 12; if (/pm/i.test(m[3])) h += 12;
  return `${date}T${String(h).padStart(2, '0')}:${m[2]}:00+05:30`;
}

// Upcoming confirmed dates of one offer (by slug), as Event objects.
export function eventSchemas(slug, name, SITE, path, inr) {
  const today = new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);
  return calendar
    .filter((r) => /^scheduled$/i.test(r.status || '') && r.date >= today && /workshop/i.test(r.type || ''))
    .filter((r) => { const o = offerForTitle(r.title); return o && o.slug === slug; })
    .map((r) => ({ r, start: istStart(r.date, r.time) }))
    .filter((x) => x.start)
    .slice(0, 3)
    .map(({ r, start }) => ({
      "@type": "Event",
      "name": name + " · Tattva Shakti Yoga",
      "startDate": start,
      "eventStatus": "https://schema.org/EventScheduled",
      "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
      "location": { "@type": "VirtualLocation", "url": SITE + path.replace(/^\//, '') },
      "organizer": org(SITE),
      "image": SITE + "assets/brand/og-tattva-shakti-yoga.jpg",
      "offers": { "@type": "Offer", "price": inr || 0, "priceCurrency": "INR", "availability": "https://schema.org/InStock", "url": SITE + path.replace(/^\//, '') }
    }));
}

export function personSchemas(teachers, SITE) {
  return teachers.map((t) => ({
    "@type": "Person",
    "@id": SITE + "teachers/#" + t.id,
    "name": t.name,
    "jobTitle": t.role,
    "description": t.short,
    "worksFor": org(SITE),
    ...(t.photo ? { "image": SITE + t.photo.replace(/^\//, '') } : {}),
    "url": SITE + "teachers/#" + t.id
  }));
}
