// Page content for each workshop / course page (/workshops/<slug>/, /courses/<slug>/).
// Source: "Offer page outlines" tab of the Offerings Framework doc (reviewed by Ashish, 5 Dec 2026).
// Facts (length, schedule, fee) come from src/data/offerings.js; this file holds the words.
// chips: tone "gold" = FREE / price, "teal" = format, "rose" = benefit.
// next = the small "Your next step" card at the bottom of the page and on the thank-you screen.

export const details = {
  "the-breath": {
    kicker: "FREE live workshop",
    writeup: "Most of us breathe fast and shallow without knowing it, and it shows up as stress, poor sleep and scattered focus. In one hour, learn how breathing really works and practise Yogic Breathing, the full three-part breath, step by step with a teacher.",
    chips: [["FREE", "gold"], ["Live online", "teal"], ["1 hour", "teal"], ["Beginner-friendly", "teal"], ["Calmer mind", "rose"], ["Better sleep", "rose"]],
    outlineTitle: "What you'll learn",
    outline: [
      "How the breath works: the diaphragm, the ribs and the chest, and why most people breathe high and fast.",
      "Why the breath shapes stress, sleep and focus, in plain words.",
      "Yogic Breathing (abdomen, ribs, chest), taught and practised in full.",
      "A short daily routine to take home, with the Yogic Breathing Guide.",
      "The cautions: who should not hold the breath, and why fast, forceful breathing is not for beginners."
    ],
    research: [
      { t: "Slow, deep breathing improves breathing efficiency and steadies the nervous system.", src: "Russo et al., Breathe 2017 (review)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5709795/" },
      { t: "Eight weeks of diaphragmatic breathing lowered a stress hormone and improved attention in healthy adults.", src: "Ma et al., Frontiers in Psychology 2017 (small RCT)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5455070/" },
      { t: "ICU nurses doing about 20 minutes of breathing a day for 30 days reported less stress and fatigue.", src: "Sazak et al., La Medicina del Lavoro 2026 (RCT)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13353167/" }
    ],
    next: { label: "Nadi Shodhana · The Healing Breath", href: "/nadi-shodhana/", text: "The classical cleansing breath, the natural next step. FREE." }
  },

  "yoga-nidra": {
    kicker: "FREE live workshop",
    writeup: "Lie down, be guided, stay aware. Yoga Nidra is a practice derived from Tantra that takes body and mind into deep rest while you remain awake. Many people find it more restful than ordinary sleep.",
    chips: [["FREE", "gold"], ["Live online", "teal"], ["45 min", "teal"], ["Lying down", "teal"], ["Deep rest", "rose"], ["No experience needed", "teal"]],
    outlineTitle: "What happens in the session",
    outline: [
      "Settling: lying comfortably, a few slow breaths.",
      "A resolve (sankalpa), set quietly.",
      "Guided rotation of awareness through the body.",
      "Breath awareness and a few simple visualisations.",
      "Returning slowly, then a few minutes for sharing and questions."
    ],
    keepReady: "A mat or bed, a light blanket, a quiet corner, and earphones if you have them.",
    research: [
      { t: "An 11-minute Yoga Nidra practised daily for 30 days gave small improvements in stress, sleep quality and well-being in 771 adults.", src: "Moszeik et al., Current Psychology", url: "https://link.springer.com/article/10.1007/s12144-020-01042-2" },
      { t: "In an online RCT, regular Yoga Nidra was linked with small well-being gains and healthier daily cortisol rhythms.", src: "Moszeik et al., Stress and Health 2025", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12080877/" }
    ],
    next: { label: "Pancha Tattva Yoga Nidra", href: "/courses/pancha-tattva-yoga-nidra/", text: "Four sessions that deepen Yoga Nidra with the power of the Tattvas." }
  },

  "stress-relief-intro": {
    kicker: "FREE live session",
    writeup: "Stress begins in the mind: a worry, a deadline, a thought that won't let go. The body follows within moments: the breath turns shallow, the shoulders tighten, sleep goes light. In this short live session, see how stress travels from mind to breath to body, and learn three simple practices to calm it at each step: a breath, a gentle movement and a few minutes of deep rest.",
    chips: [["FREE", "gold"], ["Live online", "teal"], ["Beginner-friendly", "teal"], ["Release tension", "rose"], ["Sleep better", "rose"]],
    outlineTitle: "What you'll learn",
    outline: [
      "How stress starts in the mind and then shows up in the breath and body: shallow breath, tight neck and shoulders, restless sleep.",
      "A calming breath you can use anywhere (Yogic Breathing with a slow exhale).",
      "A few gentle stretches for the neck, shoulders and back.",
      "A short guided relaxation.",
      "How the Stress Relief course takes this further."
    ],
    safety: "A supportive practice, not a treatment for anxiety or depression. If you are under care, keep working with your doctor.",
    next: { label: "Stress Relief course", href: "/courses/stress-relief/", text: "A month to change how you meet stress: breath, body, rest and a routine of your own." }
  },

  "women-wellness-awareness": {
    kicker: "FREE live workshop · for women",
    writeup: "A woman's body changes through every stage of life, largely through shifts in her hormones, and so do its needs. This awareness session explains those hormonal changes in simple words and shares gentle practices for energy and balance. Taught by a woman teacher.",
    chips: [["FREE", "gold"], ["For women", "teal"], ["Live online", "teal"], ["1 hour", "teal"], ["Hormonal balance", "rose"], ["Gentle practices", "rose"]],
    outlineTitle: "What you'll learn",
    outline: [
      "The stages of life and the hormonal changes in each: the monthly cycle, after childbirth, perimenopause and menopause.",
      "What commonly goes off balance: energy, sleep, mood and cycle comfort.",
      "Hormones and everyday life: how stress, sleep, food and routine affect hormonal balance.",
      "Gentle practices: breath, relaxation and simple postures suitable for most women.",
      "When to see a doctor, and what yoga can and cannot do."
    ],
    research: [
      { t: "A review of 14 studies (1,409 women) linked yoga with better quality of life in period pain, including pain, sleep and concentration; the evidence is preliminary.", src: "J Midwifery Womens Health 2018", url: "https://pubmed.ncbi.nlm.nih.gov/29902363/" },
      { t: "A meta-analysis of 13 RCTs (1,306 women) found yoga reduced menopausal symptoms compared with no treatment.", src: "Maturitas 2018", url: "https://www.ncbi.nlm.nih.gov/pubmed/29452777" }
    ],
    safety: "Pregnancy is not covered. With heavy bleeding, recent surgery or a diagnosed condition, tell the teacher and check with your doctor first.",
    next: { label: "Women Wellness course", href: "/courses/women-wellness/", text: "A month of practice made for women, in a small group." }
  },

  "pranayama-and-chanting": {
    kicker: "Live course · the foundations of pranayama",
    writeup: "Pranayama is not just breathing exercises: it is the training of prana, the life force, through the breath. Over two months, build its foundations step by step, the way the tradition teaches them: posture, breath, purification, then the classical pranayamas, with chanting to settle the mind.",
    chips: [["Live online", "teal"], ["Mon · Wed · Fri, 7:00–7:30 AM IST", "teal"], ["2 months", "teal"], ["Small group", "teal"], ["After Nadi Shodhana", "rose"]],
    intro: "Why foundations first: the Trishikhi Brahmana Upanishad teaches that one disciplined by yama, niyama and asana first purifies the nadis, then practises pranayama. The Hatha Yoga Pradeepika (2.16) warns that pranayama done properly removes disease, and done wrongly creates it. So the course builds slowly, and teaches the cautions with every practice.",
    outlineTitle: "What the course covers",
    outline: [
      "The ground: a steady seated posture, breath awareness, Yogic Breathing revisited, and the parts of a breath.",
      "Purification: Nadi Shodhana deepened, with counts and rhythm.",
      "The classical practices, slow and gentle.",
      "Steadiness: building your own daily sequence, and the role of retention, only as the teacher guides.",
      "Every class: a short chant, Om and simple mantras, to settle the mind."
    ],
    research: [
      { t: "A 12-week RCT of slow pranayama (Nadi Shodhana, Pranava and Savitri) lowered perceived stress, heart rate and diastolic blood pressure.", src: "Sharma et al., Int J Yoga 2013", url: "https://doi.org/10.4103/0973-6131.113400" },
      { t: "A small pilot brain-imaging study found Om chanting quietened areas linked to emotion; a preliminary result.", src: "Kalyani et al., Int J Yoga 2011", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3099099/" }
    ],
    safety: "Fast and forceful techniques carry more side effects than slow ones. Breath retention is not for people with heart conditions, high blood pressure or in pregnancy without the teacher's guidance.",
    next: { label: "Pancha Mahabhuta Shakti Kriya", href: "/pancha-mahabhuta-shakti-kriya/", text: "Balance the five elements with an ancient Tantric kriya." }
  },

  "pancha-tattva-yoga-intermediate": {
    kicker: "Live course",
    writeup: "The next step after Basic: deepening your practice. Building on what you learnt, you go further into the five tattvas: how they work in you, how to recognise which element is out of balance, and how to choose and refine the practices that purify and balance it. You leave with a practice that is truly your own.",
    chips: [["Live online", "teal"], ["Weekends", "teal"], ["2 months", "teal"], ["Small group", "teal"], ["After Basic", "rose"]],
    outlineTitle: "What the course covers",
    outline: [
      "Each of the five tattvas in depth: how it works in body and mind.",
      "Recognising imbalance in yourself.",
      "Choosing and refining practices to purify and balance each element.",
      "Bringing all five together into a personal practice plan."
    ],
    note: "Students and alumni are eligible for the Pancha Tattva Dharana Kriya special session.",
    next: { label: "Pancha Mahabhuta Shakti Kriya", href: "/pancha-mahabhuta-shakti-kriya/", text: "Balance the five elements with an ancient Tantric kriya." }
  },

  "women-wellness": {
    kicker: "Live course · for women",
    writeup: "A month of practice made for women, taught by a woman teacher, in a small group where questions are welcome.",
    chips: [["For women", "teal"], ["Live online", "teal"], ["1 month", "teal"], ["Small group", "teal"], ["Hormonal balance", "rose"]],
    outlineTitle: "What the course covers",
    outline: [
      "Breath and relaxation for energy and sleep.",
      "Hormonal balance: practices for cycle comfort, the pelvic area and the changes of perimenopause and menopause.",
      "Strength, bones and posture.",
      "Emotional balance, and building your own routine for your stage of life."
    ],
    safety: "Pregnancy is not covered in this course. With heavy bleeding, recent surgery or a diagnosed condition, tell the teacher and check with your doctor first.",
    next: { label: "Pancha Tattva Yoga (Basic)", href: "/pancha-tattva-yoga/", text: "Keep practising three mornings a week. First class FREE." }
  },

  "stress-relief": {
    kicker: "Live course",
    writeup: "A month to change how you meet stress: breath, body, rest and a daily routine that is yours by the end of it.",
    chips: [["Live online", "teal"], ["1 month", "teal"], ["Weekends", "teal"], ["Small group", "teal"], ["Open to all", "rose"]],
    outlineTitle: "What the course covers",
    outline: [
      "Breath: Yogic Breathing and the slow-exhale breath; noticing your own stress signals.",
      "Body: releasing tension in the neck, shoulders, back and hips.",
      "Rest: Yoga Nidra and sleep habits from the yogic view.",
      "Mind and routine: a short daily practice you build for yourself, and when to use which practice."
    ],
    research: [
      { t: "Breathing practice cut perceived stress and fatigue in ICU nurses over 30 days.", src: "Sazak et al., La Medicina del Lavoro 2026 (RCT)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13353167/" },
      { t: "Short daily Yoga Nidra gave small improvements in stress and sleep.", src: "Moszeik et al., Current Psychology", url: "https://link.springer.com/article/10.1007/s12144-020-01042-2" }
    ],
    safety: "A supportive practice, not a treatment for anxiety or depression. If you are under care, keep working with your doctor.",
    next: { label: "Pancha Tattva Yoga (Basic)", href: "/pancha-tattva-yoga/", text: "Keep the calm going three mornings a week. First class FREE." }
  },

  "pancha-tattva-yoga-nidra": {
    kicker: "Live course",
    writeup: "Deepening Yoga Nidra with the power of the Tattvas. Four guided sessions that take the Yoga Nidra you met in the FREE workshop further, drawing on the five elements to carry body and mind into deeper rest and clearer awareness.",
    chips: [["Live online", "teal"], ["4 × 45 min", "teal"], ["Lying down", "teal"], ["Deep rest", "rose"], ["After the FREE Yoga Nidra", "rose"]],
    keepReady: "A mat or bed, a light blanket, a quiet corner, and earphones if you have them.",
    next: { label: "Stress Relief course", href: "/courses/stress-relief/", text: "Breath, body, rest and a routine of your own, over a month." }
  }
};
