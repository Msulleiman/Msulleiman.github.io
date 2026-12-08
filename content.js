/* =====================================================================
   SITE CONTENT: edit the words, images and links here.
   Each phase has "blocks". A block is one row on the page:
   picture on one side, writing on the other.
     h      : small heading
     img    : one picture (or imgs: [..] for a few side by side)
     cap    : caption under the picture (optional)
     widget : an interactive piece instead of a picture
              ("survey", "hoq", "fm", "pugh", "norman", "sheets")
     text   : true = writing only, no picture
     body   : paragraphs, in order
     key    : one sentence shown in bold (optional)
     list / steps : bullet list / numbered list (optional)
     table / tableHead : a simple two-column table (optional)
   Leave a link as "" to hide it.
   ===================================================================== */
window.SITE = {
  person: {
    name: "Mariam Sulleiman",
    tagline: "Product Design Portfolio",
    email: "",       // e.g. "you@example.com"
    linkedin: "",    // e.g. "https://www.linkedin.com/in/your-name"
    resume: ""       // e.g. "assets/files/Resume.pdf"
  },

  project: {
    title: "Redesigning a Water Flosser for People with Braces",
    cover: "assets/img/cover.jpg?v=3",
    coverAlt: "ArchRinse Beta Final render",
    coverCap: "ArchRinse Beta Final.",
    meta: [
      ["Course", "ME 392M Product Design, UT Austin"],
      ["Role", "Designer (Reverse engineering, research, user testing, CAD and prototyping)"],
      ["Timeline", "Aug. 2026 – Dec. 2026"]
    ],
    highlights: [
      ["Challenge", "People with braces juggle threaders, floss picks and water flossers to clean around their brackets, between their teeth and along the gums. However, these methods are usually time-consuming, and each has its limitations. Water flossers offer a quick approach that needs less skill, but the current orthodontic floss tips are not effective, and people complain about water spraying everywhere. I therefore set out to redesign the Waterpik Cordless WF-20 with the orthodontic tip so it works properly with braces."],
      ["Result", "ArchRinse: a slim cordless flosser with a U-shaped tip that sprays both sides of a bracket and teeth at once, and a neck that telescopes and bends to reach the back teeth."],
      ["Methods", "Customer interviews, observations, a 26-person survey, a 22 × 25 House of Quality, functional modelling, 6-3-5, design by analogy, TRIZ, five Pugh charts and two rounds of prototype feedback."]
    ],
    highlightImgs: [
      { src: "assets/img/v2-labelled.png?v=3", alt: "ArchRinse Prototype 2" },
      { src: "assets/img/donor-core.jpg", alt: "The donor pump core inside the works-like prototype" }
    ]
  },

  phases: [
    {
      id: "research", title: "Research Phase",
      intro: "Before sketching anything, I wanted to understand how braces wearers actually clean their teeth and where today's tools let them down.",
      blocks: [
        { h: "Why I Took This On", img: "assets/img/me-braces.jpg", cap: "Me, with my braces.",
          body: ["Having braces myself is what inspired me to redesign a water flosser specifically for orthodontic patients. Flossing around brackets and wires is already a daily challenge, and it only gets harder as treatment progresses—as your teeth shift and tighten, the wires tighten with them. I learned this the hard way when a Platypus floss pick got tangled in the wires between my molars, and I couldn't get it out, so I had to cut it with scissors."] },
        { h: "Mission Statement", img: "assets/img/waterpik-od-tip.jpg", cap: "The Waterpik Cordless WF-20 water flosser I am redesigning, and its orthodontic tip (OD-100E).",
          credits: [
            { text: "Waterpik Cordless Pulse WF-20 (Waterpik product page)", url: "https://waterpik.com/products/dental-water-flosser/WF-20CD010" },
            { text: "Orthodontic Tip OD-100E (Waterpik product page)", url: "https://www.waterpik.com/tips-accessories/OD-100E/" }
          ],
          body: ["The mission was simple: make flossing easier, quicker and portable for people with braces.",
                 "The primary market is orthodontic patients: teens aged 11–19, whose parents usually buy the product, and adults aged 25–40. Retainer and implant wearers share the same problems, so they became the secondary market."],
          key: "Water flossing already works for braces. A 2024 meta-analysis found water jets reduce plaque and gum bleeding at least as well as string floss. What hasn't changed is the tip.",
          link: { text: "AlMoharib et al., Int. J. Dental Hygiene, 2024", url: "https://doi.org/10.1111/idh.12741" } },
        { h: "What People Use Today", imgs: ["assets/img/ex-threader.jpg?v=2", "assets/img/ex-orthopick.jpg", "assets/img/ex-flosspick.jpg?v=2", "assets/img/ex-waterpik.jpg"],
          cap: "Flossing under the wire, orthodontic floss pick (Platypus Ortho Flosser), Oral-B Glide floss pick and the Waterpik Cordless WF-20 I took apart.",
          credits: [
            { text: "Flossing with braces (Tulsa Precision Dental, \"How to Floss Your Teeth with Braces\")", url: "https://tulsaprecisiondental.com/how-to-floss-your-teeth-with-braces/" },
            { text: "Platypus Orthodontic Flossers (Safco Dental Supply)", url: "https://www.safcodental.com/product/platypus-orthodontic-flossers" },
            { text: "Oral-B Glide 3D White Floss Picks (Oral-B)", url: "https://oralb.com/en-us/products/more-products/floss/glide-3d-white-floss-picks/" },
            { text: "Waterpik Cordless Pulse WF-20 (Waterpik product page)", url: "https://waterpik.com/products/dental-water-flosser/WF-20CD010" }
          ],
          body: ["Each tool solves part of the problem and leaves the rest to another one. Survey respondents use about three tools each, because none of them does the whole job."],
          tableHead: ["Tool", "What works", "What doesn't"],
          table: [["Floss threader", "Very effective", "Takes dexterity, fine motor skills and time to get through every tooth. One person I interviewed uses hers only about once a month because of the effort."],
                  ["Floss pick", "Needs little skill and is much quicker than a threader", "Hard to get under the wire and between the teeth, and it sometimes makes the gums bleed"],
                  ["Water flosser with orthodontic floss tip", "Gets food out of the wires easily", "Braces wearers complain about the jet pressure and bleeding, on gums that are already sensitive from treatment. People don't find the tip effective and say they use it only to flush food out of their braces"]] },
        { h: "Interviews and Observations", img: "assets/img/donor-teardown.jpg", cap: "Taking apart a cordless water flosser.",
          body: ["I interviewed five braces wearers using a customized version of Green's customer needs analysis, then watched five people use a water flosser in their own routine.",
                 "The same complaints came up again and again: water goes everywhere, it takes too long, the back teeth are hard to reach, and the tank runs out halfway through."],
          key: "“It would pour water everywhere.”",
          body2: ["People also described how hard flossing with braces is:"],
          quotes: ["“Even though I use orthodontic floss picks, it still feels difficult to floss as it gets stuck around the bracket nine out of 10 times.”",
                  "“The time it takes, it is also tedious.”",
                  "“For me, the most difficult part of cleaning braces is having to use dental floss and an oral irrigator to reach the back teeth; it's often practically impossible.”"],
          file: { text: "Download my Green's customer needs analysis (.xls)", url: "assets/files/Mariam_Customer_Needs_Analysis.xls" } },
        { h: "Quantitative Survey", widget: "survey",
          body: ["To check whether these problems were common, I ran a Qualtrics survey for people who clean around braces, other dental appliances or their own teeth. It asked how they clean today, how well water flossers work for them, and which qualities matter most in a cleaning product.",
                 "Throughout the project, 36 responses came in. I left out 10 because those people quit early, before reaching the importance or routine questions, so their answers weren't usable. That leaves 26 respondents in four groups: current appliance wearers (11), braces removed (9), retainer, bridge or implant (4) and no appliance (2). Fifteen own a water flosser."],
          list: ["14 of 15 owners get water sprayed outside the mouth at least sometimes.",
                 "13 of the 14 owners who answered still use floss or another tool as well.",
                 "73% say cleaning takes longer than they'd like, and 73% skip it when they're tired.",
                 "Today's flossers scored 65.6 on the System Usability Scale, just under the average of 68."] },
        { h: "Survey Charts", widget: "figs",
          body: ["These are the charts from my survey results report, made in R with all 26 responses. Click any chart to enlarge it."] },
        { h: "Persona", img: "assets/img/persona.png", cap: "Maya, built from the interview and observation patterns.",
          body: ["Maya, the busy adult with braces who finds oral cleaning time-consuming and tiring."],
          key: "“It's not a fun thing to do. It's very time-consuming.”",
          table: [["Who", "Graduate student and teaching assistant in Austin; buys her own oral care products"],
                  ["Appliance", "Metal braces for 2 years"],
                  ["Live", "Apartment with a shower that has its own tap; long days, late nights before deadlines"]],
          sections: [
            { h: "Goals", list: ["Get her braces off on schedule with clean teeth and healthy gums.",
                                  "Keep flossing under 2 minutes so it fits into her daily routine.",
                                  "Arrive at check-ups without a lecture about cleaning."] },
            { h: "Frustrations", list: ["The water flosser sprayed water everywhere at the sink, so she moved flossing into the shower.",
                                         "Her gums bleed every time she flosses, with string or water.",
                                         "The threader is slow, so she uses it about once a month.",
                                         "Can't see or reach her back molars.",
                                         "Her black water flosser hides at the back of the shower basket, and she forgets it.",
                                         "The bulky unit isn't worth packing for a trip."] },
            { h: "Behaviors", list: ["Brushes 5–7 minutes twice a day, using the electric brush for hard-to-reach spots.",
                                      "Water-flosses 2–3 times a week in the shower.",
                                      "Never uses a mirror; checks she's done when air passes freely between her teeth.",
                                      "Skips flossing on rushed mornings and anywhere away from home."] }],
          scenario: "It's 11 p.m. and Maya has just finished grading 40 reports for the course she TAs, with a chapter draft due to her advisor the next day. Maya wakes up late, checks her schedule for the day which reads: orthodontist adjustment, 8 a.m., before her 9:30 am meeting with her advisor. She rushes to the bathroom, digs the water flosser out from behind her face wash, refills it with warm water, and blasts her teeth at the sink to save time. Her gums bleed, water splashes everywhere, and she still isn't sure she got under every wire." },
        { h: "Key Takeaways", text: true,
          body: ["The research pointed to six needs that matter most to braces wearers:"],
          steps: ["Remove food debris from between teeth, brackets and wires.", "Reach tight spaces around teeth and brackets easily.", "Reach the back teeth.", "Finish quickly.", "Fill and empty easily.", "Clean gently on sore teeth and sensitive gums."] }
      ]
    },
    {
      id: "define", title: "Defining the Problem",
      intro: "Next I turned what people told me into numbers I could design and test against.",
      blocks: [
        { h: "House of Quality", widget: "hoq",
          body: ["I mapped 22 customer needs against 25 engineering requirements, weighting each need by its importance from the interviews and survey.",
                 "Click any requirement or need in the table to see its target and how it connects to the rest of the house."],
          key: "Debris removal at the brackets carries the most weight (8.2%), followed by cleaning that still works when the head is slightly off the gap (7.4%), fill-and-drain in 20 seconds (7.4%), a jet that still works when aimed 25° off (6.2%) and a cleaning head no thicker than 2 mm (5.8%).",
          file: { text: "Download the full House of Quality (.xlsx)", url: "assets/files/ArchRinse_House_of_Quality.xlsx" } },
        { h: "Black Box", img: "assets/img/blackbox.png", cap: "Black box of the Waterpik WF-20.",
          body: ["The black box from my teardown describes one overall job: remove debris from teeth and braces.",
                 "That job stays the same in the redesign. What changes is how the flosser does it."] },
        { h: "Functional Model, Before and After", widget: "fm",
          body: ["I drew the functional model of the Waterpik first, then redrew it for ArchRinse. The orange blocks in the second version are the parts I changed."],
          list: ["The fill slot and water tank become a slip-off tank you fill at the tap (about 79 mL).",
                 "The intake tube becomes a dip tube linked through the bulkhead, sealed by an O-ring and held by an inner latch.",
                 "The single orthodontic jet becomes a U-fork tip with 6 holes that sprays both sides at once.",
                 "The tip connector becomes a telescoping, bendable neck, so you stop twisting your wrist.",
                 "The pressure button becomes a P1–P3 slider, and the on/off slider becomes a latching button.",
                 "The pump stays the same, so the core is proven."] }
      ]
    },
    {
      id: "ideate", title: "Ideation",
      intro: "I used four different methods so I wouldn't settle on the first idea that came to mind.",
      blocks: [
        { h: "6-3-5 Brainwriting", widget: "sheets",
          body: ["With my classmates, I filled 18 sheets of 6-3-5 brainwriting: six people, three ideas each, five minutes per round, building on each other's sketches."] },
        { h: "Mind Map", img: "assets/img/mindmap.jpg", cap: "My hand-drawn mind map.",
          body: ["I mapped out more than 50 ideas around pumps, tips, power, water storage and splash control. It helped me see which parts of the flosser had the most room to change."] },
        { h: "Design by Analogy", img: "assets/img/locline.jpg", cap: "Loc-Line modular coolant hose.",
          body: ["I collected ten analogies from nearby and distant fields, from ultrasonic dental scalers and root-canal irrigation needles to snapping shrimp and dishwasher spray arms."],
          key: "The Loc-Line coolant hose used on machine tools holds its aim under flow. That became the bendable neck that stays at the angle you set for your back molars." },
        { h: "TRIZ", text: true,
          body: ["I took three conflicts from the roof of the House of Quality and worked through them with TRIZ:"],
          steps: ["Cleaning power vs. splash: a back-wash shroud that catches the rebound and sends it back over the bracket (principle 22, turn harm into benefit).",
                  "Thin tip vs. forgiving aim: a cradle that rides over the bracket row and sets the jet angle for you (principle 13, do it in reverse), the same idea as the U-fork.",
                  "Run time vs. size: a pulsed jet whose pauses halve the average flow, so a small tank lasts longer (principle 19, periodic action)."] }
      ]
    },
    {
      id: "select", title: "Concept Selection",
      intro: "I narrowed the ideas down to five sketched concepts and compared them with Pugh charts.",
      blocks: [
        { h: "Five Concepts", imgs: ["assets/img/concept-archrinse.jpg", "assets/img/concept-bottle.jpg", "assets/img/concept-ufork.jpg", "assets/img/concept-pen.jpg", "assets/img/concept-brushclip.jpg"],
          cap: "ArchRinse, Elastomeric Bottle, U-Fork Tip, Sip-Cartridge Pen and Brush-Clip Jet.",
          body: ["ArchRinse is a cordless body with a built-in tank, pressure slider and posable tip. The Elastomeric Bottle stores its own pressure, so it needs no motor. The U-Fork Tip straddles the wire and sprays both sides of a bracket. The Sip-Cartridge Pen fits in a pocket, and the Brush-Clip Jet clips onto a toothbrush."] },
        { h: "Pugh Charts", widget: "pugh",
          body: ["I scored the concepts on ten criteria taken from the customer needs and engineering targets, plus cost and development risk. To avoid favouring one design, every concept took a turn as the datum.",
                 "Pick a datum above the table to see each chart, and click a criterion to read my reasoning."],
          key: "The U-Fork Tip never scored below the datum, and ArchRinse came second. A tip can't work alone, so I combined them: the ArchRinse body with the U-fork tip.",
          file: { text: "Download the full Pugh charts (.xlsx)", url: "assets/files/ArchRinse_Pugh_Charts.xlsx" } }
      ]
    },
    {
      id: "prototype", title: "Prototyping and Testing",
      intro: "I built quickly, put each version in people's hands, and changed the design based on what they told me.",
      blocks: [
        { h: "Prototype 1", imgs: ["assets/img/p1-photo.jpg", "assets/img/p1-cad.png?v=2"], cap: "Prototype 1, printed at half scale, and its CAD.",
          body: ["The first prototype was a half-scale print, cheap and fast, so people could hold it and react."],
          voc: {"title": "Voice of Customer: Prototype 1 (looks-like)", "likes": ["I like the U-fork design… it can easily target where needs flossing without making a mess.", "The wire-core neck is a good idea!"], "dislikes": ["I don't think latching onto braces is good, and it's not sustainable.", "I would make the U-fork horizontal instead, and then maybe I can be able to floss between more than one tooth at a time.", "This current design might not reach the back teeth."]},
          key: "The feedback was specific, and it reshaped the tip." },
        { h: "Key Changes from Feedback", img: "assets/img/tip-states.png", cap: "The new tip: retracted, extended (+14.8 mm) and bent 36°.",
          tableHead: ["What users said", "What I changed"],
          table: [["Turn the U-fork horizontal", "The fork now lies flat along the teeth"],
                  ["Make it long enough for several teeth", "Six ports spread over three teeth"],
                  ["Latching onto the braces isn't sustainable", "Nothing clips to the brackets; the fork is placed and moved by hand"],
                  ["Make the neck telescoping", "The neck extends about 15 mm and bends on a wire core"]] },
        { h: "Prototype 2: Looks-Like and Work\u2011like with Norman's Principles Incorporated", widget: "norman",
          cap: "Norman's principles, numbered on the render.",
          side: { img: "assets/img/v2-labelled.png?v=3", cap: "ArchRinse Prototype 2" },
          body: ["For the second version, I used Don Norman's design principles so a first-time user could work it out without instructions. Click the numbers on the render."],
          list: ["P1–P3 pressure slider", "Latching power button and side USB-C port", "Fill port with plug and a snap-fit bottom cover", "Telescoping, bendable neck with the U-fork tip"],
          voc: {"title": "Voice of Customer: Prototype 2 (works-like and looks-like)", "likes": ["I like it… I target between the teeth, and I am not afraid of water spraying all over my mouth and accidentally swallowing the water.", "I could bend to a position that aligns well with back teeth or any part of my teeth, which is cool… I don't need to turn or flex the hand or wrist much, especially for the upper teeth.", "I like that it is extendable!", "This design keeps water spray and splash contained within a certain radius, unlike the current tip design, which could spray all over your surroundings if the tip isn't in your mouth during use."], "dislikes": ["Fork size seems too big to fit into the mouth comfortably.", "A little scared about the edges, maybe make it more rounded.", "It doesn't seat comfortably on the teeth."]},
          key: "Users asked me to remove the fillet on the fork, make the fork smaller and round off the edges." },
        { h: "Works-Like Prototype", imgs: ["assets/img/donor-core.jpg", "assets/img/workslike-rig.jpg", "assets/img/ufork-left.jpg", "assets/img/ufork-right.jpg"], cap: "The works-like rig and the printed U-fork tip from the left and right side, showing the spray holes and the flexible neck.",
          video: { src: "assets/img/workslike-demo.mp4", poster: "assets/img/workslike-demo-poster.jpg", cap: "The works-like prototype running: water sprays from the U-fork tip." },
          body: ["Instead of building a pump from scratch, I kept the proven insides of a cordless flosser (pump, motor, battery and control board) and extended its hose into the tank compartment.",
                 "This let me test the new tip with real water pressure early on."] }
      ]
    },
    {
      id: "next", title: "What's Next",
      intro: "The beta CAD is modelled and ready to print. Next, it has to prove the House of Quality targets on real hardware.",
      blocks: [
        { h: "Beta Prototype", widget: "norman2",
          body: ["I carried Don Norman's design principles into the final design so a first-time user can work it out without instructions. Click the numbers on the render."],
          cap: "Norman's principles on ArchRinse Beta Final.",
          side: { img: "assets/img/beta-final-labelled.png", cap: "ArchRinse Beta Final, labelled. Click to enlarge." },
          row2: [{ img: "assets/img/beta-final-drawing.png", cap: "Assembly drawing: exploded, isometric, front, side and top views, with the parts list. Click to enlarge." },
                 { video: { src: "assets/img/beta-final-simulation.mp4", poster: "assets/img/beta-final-simulation-poster.jpg" }, cap: "Simulation of how ArchRinse Beta Final works: refill, power latch, P1–P3 slider, water path, telescoping and bending tip, spray." }],
          file: { text: "Download the assembly drawing (PDF)", url: "assets/files/ArchRinse_Beta_Final_Assembly_Drawing.pdf" },
          tableHead: ["Requirement", "Pass mark"],
          table: [["Debris removed at the brackets and between teeth", "≥ 90%"], ["Full-mouth cleaning time", "≤ 60 s"], ["Tip thickness", "≤ 2.0 mm"],
                  ["Water escaping mouth zone", "≤ 10 mL per minute"], ["Leakage when held upside down for 60 s", "≤ 1 mL"],
                  ["Fill and drain time", "≤ 20 s"], ["Usability score (SUS)", "≥ 80"]] },
        { h: "Future Work", text: true,
          list: ["Design electrical schematics.",
                 "3D print beta prototype and assemble with electronics.",
                 "Conduct function and performance testing, e.g. run leak and flow tests, measure debris removal.",
                 "Test with at least five people with braces: timed sessions and a usability questionnaire."] }
      ]
    }
  ],

  /* Norman hotspots: x / y are % positions on the render */
  norman: {
    image: "assets/img/v2-render.png",
    spots: [
      { x: 41, y: 10, name: "Affordance", text: "The fork's shape fits over a tooth one obvious way." },
      { x: 59, y: 24, name: "Signifier", text: "Holes on the telescoping tube mark each length setting." },
      { x: 58, y: 32, name: "Constraint", text: "The tip snaps into its socket only one way." },
      { x: 66, y: 47, name: "Mapping", text: "The slider's position maps directly to pressure: P1, P2 or P3." },
      { x: 66, y: 55, name: "Feedback", text: "The power button clicks and latches, so you know it's on." }
    ]
  },

  norman2: {
    image: "assets/img/beta-final-norman.png",
    alt: "ArchRinse Beta Final render with numbered markers",
    spots: [
      { x: 49.5, y: 11.3, name: "Affordance", text: "The U-fork's shape fits over the teeth one obvious way, with the holes facing the gaps." },
      { x: 49.5, y: 30.4, name: "Signifier", text: "Rings on the telescoping tube mark each length setting." },
      { x: 46.2, y: 40.3, name: "Constraint", text: "The keyed tip socket only lets the tip click in one way." },
      { x: 38.8, y: 55.1, name: "Mapping", text: "The slider's position maps directly to pressure: P1 at the top, P3 at the bottom, with matching dots." },
      { x: 38.8, y: 63.3, name: "Feedback", text: "The power latch clicks and stays down, and the light by the slider shows it's on." },
      { x: 39.8, y: 83.8, name: "Signifier", text: "Grip lines and down arrows on the tank show where to hold it and which way to slide it off." }
    ]
  },

  /* survey charts (from the survey results report, 26 responses) */
  surveyFigs: [
    { src: "assets/img/survey/fig1.jpg", cap: "How often respondents clean between their teeth (number of respondents, n = 26)." },
    { src: "assets/img/survey/fig2.jpg", cap: "Tools respondents currently use to clean between their teeth. Blue bars are water flossers; grey bars are all other tools." },
    { src: "assets/img/survey/fig3.jpg", cap: "How often water flosser owners also use string floss or another tool (owners who answered, n = 14 of 15)." },
    { src: "assets/img/survey/fig4.jpg", cap: "Mean frequency of water flosser problems among owners, with 95% confidence intervals (n = 15)." },
    { src: "assets/img/survey/fig5.jpg", cap: "Reasons non-owners give for not using a water flosser (number of respondents, select all that apply, n = 11)." },
    { src: "assets/img/survey/fig6.jpg", cap: "Mean importance of each quality of a braces cleaning routine (n = 26)." },
    { src: "assets/img/survey/fig7.jpg", cap: "Distribution of importance ratings for each quality: share (count) of respondents choosing each rating, with each quality's mean rating at left." },
    { src: "assets/img/survey/fig8.jpg", cap: "Mean importance of the six highest-rated qualities by segment (current appliance n = 11, braces removed n = 9, retainer/bridge/implant n = 4, no appliance n = 2). Direction only." },
    { src: "assets/img/survey/fig9.jpg", cap: "Where respondents learn about oral-care products (% of respondents, n = 26)." }
  ],

  functional: {
    before: "assets/img/fm-before.jpg?v=3", after: "assets/img/fm-after.jpg?v=2",
    drawioBefore: "assets/files/Waterpik_Functional_Model.drawio", drawioAfter: "assets/files/ArchRinse_Functional_Model.drawio"
  }
};
