/* =====================================================================
   SITE CONTENT
   Edit the words, numbers and image paths here. You never need to touch
   index.html, app.js or styles.css to update the story.
   - Text in "quotes" can be changed freely.
   - Images live in assets/img/. Upload a new one there and change its path.
   - Leave a link as "" to hide it.
   ===================================================================== */
window.SITE = {
  person: {
    name: "Mariam Sulleiman",
    role: "Mechanical Engineering · Product Design",
    school: "The University of Texas at Austin",
    course: "ME 392M Product Design · Fall 2026 · Instructor: Dr. Anastasia Schauer",
    email: "",          // e.g. "mariam@example.com"
    linkedin: "",       // e.g. "https://www.linkedin.com/in/your-name"
    resume: ""          // e.g. "assets/files/Mariam_Sulleiman_Resume.pdf"
  },

  hero: {
    kicker: "Product redesign · Waterpik Cordless WF-20",
    title: "ArchRinse",
    tagline: "A water flosser built for braces.",
    intro: "Braces wearers juggle three tools to clean around brackets, and water flossers still spray everywhere. I spent a semester taking one apart, listening to the people who use them, and rebuilding it around a tip that cleans both sides of a bracket at once.",
    image: "assets/img/hero.png",
    stats: [
      { value: "5 · 5 · 26", label: "interviews · observations · survey responses" },
      { value: "29 × 24", label: "House of Quality: needs × requirements" },
      { value: "5", label: "concepts, each taken as the Pugh datum" },
      { value: "2", label: "prototype rounds with user feedback" }
    ]
  },

  process: [
    { step: "Needfinding", detail: "5 interviews, 5 observations, 26 survey responses", target: "needs" },
    { step: "Define",      detail: "Persona, House of Quality, functional model",        target: "hoq" },
    { step: "Ideate",      detail: "6-3-5, mind map, analogies, TRIZ",                    target: "ideas" },
    { step: "Select",      detail: "5 concepts through 5 Pugh rounds",                     target: "pugh" },
    { step: "Prototype",   detail: "Half-scale print, then a full v2",                     target: "proto1" },
    { step: "Refine",      detail: "Works-like core, looks-like casing, beta plan",        target: "final" }
  ],

  mission: {
    statement: "Make flossing easier, quicker and portable for people with braces.",
    description: "An efficient, portable flosser that clears food from around orthodontic appliances effectively and comfortably.",
    cards: [
      { title: "Primary market", items: ["Orthodontic patients aged 11–19 (parents usually buy)", "Adult orthodontic patients aged 25–40", "Lead users: braces wearers who already own a water flosser"] },
      { title: "Secondary market", items: ["Retainer and permanent-implant wearers", "Orthodontic clinics that hand out starter kits"] },
      { title: "Stakeholders", items: ["Patients, parents and caregivers", "Orthodontists, dentists and clinics", "Manufacturers (Waterpik, Oral-B)", "FDA (Class I device rules)"] },
      { title: "Scope limits", items: ["Not a replacement for brushing", "No clinical trial within the semester", "Does not address motor-control conditions"] }
    ],
    evidence: {
      text: "Water flossing is a proven approach for braces: a 2024 meta-analysis of randomized trials in orthodontic patients found water jets reduce plaque and gum bleeding at least as well as string or interdental floss. What hasn't changed is the tip: brands sell the same generic soft-tip nozzle labelled “orthodontic”.",
      cite: "AlMoharib et al., International Journal of Dental Hygiene, 2024",
      url: "https://doi.org/10.1111/idh.12741"
    }
  },

  existing: {
    lead: "Survey respondents use about 3 tools each, because no single one does the whole job.",
    items: [
      { name: "Floss threader", img: "assets/img/ex-threader.jpg", gap: "One gap at a time. One interviewee uses hers “once a month”." },
      { name: "Orthodontic floss pick", img: "assets/img/ex-orthopick.jpg", gap: "Faster than a threader, still one gap at a time." },
      { name: "Floss pick", img: "assets/img/ex-flosspick.jpg", gap: "No path under the archwire." },
      { name: "Waterpik Cordless WF-20", img: "assets/img/ex-waterpik.jpg", gap: "The unit I took apart. Sprays outside the mouth; small tank." }
    ]
  },

  needfinding: {
    methods: [
      { value: "5", label: "CNA interviews", note: "Customized Green's customer needs analysis with braces wearers" },
      { value: "5", label: "observations", note: "Watched people use a water flosser in their own routine" },
      { value: "26", label: "survey responses", note: "Qualtrics, cleaned Dec 5, 2026 (37 recorded, 11 incomplete or test)" }
    ],
    quotes: [
      { text: "It would pour water everywhere.", who: "Observation, current braces wearer" },
      { text: "If air is going through quickly, then I know I'm done.", who: "Observation, on how she knows she's finished" },
      { text: "The water has finished already.", who: "Observation, tank ran out mid-clean" },
      { text: "It's not a fun thing to do. It's very time-consuming.", who: "Braces wearer, on flossing" }
    ],
    headlines: [
      { value: "14 of 15", label: "water flosser owners get water sprayed outside the mouth" },
      { value: "13 of 14", label: "owners still use floss or another tool too" },
      { value: "73%", label: "say cleaning takes longer than they'd like" },
      { value: "65.6", label: "usability score for today's flossers (SUS, average is 68)" }
    ]
  },

  persona: {
    name: "Maya",
    title: "The busy adult with braces",
    img: "assets/img/persona.png",
    quote: "It's not fun. It's very time-consuming.",
    facts: [
      ["Who", "Graduate student and TA in Austin; buys her own oral care"],
      ["Appliance", "Metal braces for 2 years"],
      ["Routine", "Water-flosses 2–3 times a week, in the shower"]
    ],
    goals: ["Get her braces off on schedule with healthy gums", "Keep flossing under 2 minutes", "Get through check-ups without a lecture"],
    pains: ["Water sprayed everywhere at the sink, so she moved flossing to the shower", "Gums bleed whenever she flosses", "Can't see or reach her back molars", "Tank runs out partway; too bulky to pack for a trip"],
    scenario: "Orthodontist at 8 a.m., advisor at 9:30. She digs the flosser out from behind her face wash, blasts her teeth at the sink, and water goes everywhere. She still isn't sure she got under every wire."
  },

  hoq: {
    lead: "29 customer needs from interviews, observations and the survey, against 24 measurable engineering requirements. Click any requirement or need to see how they connect.",
    top5: [
      { need: "Removes food from brackets and wires", evidence: "Survey importance 4.31 / 5", er: "Debris removed at brackets", target: "≥ 90%" },
      { need: "Passes under the wire easily", evidence: "Survey importance 4.20 / 5", er: "Delivery-end thickness", target: "≤ 2.0 mm" },
      { need: "Reaches back teeth easily", evidence: "69% find back teeth hard to clean", er: "Works when aimed off", target: "≥ ±25°" },
      { need: "Completes cleaning quickly", evidence: "73% say it takes too long", er: "Full-mouth cleaning time", target: "≤ 60 s" },
      { need: "Fills and empties easily", evidence: "9 of 14 owners refill partway", er: "Fill + drain time", target: "≤ 20 s" }
    ],
    file: "assets/files/ArchRinse_House_of_Quality.xlsx"
  },

  functional: {
    blackbox: "assets/img/blackbox.png",
    before: "assets/img/fm-before.png",
    after: "assets/img/fm-after.png",
    drawioBefore: "assets/files/Waterpik_Functional_Model.drawio",
    drawioAfter: "assets/files/ArchRinse_Functional_Model.drawio",
    note: "The overall function stays the same: remove debris from teeth and braces. The sub-functions that touch the user are the ones that changed.",
    changes: [
      ["Store water", "Removable tank", "Built-in tank, side fill plug"],
      ["Pressurize water", "Piston pump", "Same donor pump (kept)"],
      ["Direct the jet", "Single-jet ortho tip", "U-fork sprays both sides"],
      ["Position the tip", "Rigid nozzle, twist the wrist", "Telescoping, bendable neck"],
      ["Select pressure", "Pressure button", "P1–P3 slider"],
      ["Actuate flow", "On/off slider", "Latching push button"]
    ]
  },

  ideas: {
    stats: [
      { value: "18", label: "6-3-5 sheets" },
      { value: "50+", label: "mind-map nodes" },
      { value: "10", label: "design-by-analogy ideas" },
      { value: "3", label: "TRIZ contradictions" }
    ],
    sheets: 18,
    mindmap: "assets/img/mindmap.jpg",
    analogies: [
      { name: "Loc-Line coolant hose", domain: "Machine tools", idea: "Ball-and-socket hose holds its aim under flow, so a bendable neck can hold an angle for back molars.", winner: true, img: "assets/img/locline.jpg" },
      { name: "Side-vented irrigation needle", domain: "Root-canal rinsing", idea: "Jet leaves sideways along the wire; the closed end can rest on the gum." },
      { name: "Ultrasonic dental scaler", domain: "Dental clinic", idea: "Vibrate the tip so the jet adds shear at lower pressure." },
      { name: "Philips AirFloss", domain: "Home oral care", idea: "One press, one measured burst per gap instead of a constant stream." },
      { name: "Position-tracking toothbrush", domain: "Home oral care", idea: "Sense which zone the tip is in and buzz when it's done." },
      { name: "Snapping shrimp", domain: "Nature", idea: "Collapsing micro-bubbles give extra local shear without extra flow." },
      { name: "Suction-irrigation probe", domain: "Laparoscopy", idea: "Rinse and pull the water back out through one instrument." },
      { name: "Dishwasher spray arm", domain: "Appliances", idea: "Reaction jets sweep a cone, so aiming matters less." },
      { name: "Hydration-pack bite valve", domain: "Outdoor gear", idea: "Flow runs only while the lips close on the valve." },
      { name: "Air-polishing handpiece", domain: "Dental clinic", idea: "Soft soluble granules in the jet scour the bracket and dissolve." }
    ],
    triz: [
      { conflict: "Cleaning power vs. splash", params: "Improve productivity (39), worsens harmful side effects (31)", idea: "Back-wash shroud: catch the rebound and send it back over the bracket (principle 22, turn harm into benefit)." },
      { conflict: "Thin tip vs. forgiving aim", params: "Improve volume of moving object (7), worsens ease of operation (33)", idea: "A cradle that rides over the bracket row and sets the jet angle (principle 13, do it in reverse). The same idea as the U-fork concept." },
      { conflict: "Run time vs. size", params: "Improve duration of action (15), worsens volume (7)", idea: "Pulsed jet: pauses halve the mean flow, so a smaller tank lasts longer (principle 19, periodic action)." }
    ]
  },

  pugh: {
    lead: "Five sketched concepts, ten criteria from the customer needs and engineering targets, plus cost and development risk. Every concept took a turn as the datum.",
    result: "The U-Fork Tip never scored below the datum. ArchRinse came second. Its body carries the water, power and controls the fork needs, so I combined them: the ArchRinse body with the U-fork tip.",
    file: ""
  },

  proto1: {
    title: "Prototype 1: a half-scale print",
    images: [
      { src: "assets/img/p1-photo.jpg", cap: "Prototype 1, printed at half scale" },
      { src: "assets/img/p1-cad.png", cap: "CAD for prototype 1" },
      { src: "assets/img/casing-sketch.jpg", cap: "My dimension sketch for the full casing: 220 mm tall, Ø55 at the base, Ø30 at the top" }
    ],
    feedback: [
      { heard: "Turn the U-fork horizontal", did: "The fork now lies flat along the teeth" },
      { heard: "Make it long enough for several teeth", did: "6 ports spread over 3 teeth" },
      { heard: "Latching onto the braces isn't sustainable", did: "Nothing clips to the brackets; the fork is placed and moved by hand" },
      { heard: "Make the neck telescoping", did: "Neck extends about 15 mm and bends on a wire core" },
      { heard: "The body is too big", did: "Slimmer casing sized around the donor core" }
    ],
    tipImage: { src: "assets/img/tip-states.png", cap: "v2 tip: retracted, extended (+14.8 mm) and bent 36°" }
  },

  norman: {
    title: "Prototype 2, designed to explain itself",
    image: "assets/img/v2-render.png",
    lead: "I used Don Norman's design principles so a first-time user can work it out without instructions. Tap a marker.",
    hotspots: [
      { x: 41, y: 10, name: "Affordance", text: "The fork's shape fits over a tooth one obvious way." },
      { x: 59, y: 24, name: "Signifier", text: "Detent holes on the telescoping tube mark each length setting." },
      { x: 58, y: 32, name: "Constraint", text: "The tip snaps into its socket only one way." },
      { x: 66, y: 47, name: "Mapping", text: "The slider's position maps directly to pressure: P1, P2 or P3." },
      { x: 66, y: 55, name: "Feedback", text: "The power button clicks and latches, so you know it's on." }
    ],
    feedback: ["Improve the affordance by removing the fillet on the fork", "The fork is still too big", "Round off the edges"]
  },

  final: {
    workslike: {
      title: "Works-like: a real flosser inside",
      text: "I kept the proven insides of a cordless flosser (pump, motor, battery and control board) and built the new housing around them, with the hose extended into the tank compartment.",
      images: [
        { src: "assets/img/donor-core.jpg", cap: "Donor core: pump, motor, battery and board" },
        { src: "assets/img/donor-teardown.jpg", cap: "Teardown of the donor unit" },
        { src: "assets/img/workslike-rig.jpg", cap: "Works-like test rig with the printed tip" }
      ]
    },
    lookslike: {
      title: "Looks-like: the ArchRinse v2 casing",
      text: "The casing follows my dimension sketch: Ø55 × 220 mm, the pressure slider 40 mm from the top, a latching button, side USB-C, a fill port with plug and a snap-fit bottom cover.",
      images: [
        { src: "assets/img/v2-labelled.png", cap: "ArchRinse v2, labelled" },
        { src: "assets/img/v2-cutaway.png", cap: "Section: donor core with the tank at the bottom" }
      ]
    },
    specs: [
      ["Height", "220 mm"], ["Diameter", "Ø55 base · Ø30 top"], ["Pressure", "P1–P3 slider, 40 mm from top"],
      ["Power", "Latching push button · side USB-C"], ["Tip", "U-fork, 6 ports over 3 teeth"], ["Neck", "Telescopes ~15 mm, bends on a wire core"]
    ]
  },

  beta: {
    lead: "The beta CAD is modelled and ready to print. Next, it has to prove the House of Quality targets on real hardware.",
    steps: [
      { title: "Measure and refine the CAD", text: "Measure the real donor unit and fold in the prototype 2 feedback: smaller fork, no fillet, rounded edges." },
      { title: "Settle the tank", text: "Test an outer tank against the built-in one, and grow capacity toward the 70 mL target." },
      { title: "Bench-test against targets", text: "Leak and flow tests, then debris removal on a typodont with brackets." },
      { title: "Test with braces wearers", text: "At least 5 people, timed full-mouth sessions and a SUS questionnaire." }
    ],
    tests: [
      ["E1", "Debris removed at brackets", "≥ 90%", "Typodont with dyed gel, image analysis"],
      ["E2", "Full-mouth cleaning time", "≤ 60 s", "Stopwatch to 90% removal"],
      ["E6", "Delivery-end thickness", "≤ 2.0 mm", "Caliper on the fork arms"],
      ["E9", "Water escaping the mouth", "≤ 10 mL / min", "Weigh absorbent targets"],
      ["E11", "Leakage when inverted 60 s", "≤ 1 mL", "Invert and collect drips"],
      ["E12", "Fill and drain time", "≤ 20 s", "Stopwatch, tap to empty"],
      ["E16", "Usability (SUS)", "≥ 80", "10-item SUS after first use"]
    ],
    image: "assets/img/v2-render-side.png"
  },

  future: [
    { title: "Update the functional model", text: "Re-draw it once the beta tank and fork are final." },
    { title: "Simulate the flow", text: "Model jet pressure through the 6 fork ports before cutting tooling." },
    { title: "Splash control", text: "The back-wash shroud from TRIZ is the next idea to test against the E9 target." },
    { title: "Price check", text: "Keep the retail price at or under $40: 14 of 26 survey respondents would spend less than that." }
  ],

  /* ---------- the story behind each section ----------
     "story" paragraphs appear under each section title, written in first person.
     "takeaway" is the one sentence a reader should remember. */
  project: {
    meta: [["Course", "ME 392M Product Design, UT Austin"], ["Role", "Design research, CAD and prototyping"], ["Timeline", "Aug. – Dec. 2026"]],
    highlights: [
      ["Challenge", "People with braces juggle threaders, floss picks and water flossers, and water flossers still spray everywhere. I set out to redesign the Waterpik Cordless WF-20 so it works properly with braces."],
      ["Result", "ArchRinse: a slim cordless flosser built around a proven pump core, with a U-shaped tip that sprays both sides of a bracket at once and a neck that telescopes and bends to reach the back teeth."],
      ["Methods", "Interviews, observations, a 26-person survey, a 29 × 24 House of Quality, functional modelling, 6-3-5, design by analogy, TRIZ, five Pugh charts and two rounds of prototype feedback."]
    ],
    cover: { src: "assets/img/cover.jpg", cap: "How it evolved: prototype 1, the works-like rig, and the ArchRinse v2 design." }
  },

  stories: {
    mission: { story: ["Braces made flossing something people dreaded. I wanted a tool that fits into a busy morning instead of fighting it, so I wrote the mission before sketching anything and used it to decide what was in and out of scope."],
               },
    existing: { story: ["I started by collecting what people actually use and took a Waterpik WF-20 apart to see how it works inside. Each tool solves part of the problem and leaves the rest to another tool."] },
    needs: { story: ["I interviewed five braces wearers using a customized version of Green's customer needs analysis, then watched five people use a water flosser in their own routine. The same complaints came up again and again: water goes everywhere, it takes too long, the back teeth are hard to reach, and the tank runs out halfway through.",
                     "To check whether those problems were common, I ran a Qualtrics survey. After removing incomplete and test responses, 26 people remained, 15 of whom own a water flosser."],
             takeaway: "Five needs matter most: remove food from brackets, pass under the wire, reach the back teeth, finish quickly, and fill and empty without fuss." },
    persona: { story: ["I pulled the interview and observation patterns together into one person, so every design decision had someone to answer to."] },
    hoq: { story: ["Next I turned what people told me into numbers I could design and test against. Each need is weighted by how important it was in the interviews and survey, and each requirement is measurable, testable and solution-neutral."],
           takeaway: "Debris removal at the brackets carries the most weight (10.9%), followed by a tip no thicker than 2 mm and a jet that still works when aimed 25° off." },
    functional: { story: ["The black box from my teardown describes one overall job: remove debris from teeth and braces. I drew the Waterpik's functional model first, then redrew it for ArchRinse to see exactly which sub-functions had to change."],
                  takeaway: "I kept the pump and changed everything the user touches." },
    ideas: { story: ["I used four different methods so I wouldn't settle on the first idea that came to mind. With my classmates I filled 18 sheets of 6-3-5 brainwriting: six people, three ideas each, five minutes per round, building on each other's sketches. Then I widened the search with a mind map, analogies from other fields and TRIZ."],
             takeaway: "The Loc-Line coolant hose, which holds its aim under flow, became the bendable neck that stays where you set it for the back molars." },
    pugh: { story: ["I narrowed the ideas down to five sketched concepts. To avoid favouring my own favourite, I ran the Pugh chart five times, with every concept taking a turn as the datum."] },
    proto1: { story: ["The first prototype was a half-scale print, cheap and fast, so people could hold it and react. The feedback was specific, and it reshaped the tip."] },
    norman: { story: ["For the second version I wanted a first-time user to work the flosser out without instructions, so I checked every part against Don Norman's design principles."] },
    final: { story: ["Instead of building a pump from scratch, I kept the proven insides of a cordless flosser and built the new casing around them. That let me test the new tip with real water pressure early, while the looks-like model showed the final form."] },
    beta: { story: ["The beta CAD is modelled and ready to print. Next, it has to prove the House of Quality targets on real hardware, with real braces wearers."] },
    future: { story: ["A few things I would do next with more time:"] }
  }
};
