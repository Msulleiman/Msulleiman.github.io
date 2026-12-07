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
    { name: "Cleans between teeth, brackets, and under the wire", link: "Removes food at brackets (E1 ≥ 90%, E6 tip ≤ 2 mm)", r: [3, 2, 5, 3, 3],
      why: "U-fork jets both sides of the teeth and bracket (5); Pulsed single-jet tips and the brush-assisted jet clean one face at a time (3); Bottle pressure falls as the balloon empties (2)." },
    { name: "Reaches back teeth", link: "Reaches back teeth (E7 works ±25° off)", r: [3, 2, 5, 4, 4],
      why: "Wire-core posable neck holds an angle for molars (5); Slim pen body and a toothbrush head reach the back (4); Rigid tip needs a wrist twist (3); Bulky bottle (2)." },
    { name: "Splash control", link: "Keeps user dry (E9 ≤ 10 mL / min)", r: [3, 4, 4, 3, 2],
      why: "Low balloon pressure, and fork arms that shield both sides, splash less (4); Standard jets (3); Open jet beside a foaming brush splashes most (2)." },
    { name: "Full-mouth cleaning time", link: "Completes quickly (E2 ≤ 60 s)", r: [3, 2, 5, 3, 4],
      why: "One placement cleans both sides of a tooth (5); Brushing and flossing in one step (4); Standard tips (3); Bottle needs re-pressurizing and has low flow (2)." },
    { name: "Water per fill", link: "Cleans whole mouth without refilling (E5 ≥ 90 s)", r: [5, 4, 3, 3, 1],
      why: "Built-in tank plus a sip straw from a cup (5); Large balloon reservoir (4); U-fork uses its host flosser's tank; pen pouch is small (3). Clip module holds very little (1)." },
    { name: "Ease of fill and drain", link: "Fills and empties easily (E12 ≤ 20 s)", r: [4, 4, 3, 3, 2],
      why: "Wide flip lid, or faucet adapter with duck-bill drain (4); Host tank, or refilling pouches (3); Small fill cap on the clip module (2)." },
    { name: "Portability and storage", link: "Easy to use away from home · packs compactly", r: [3, 2, 3, 5, 4],
      why: "Pen size, docks in a puck (5); Clips onto a brush you already carry (4); Handheld body, or a tip that still needs its host unit (3); Bottle with carry loop is bulkiest (2)." },
    { name: "Ease of use", link: "Controls understood quickly (Rating ≥ 80%)", r: [4, 3, 3, 3, 2],
      why: "Button and slider, like flossers people know (4); Faucet pressurizing, cartridge swaps, or straddling each tooth take learning (3); Coordinating brushing with the jet (2)." },
    { name: "Cost to the user", link: "Affordable (E22 ≤ $40)", r: [2, 5, 5, 3, 3],
      why: "No motor or battery, so bottle and tip are cheapest (5); Pen and clip need a small pump and cell (3); Full pump, battery, board and valves (2)." },
    { name: "Development risk", link: "Team can build a working beta (incl. prototype feedback)", r: [4, 3, 3, 2, 2],
      why: "Needs an electrical circuit (can reuse existing circuit) (4); Balloon pressure regulation and fine fork ports are untested (3); Miniature pump with cartridge valves, or a universal waterproof clip (2)." }
  ]
};
