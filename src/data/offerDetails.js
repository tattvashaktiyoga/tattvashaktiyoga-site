// Page content for each workshop / course page (/workshops/<slug>/, /courses/<slug>/).
// Source: "Offer page outlines" tab of the Offerings Framework doc (reviewed by Ashish, 5 Dec 2026).
// Facts (length, schedule, fee) come from src/data/offerings.js; this file holds the words.
// chips: tone "gold" = FREE / price, "teal" = format, "rose" = benefit.
// next = the small "Also explore" card at the bottom of the page and on the thank-you screen.
// Text fields may use <b class="k">key words</b> (maroon, bold) and <em>…</em> (italic) for emphasis; they are rendered as HTML.
// Optional: theme (page colour theme), quote {text, src}, why [{t, d}] cards, gains [] (benefit chips).

export const details = {
  "the-breath": {
    kicker: "FREE live workshop",
    theme: "theme-breath",
    writeup: "<b class=\"k\">We breathe around 20,000 times a day</b>, and almost never notice how. Years of stress, sitting and rushing teach most of us to breathe <em>high, fast and shallow</em>, and the body reads it as a quiet, constant alarm: tight shoulders, a busy mind, light sleep. <b class=\"k\">Change the breath, and you change the state of your mind.</b> In one live hour, learn how breathing really works and practise Yogic Breathing, the full three-part breath, step by step with a teacher.",
    quote: { text: "When the breath wanders, the mind is unsteady. When the breath is steady, the mind is steady.", src: "Hatha Yoga Pradeepika 2.2" },
    whyTitle: "Why the breath matters",
    why: [
      { t: "The one automatic function you can steer", d: "Breathing runs on its own, yet you can take charge of it at any moment. That makes it the <b class=\"k\">simplest doorway to a calmer nervous system</b>." },
      { t: "Slow breath, calm signal", d: "Slow, deep breathing steadies the heart rate and tells the body it is safe. <em>Research on this is growing</em> (see below)." },
      { t: "The foundation of pranayama", d: "In yoga the breath carries prana, the life force. <b class=\"k\">Breathing fully comes first</b>, before Nadi Shodhana and the deeper pranayamas." }
    ],
    gains: ["Calmer mind", "Better sleep", "Steadier focus", "More energy"],
    chips: [["FREE", "gold"], ["Live online", "teal"], ["1 hour", "teal"], ["Beginner-friendly", "teal"], ["Take-home practice", "teal"]],
    outlineTitle: "What you'll learn",
    outline: [
      "How the breath works: the diaphragm, the ribs and the chest, and why most people breathe high and fast.",
      "Why the breath shapes stress, sleep and focus, in plain words.",
      "<b class=\"k\">Yogic Breathing</b> (abdomen, ribs, chest), taught and practised in full.",
      "A short daily routine to take home, with the Yogic Breathing Guide.",
      "<b class=\"k\">The cautions:</b> who should not hold the breath, and why fast, forceful breathing is not for beginners."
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
    writeup: "<b class=\"k\">Yoga Nidra means \u201cyogic sleep\u201d.</b> You lie down and rest as deeply as in sleep, <em>yet stay aware</em>. Rooted in the Tantric tradition, it guides your awareness through the body, the breath and the mind, layer by layer, until tension you did not know you were holding begins to let go. <b class=\"k\">No flexibility, no experience, no effort:</b> you only lie down and listen. Many people come out of it feeling lighter, rested and clear.",
    whyTitle: "Why Yoga Nidra is so powerful",
    why: [
      { t: "Rest at the threshold", d: "The <cite class=\"t\">Upanishads</cite> describe waking, dreaming and deep sleep. Yoga Nidra trains you to <b class=\"k\">stay aware at the threshold of sleep</b>, where the body rests fully and the mind grows quiet and receptive." },
      { t: "The power of a sankalpa", d: "In this receptive state you plant a short, positive resolve. In the tradition, <em>a sankalpa repeated with feeling bears fruit in daily life</em>." },
      { t: "For the overworked mind", d: "A busy mind rarely rests, even in sleep. Yoga Nidra gives it <b class=\"k\">a few minutes of true stillness</b>, and teaches you how to return there on your own." }
    ],
    gains: ["Deep rest", "Better sleep", "Less tension", "A quieter mind"],
    chips: [["FREE", "gold"], ["Live online", "teal"], ["45 min", "teal"], ["Lying down", "teal"], ["No experience needed", "teal"]],
    outlineTitle: "What happens in the session",
    outline: [
      "Settling: lying comfortably, a few slow breaths.",
      "A resolve (<em>sankalpa</em>), set quietly.",
      "Guided <b class=\"k\">rotation of awareness</b> through the body.",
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
    writeup: "<b class=\"k\">Stress begins in the mind</b>: a worry, a deadline, a thought that won't let go. The body follows within moments: the breath turns shallow, the shoulders tighten, sleep goes light. In this short live session, see how stress travels from mind to breath to body, and learn <b class=\"k\">three simple practices to calm it at each step</b>: a breath, a gentle movement and a few minutes of deep rest.",
    chips: [["FREE", "gold"], ["Live online", "teal"], ["Beginner-friendly", "teal"], ["Release tension", "rose"], ["Sleep better", "rose"]],
    outlineTitle: "What you'll learn",
    outline: [
      "How stress starts in the mind and then shows up in the breath and body: shallow breath, tight neck and shoulders, restless sleep.",
      "A calming breath you can use anywhere.",
      "A few gentle stretches for the neck, shoulders and back.",
      "A short guided relaxation.",
      "How the Stress Relief course takes this further."
    ],
    safety: "A supportive practice, not a treatment for anxiety or depression. If you are under care, keep working with your doctor.",
    next: { label: "Stress Relief course", href: "/courses/stress-relief/", text: "A month to change how you meet stress: breath, body, rest and a routine of your own." }
  },

  "women-wellness-awareness": {
    kicker: "FREE live workshop · for women",
    writeup: "<b class=\"k\">A woman's body changes through every stage of life</b>, largely through shifts in her hormones, and so do its needs. This awareness session explains those hormonal changes in simple words and shares gentle practices for energy and balance. Taught by a woman teacher.",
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
    next: { label: "Women Wellness course", href: "/courses/women-wellness/", text: "A month of practice made for women, in a small group." }
  },

  "pranayama-and-chanting": {
    kicker: "Live course · the foundations of pranayama",
    writeup: "Pranayama is not just breathing exercises: <b class=\"k\">it is the training of prana, the life force, through the breath</b>. A proper foundation is needed before one can step into pranayama, and this course covers it all. Over six weeks and 18 sessions, build its foundations step by step, the way the tradition teaches them: posture, breath training, and purification with chanting to expand the capacity and settle the mind.",
    chips: [["Live online", "teal"], ["Mon · Wed · Fri, 7:15–7:55 AM IST", "teal"], ["6 weeks", "teal"], ["Small group", "teal"], ["After Nadi Shodhana", "rose"]],
    // 27 Dec: facts strip, entry note, course stages and cautions (shown instead of chips / outline / safety line)
    factsStrip: [["Sessions", "18 live classes of 40 min"], ["Length", "6 weeks"], ["Days", "Mon · Wed · Fri"], ["Time", "7:15–7:55 AM IST"], ["Contribution", "₹2,000 / $55 for the course"]],
    unique: "A unique offering, drawn from our rich Yoga and Tantra tradition, to build the foundation of pranayama.",
    gate: { t: "Who can join:", d: "those who have learnt Nadi Shodhana with us. New to it? <a href=\"/nadi-shodhana/\">Start with the FREE Nadi Shodhana workshop →</a>" },
    stages: [
      { t: "The foundation", d: "The posture and breath awareness." },
      { t: "Expand", d: "Learn techniques to expand your capacity." },
      { t: "Purify", d: "Purify your pranic energy system." },
      { t: "Energise", d: "Practise the right techniques to energise yourself." },
      { t: "Chanting", d: "Chanting that complements the breathwork." }
    ],
    gainsTitle: "What you gain",
    gainsList: [
      { t: "Improves respiratory efficiency", d: "Develops better breath control and breathing awareness." },
      { t: "Calms the mind", d: "Helps reduce stress, anxiety and mental restlessness." },
      { t: "Balances the nervous system", d: "Supports relaxation and autonomic regulation." },
      { t: "Enhances mental clarity", d: "Improves attention, focus and concentration." },
      { t: "Builds inner balance", d: "Cultivates emotional stability, awareness and a sense of well-being." },
      { t: "Increases spiritual calibre", d: "Eases the transition to a meditative state on the path of Yoga." }
    ],
    quotesTitle: "From students who learnt Nadi Shodhana with us",
    quotes: [
      { id: "tatyana", text: "After practice I feel balanced energy, calmness, and ready for the demanding world outside." },
      { id: "manju", text: "Since practising Nadi Shodhana I feel more calm, balanced and grounded — more aware of my breath, more relaxed at night, and my sleep has improved." }
    ],
    cautions: [
      "Slow before fast: fast and forceful techniques carry more side effects than slow ones.",
      "Breath retention is not for people with heart conditions, high blood pressure or in pregnancy without the teacher's guidance.",
      "Tell your teacher about any health condition before you begin."
    ],
    intro: "<b class=\"k\">Why foundations first?</b> The <cite class=\"t\">Vedas</cite> set an order: yama, niyama and asana, then purifying the nadis, and only then pranayama.<span class=\"ib\">The <cite class=\"t\">Hatha Yoga Pradeepika</cite> (2.16) is clear: <em>done properly, pranayama removes disease; done wrongly, it creates it.</em></span><span class=\"ib\">So we build slowly, and teach the cautions with every practice.</span>",
    outlineTitle: "What the course covers",
    outline: [
      "The ground: a steady seated posture, breath awareness, Yogic Breathing revisited, and the parts of a breath.",
      "Purification: Nadi Shodhana deepened.",
      "The classical practices, slow and gentle.",
      "Steadiness: building your own daily sequence, and the role of retention, only as the teacher guides.",
      "Every class: a short chant, <em>Om</em> and simple mantras, to settle the mind."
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
    writeup: "The next step after <a href=\"/pancha-tattva-yoga/\">Pancha Tattva Yoga (Basic)</a>: <b class=\"k\">deepening your practice</b>. Building on what you learnt, you go further into the five tattvas: how they work in you, how to recognise which element is out of balance, and how to choose and refine the practices that purify and balance it. You leave with a practice that is truly your own.",
    chips: [["Live online", "teal"], ["Weekends", "teal"], ["2 months", "teal"], ["Small group", "teal"], ["After Basic", "rose"]],
    outlineTitle: "What the course covers",
    outline: [
      "Each of the <b class=\"k\">five tattvas</b> in depth: how it works in body and mind.",
      "<b class=\"k\">Recognising imbalance</b> in yourself.",
      "Choosing and refining practices to purify and balance each element.",
      "Bringing all five together into a personal practice plan."
    ],
    note: "Students and alumni are eligible for the Pancha Tattva Dharana Kriya special session.",
    next: { label: "Pancha Mahabhuta Shakti Kriya", href: "/pancha-mahabhuta-shakti-kriya/", text: "Balance the five elements with an ancient Tantric kriya." }
  },

  "women-wellness": {
    kicker: "Live course · for women",
    writeup: "A month of practice made for women, <b class=\"k\">taught by a woman teacher</b>, in a small group where questions are welcome.",
    chips: [["For women", "teal"], ["Live online", "teal"], ["1 month", "teal"], ["Small group", "teal"], ["Hormonal balance", "rose"]],
    outlineTitle: "What the course covers",
    outline: [
      "Breath and relaxation for energy and sleep.",
      "<b class=\"k\">Hormonal balance:</b> practices for cycle comfort, the pelvic area and the changes of perimenopause and menopause.",
      "Strength, bones and posture.",
      "Emotional balance, and building your own routine for your stage of life."
    ],
    next: { label: "Pancha Tattva Yoga (Basic)", href: "/pancha-tattva-yoga/", text: "Keep practising three mornings a week. First class FREE." }
  },

  "stress-relief": {
    kicker: "Live course",
    writeup: "<b class=\"k\">A month to change how you meet stress</b>: breath, body, rest and a daily routine that is yours by the end of it.",
    chips: [["Live online", "teal"], ["1 month", "teal"], ["Weekends", "teal"], ["Small group", "teal"], ["Open to all", "rose"]],
    outlineTitle: "What the course covers",
    outline: [
      "<b class=\"k\">Breath:</b> Yogic Breathing and the slow-exhale breath; noticing your own stress signals.",
      "<b class=\"k\">Body:</b> releasing tension in the neck, shoulders, back and hips.",
      "<b class=\"k\">Rest:</b> Yoga Nidra and sleep habits from the yogic view.",
      "<b class=\"k\">Mind and routine:</b> a short daily practice you build for yourself, and when to use which practice."
    ],
    safety: "A supportive practice, not a treatment for anxiety or depression. If you are under care, keep working with your doctor.",
    next: { label: "Pancha Tattva Yoga (Basic)", href: "/pancha-tattva-yoga/", text: "Keep the calm going three mornings a week. First class FREE." }
  },

  "pancha-tattva-yoga-nidra": {
    kicker: "Live course",
    writeup: "<b class=\"k\">Deepening Yoga Nidra with the power of the Tattvas.</b> Four guided sessions, open to all, that take Yoga Nidra further, drawing on the five elements to carry body and mind into deeper rest and clearer awareness.",
    chips: [["Live online", "teal"], ["4 × 45 min", "teal"], ["Lying down", "teal"], ["Deep rest", "rose"], ["Open to all", "rose"]],
    keepReady: "A mat or bed, a light blanket, a quiet corner, and earphones if you have them.",
    next: { label: "Stress Relief course", href: "/courses/stress-relief/", text: "Breath, body, rest and a routine of your own, over a month." }
  }
};
