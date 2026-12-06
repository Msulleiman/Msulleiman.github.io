/* Pugh chart data. Ratings are 1 (poor) to 5 (best).
   The + / 0 / − marks are worked out from these ratings, so change a rating
   here and every datum round on the site updates. */
window.PUGH = {
  concepts: [
    { id: "archrinse", name: "ArchRinse",          img: "assets/img/concept-archrinse.jpg", blurb: "Cordless body with a built-in tank, pressure slider and posable tip." },
    { id: "bottle",    name: "Elastomeric Bottle", img: "assets/img/concept-bottle.jpg",    blurb: "A stretchy reservoir stores its own pressure, so it sprays with no motor." },
    { id: "ufork",     name: "U-Fork Tip",         img: "assets/img/concept-ufork.jpg",     blurb: "A forked nozzle straddles the wire and sprays both sides of a bracket at once." },
    { id: "pen",       name: "Sip-Cartridge Pen",  img: "assets/img/concept-pen.jpg",       blurb: "Pen-sized pocket flosser that runs from a small refillable cartridge." },
    { id: "brushclip", name: "Brush-Clip Jet",     img: "assets/img/concept-brushclip.jpg", blurb: "A small jet that clips onto a toothbrush, so you brush and rinse together." }
  ],
  criteria: [
    { name: "Cleans brackets and under the wire", link: "E1 ≥ 90% debris removed · E6 tip ≤ 2 mm", r: [3, 2, 5, 3, 3],
      why: "The U-fork sprays both sides of the bracket. Single jets and the brush clip clean one face at a time. Bottle pressure drops as it empties." },
    { name: "Reaches back teeth", link: "E7 works when aimed ±25° off", r: [3, 2, 5, 4, 4],
      why: "A wire-core neck holds an angle for molars. The slim pen and a brush head reach the back. A rigid tip needs a wrist twist; the bottle is bulky." },
    { name: "Splash control", link: "E9 ≤ 10 mL escaping per minute", r: [3, 4, 4, 3, 2],
      why: "Low bottle pressure and fork arms that shield both sides splash less. An open jet beside a foaming brush splashes most." },
    { name: "Full-mouth cleaning time", link: "E2 ≤ 60 s", r: [3, 2, 5, 3, 4],
      why: "One placement cleans both sides of a tooth. Brushing and flossing in one step saves time. The bottle needs re-pressurizing." },
    { name: "Water per fill", link: "E5 ≥ 90 s run time", r: [5, 4, 3, 3, 1],
      why: "Built-in tank plus a sip straw from a cup. Large bottle reservoir. The fork uses its host's tank; the pen pouch and clip module are small." },
    { name: "Ease of fill and drain", link: "E12 ≤ 20 s", r: [4, 4, 3, 3, 2],
      why: "Wide flip lid or a faucet adapter. Host tank or refill pouches. The clip module has a tiny fill cap." },
    { name: "Portability and storage", link: "Easy away from home · packs small", r: [3, 2, 3, 5, 4],
      why: "The pen docks in a puck. The clip rides on a brush you already carry. The bottle with carry loop is bulkiest." },
    { name: "Ease of use and learning", link: "E16 SUS ≥ 80", r: [4, 3, 3, 3, 2],
      why: "A button and slider work like flossers people know. Pressurizing, cartridge swaps or straddling each tooth take learning." },
    { name: "Cost to the user", link: "E22 ≤ $40", r: [2, 5, 5, 3, 3],
      why: "No motor or battery makes the bottle and tip accessory cheapest. A full pump, battery and board cost most." },
    { name: "Development risk", link: "Can we build a working beta?", r: [4, 3, 3, 2, 2],
      why: "ArchRinse reuses a working donor pump. Bottle pressure control and fine fork ports are untested. A tiny pump or waterproof clip is hardest." }
  ]
};
