/* Renders the site from content.js and the data files. Most edits belong in content.js. */
(function () {
  "use strict";
  const S = window.SITE, SV = window.SURVEY, H = window.HOQ, P = window.PUGH;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const head = (num, eyebrow, title, lead) =>
    `<div class="sec-head reveal"><span class="eyebrow"><b>${num}</b>${esc(eyebrow)}</span><h2>${esc(title)}</h2>${lead ? `<p>${esc(lead)}</p>` : ""}</div>`;
  const fig = (src, cap, ar) =>
    `<figure class="fig reveal"><div class="fig__img" style="--ar:${ar || "4/3"}"><img src="${esc(src)}" alt="${esc(cap)}" loading="lazy" data-zoom data-cap="${esc(cap)}"></div>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`;
  const set = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  /* ---------- hero ---------- */
  set("hero", `<div class="wrap"><div class="hero__grid">
    <div class="reveal">
      <span class="eyebrow" style="--pc:var(--coral);--pcs:var(--coral-soft)">${esc(S.hero.kicker)}</span>
      <h1><span>${esc(S.hero.title)}</span></h1>
      <p class="hero__tag">${esc(S.hero.tagline)}</p>
      <p class="hero__intro">${esc(S.hero.intro)}</p>
      <div class="hero__cta"><a class="btn btn--solid" href="#needs">See the journey ↓</a><a class="btn" href="#final">Jump to the prototypes</a></div>
      <dl class="hero__meta">${S.project.meta.map((m) => `<div><dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd></div>`).join("")}</dl>
    </div>
    <div class="hero__art reveal"><div class="hero__ring"></div><img src="${esc(S.hero.image)}" alt="Render of the ArchRinse v2 water flosser with its U-fork tip" data-zoom data-cap="ArchRinse v2 render"></div>
  </div>
  <div class="stats">${S.hero.stats.map((s) => `<div class="stat reveal"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div></div>`);

  /* ---------- process ---------- */
  set("process", `<div class="wrap"><div class="steps">${S.process.map((p, i) =>
    `<a class="step reveal" data-phase="${i + 1}" href="#${p.target}"><i>${i + 1}</i><h3>${esc(p.step)}</h3><p>${esc(p.detail)}</p></a>`).join("")}</div></div>`);

  /* ---------- highlights ---------- */
  const PR = S.project;
  set("highlights", `<div class="wrap"><div class="hl2">
    <div class="hl2__text reveal"><h2>Project at a glance</h2>${PR.highlights.map((h, i) => `<div class="hl2__item" data-phase="${[1, 4, 3][i]}"><h3>${esc(h[0])}</h3><p>${esc(h[1])}</p></div>`).join("")}</div>
    <figure class="hl2__fig reveal"><img src="${esc(PR.cover.src)}" alt="${esc(PR.cover.cap)}" data-zoom data-cap="${esc(PR.cover.cap)}"><figcaption>${esc(PR.cover.cap)}</figcaption></figure>
  </div></div>`);

  /* ---------- mission ---------- */
  const M = S.mission;
  set("mission", `<div class="wrap">${head("01", "Mission statement", "Why ArchRinse exists")}
    <div class="mission-quote reveal">“${esc(M.statement)}”<small>${esc(M.description)}</small></div>
    <div class="grid g4">${M.cards.map((c) => `<div class="card reveal"><h3>${esc(c.title)}</h3><ul>${c.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`).join("")}</div>
    <div class="evidence reveal"><p>${esc(M.evidence.text)}</p><a href="${esc(M.evidence.url)}" target="_blank" rel="noopener">${esc(M.evidence.cite)} ↗</a></div></div>`);

  /* ---------- existing ---------- */
  set("existing", `<div class="wrap">${head("01", "Problem", "What braces wearers use today")}
    <p class="lead-line reveal">${esc(S.existing.lead)}</p>
    <div class="grid g4 keep2">${S.existing.items.map((t) => `<figure class="fig tool reveal"><div class="fig__img"><img src="${esc(t.img)}" alt="${esc(t.name)}" loading="lazy" data-zoom data-cap="${esc(t.name)}"></div><div class="tool__body"><h3>${esc(t.name)}</h3><p>${esc(t.gap)}</p></div></figure>`).join("")}</div></div>`);

  /* ---------- needfinding ---------- */
  const N = S.needfinding;
  set("needs", `<div class="wrap">${head("02", "Customer needfinding", "Listening before designing", "I combined interviews, observations and a survey so every need on the list has evidence behind it.")}
    <div class="grid g3">${N.methods.map((m) => `<div class="card method reveal"><b>${esc(m.value)}</b><div><h3>${esc(m.label)}</h3><p class="muted small">${esc(m.note)}</p></div></div>`).join("")}</div>
    <div class="quotes">${N.quotes.map((q) => `<div class="quote reveal"><p>${esc(q.text)}</p><span>${esc(q.who)}</span></div>`).join("")}</div>
    <h3 class="sub reveal" style="margin-top:0">Survey results <span class="muted small">(n = ${SV.n}; water flosser owners n = ${SV.owners})</span></h3>
    <div class="chips tabs reveal" role="tablist" id="svTabs"></div>
    <div class="card chartcard reveal"><div class="chartbox"><canvas id="svChart" aria-label="Survey chart" role="img"></canvas></div><div class="chart-note" id="svNote"></div></div>
    <div class="headlines">${N.headlines.map((h) => `<div class="headline reveal"><b>${esc(h.value)}</b><span>${esc(h.label)}</span></div>`).join("")}</div></div>`);

  /* ---------- persona ---------- */
  const PE = S.persona;
  set("persona", `<div class="wrap">${head("03", "Persona", "Meet " + PE.name, "Built from the interview and observation patterns, so every frustration below came from a real person.")}
    <div class="card persona reveal"><div class="persona__side"><img src="${esc(PE.img)}" alt="Illustration of ${esc(PE.name)}, an adult with braces"><div><h3>${esc(PE.name)}</h3><p>${esc(PE.title)}</p></div><blockquote>“${esc(PE.quote)}”</blockquote></div>
    <div class="persona__main"><dl class="facts">${PE.facts.map((f) => `<div><dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd></div>`).join("")}</dl>
    <div class="grid g2"><div><h4>Goals</h4><ul>${PE.goals.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></div><div><h4>Frustrations</h4><ul>${PE.pains.map((g) => `<li>${esc(g)}</li>`).join("")}</ul></div></div>
    <p class="scenario"><strong>A typical morning: </strong>${esc(PE.scenario)}</p></div></div></div>`);

  /* ---------- HoQ ---------- */
  const top5 = S.hoq.top5.map((t, i) => `<div class="t5 reveal"><i>${i + 1}</i><div><h4>${esc(t.need)}</h4><small>${esc(t.evidence)}</small></div><span class="arrow">→</span><div><h4>${esc(t.er)}</h4><small>Engineering requirement</small></div><span class="tgt">${esc(t.target)}</span></div>`).join("");
  set("hoq", `<div class="wrap">${head("04", "House of Quality", "From needs to numbers", S.hoq.lead)}
    <h3 class="sub reveal" style="margin-top:0">The five needs that drive the design</h3><div class="top5">${top5}</div>
    <h3 class="sub reveal">Full House of Quality <span class="muted small">(${H.needs.length} needs × ${H.ers.length} requirements)</span></h3>
    <div class="legend reveal"><span><i class="sw" style="background:var(--teal)"></i>9 strong</span><span><i class="sw" style="background:color-mix(in srgb,var(--teal) 45%,var(--surface))"></i>3 moderate</span><span><i class="sw" style="background:color-mix(in srgb,var(--teal) 16%,var(--surface))"></i>1 weak</span><span>Click a requirement or need to inspect it.</span>
    ${S.hoq.file ? `<a class="btn" href="${esc(S.hoq.file)}" download style="margin-left:auto">Download the spreadsheet</a>` : ""}</div>
    <div class="swipe"></div><div class="hoq-wrap reveal"><div class="hoq-scroll" id="hoqScroll"></div><aside class="card hoq-panel" id="hoqPanel" aria-live="polite"></aside></div>
    <div class="card reveal" style="margin-top:22px"><h3>Which requirements matter most</h3><p class="muted small">Relative importance = Σ(need weight × relationship), as a share of the total.</p><div class="ranking"><canvas id="erChart" role="img" aria-label="Requirement importance ranking"></canvas></div></div></div>`);

  /* ---------- functional ---------- */
  const F = S.functional;
  set("functional", `<div class="wrap">${head("05", "Black box & functional model", "Same job, new sub-functions", F.note)}
    <div class="grid g2" style="align-items:start">${fig(F.blackbox, "Black box of the Waterpik WF-20 (unchanged by the redesign)", "1152/832")}
      <div class="card reveal"><h3>What changed</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sub-function</th><th>Waterpik (before)</th><th>ArchRinse (after)</th></tr></thead><tbody>
      ${F.changes.map((c) => `<tr><td>${esc(c[0])}</td><td class="old">${esc(c[1])}</td><td>${esc(c[2])}</td></tr>`).join("")}</tbody></table></div></div></div>
    <h3 class="sub reveal">Functional model</h3>
    <div class="fm-tabs chips reveal" role="tablist"><button class="chip" role="tab" aria-selected="true" data-fm="before">Before: Waterpik WF-20</button><button class="chip" role="tab" aria-selected="false" data-fm="after">After: ArchRinse</button></div>
    <div class="fm-view reveal"><img id="fmImg" src="${esc(F.before)}" alt="Functional model of the Waterpik WF-20" data-zoom data-cap="Functional model: Waterpik WF-20 (before)"></div>
    <div class="fm-actions reveal"><a class="btn" id="fmEdit" target="_blank" rel="noopener">Open in diagrams.net ↗</a><a class="btn" id="fmDl" download>Download .drawio</a><span class="muted small" style="align-self:center">Orange lines are energy, thick blue lines are material, dashed green lines are signals.</span></div></div>`);

  /* ---------- ideas ---------- */
  const I = S.ideas;
  const sheets = Array.from({ length: I.sheets }, (_, k) => `assets/img/635-${String(k + 1).padStart(2, "0")}.jpg`);
  set("ideas", `<div class="wrap">${head("06", "Idea generation", "Four ways to get past the obvious")}
    <div class="grid g4 keep2">${I.stats.map((s, i) => `<div class="stat reveal"><b style="color:var(--indigo)">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div>
    <h3 class="sub reveal">6-3-5 brainwriting <span class="muted small">(swipe through all ${I.sheets} sheets)</span></h3>
    <div class="strip reveal">${sheets.map((s, k) => `<button type="button" data-zoom-src="${s}" data-cap="6-3-5 sheet ${k + 1} of ${I.sheets}" data-group="635" aria-label="Open 6-3-5 sheet ${k + 1}"><img src="${s}" alt="" loading="lazy"></button>`).join("")}</div>
    <div class="grid g2" style="margin-top:36px;align-items:start">
      ${fig(I.mindmap, "Hand-drawn mind map with 50+ nodes", "1050/1388")}
      <div><h3 class="sub reveal" style="margin-top:0">Design by analogy</h3><div class="grid g2">${I.analogies.map((a) => `<div class="card analog reveal${a.winner ? " win" : ""}">${a.winner ? '<span class="badge">Used</span>' : ""}<small>${esc(a.domain)}</small><h4>${esc(a.name)}</h4><p>${esc(a.idea)}</p></div>`).join("")}</div></div></div>
    <h3 class="sub reveal">TRIZ: three contradictions from the House of Quality roof</h3>
    <div class="triz">${I.triz.map((t) => `<div class="card reveal"><div><h4>${esc(t.conflict)}</h4><small>${esc(t.params)}</small></div><p>${esc(t.idea)}</p></div>`).join("")}</div></div>`);

  /* ---------- pugh ---------- */
  set("pugh", `<div class="wrap">${head("07", "Concept selection", "Five concepts, five Pugh charts", S.pugh.lead)}
    <div class="concepts">${P.concepts.map((c) => `<div class="card concept reveal"><img src="${esc(c.img)}" alt="Sketch of the ${esc(c.name)} concept" loading="lazy" data-zoom data-cap="Concept sketch: ${esc(c.name)}"><div><h4>${esc(c.name)}</h4><p>${esc(c.blurb)}</p></div></div>`).join("")}</div>
    <div class="reveal" style="display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-bottom:14px"><strong>Pick the datum:</strong><div class="chips" id="datumChips" role="tablist"></div></div>
    <div class="swipe"></div><div class="pugh-scroll reveal"><table class="pugh" id="pughTable"></table></div>
    <p class="muted small reveal" style="margin-top:10px">+ better than the datum · 0 same · − worse. Click a criterion to see the reasoning.</p>
    <div class="pugh-sum"><div class="card reveal"><h3>Net score in every round</h3><div class="tbl-wrap"><table class="heat" id="heat"></table></div></div>
      <div class="winner reveal"><div><h3>ArchRinse body + U-fork tip</h3><p>${esc(S.pugh.result)}</p></div></div></div></div>`);

  /* ---------- prototype 1 ---------- */
  const P1 = S.proto1;
  set("proto1", `<div class="wrap">${head("08", "Preliminary prototyping & feedback", P1.title, "A quick, cheap print to put in people's hands. Their feedback reshaped the tip.")}
    <div class="grid g3">${P1.images.map((im, i) => fig(im.src, im.cap, i === 1 ? "3/4" : "1/1")).join("")}</div>
    <div class="grid g2" style="margin-top:28px;align-items:center"><div class="fb reveal"><ul>${P1.feedback.map((f) => `<li><span class="h">${esc(f.heard)}</span><span class="a">→</span><span class="d">${esc(f.did)}</span></li>`).join("")}</ul></div>
    ${fig(P1.tipImage.src, P1.tipImage.cap, "880/586")}</div></div>`);

  /* ---------- Norman ---------- */
  const NO = S.norman;
  set("norman", `<div class="wrap">${head("09", "Prototype 2 · Norman's principles", NO.title, NO.lead)}
    <div class="norman"><div class="hs reveal"><img src="${esc(NO.image)}" alt="ArchRinse v2 render with numbered markers">${NO.hotspots.map((h, i) => `<button type="button" style="left:${h.x}%;top:${h.y}%" data-hs="${i}" aria-pressed="false" aria-label="${esc(h.name)}">${i + 1}</button>`).join("")}</div>
    <div><div class="principles">${NO.hotspots.map((h, i) => `<button type="button" class="principle reveal" data-hs="${i}" aria-pressed="false"><i>${i + 1}</i><div><h4>${esc(h.name)}</h4><p>${esc(h.text)}</p></div></button>`).join("")}</div>
    <div class="note-box reveal"><h4>What users said about prototype 2</h4><ul>${NO.feedback.map((f) => `<li>${esc(f)}</li>`).join("")}</ul></div></div></div></div>`);

  /* ---------- final ---------- */
  const FI = S.final;
  const thumbs = (arr, cls) => `<div class="thumbs ${cls || ""}">${arr.map((im) => `<figure><img src="${esc(im.src)}" alt="${esc(im.cap)}" loading="lazy" data-zoom data-cap="${esc(im.cap)}"><figcaption>${esc(im.cap)}</figcaption></figure>`).join("")}</div>`;
  set("final", `<div class="wrap">${head("10", "Final prototypes", "Works-like inside, looks-like outside")}
    <div class="duo"><div class="card reveal"><span class="pill">Works-like</span><h3>${esc(FI.workslike.title)}</h3><p class="muted">${esc(FI.workslike.text)}</p>${thumbs(FI.workslike.images)}</div>
    <div class="card reveal"><span class="pill">Looks-like</span><h3>${esc(FI.lookslike.title)}</h3><p class="muted">${esc(FI.lookslike.text)}</p>${thumbs(FI.lookslike.images, "two")}</div></div>
    <dl class="specs">${FI.specs.map((s) => `<div class="reveal"><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join("")}</dl></div>`);

  /* ---------- beta ---------- */
  const B = S.beta;
  set("beta", `<div class="wrap">${head("11", "Beta prototype plan", "Prove it against the targets", B.lead)}
    <div class="beta"><ol class="timeline">${B.steps.map((s) => `<li class="reveal"><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></li>`).join("")}</ol>
    <div class="beta__img reveal"><img src="${esc(B.image)}" alt="ArchRinse v2 beta CAD, side view" data-zoom data-cap="Beta CAD: ArchRinse v2"></div>
    <div class="card reveal"><h3>Bench tests and pass marks</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Req.</th><th>Metric</th><th>Target</th></tr></thead><tbody>${B.tests.map((t) => `<tr title="${esc(t[3])}"><td>${esc(t[0])}</td><td>${esc(t[1])}<br><span class="muted small">${esc(t[3])}</span></td><td class="target">${esc(t[2])}</td></tr>`).join("")}</tbody></table></div></div></div></div>`);

  /* ---------- future ---------- */
  set("future", `<div class="wrap">${head("12", "Future work", "What I'd do next")}
    <div class="grid g4">${S.future.map((f) => `<div class="card reveal"><h3>${esc(f.title)}</h3><p class="muted">${esc(f.text)}</p></div>`).join("")}</div></div>`);

  /* ---------- footer ---------- */
  const pe = S.person;
  const links = [pe.email && `<a class="btn" href="mailto:${esc(pe.email)}">${esc(pe.email)}</a>`, pe.linkedin && `<a class="btn" href="${esc(pe.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>`, pe.resume && `<a class="btn" href="${esc(pe.resume)}" target="_blank" rel="noopener">Résumé ↗</a>`, `<a class="btn" href="#top">Back to top ↑</a>`].filter(Boolean).join("");
  set("contact", `<div class="wrap"><div><h2>Thanks for following the journey.</h2><p style="margin-top:10px">${esc(pe.name)} · ${esc(pe.role)} · ${esc(pe.school)}</p></div><div class="links">${links}</div><small>${esc(pe.course)}. Survey data: Qualtrics, cleaned December 5, 2026. Existing-product photos belong to their manufacturers.</small></div>`);

  /* section labels show the design phase */
  const PHN = ["", "Research", "Define", "Ideate", "Select", "Prototype", "Next steps"];
  $$("main section[data-phase] .sec-head .eyebrow b").forEach((b) => { b.textContent = PHN[+b.closest("section").dataset.phase]; });

  /* ---------- stories: first-person notes under each section title ---------- */
  Object.entries(S.stories || {}).forEach(([id, s]) => {
    const h = $(`#${id} .sec-head`); if (!h) return;
    h.insertAdjacentHTML("afterend", `<div class="story reveal">${(s.story || []).map((p) => `<p>${esc(p)}</p>`).join("")}${s.takeaway ? `<p class="takeaway"><span>Key takeaway</span>${esc(s.takeaway)}</p>` : ""}</div>`);
  });

  /* =============== interactivity =============== */

  const narrow = () => innerWidth < 640;
  function wrap(label, n) { if (!narrow()) return label; const w = label.split(" "), out = [""]; w.forEach((x) => { if ((out[out.length - 1] + " " + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + " " + x).trim(); }); return out; }
  /* survey charts */
  let svChart;
  const tabs = [
    { id: "imp", label: "What matters most", pc: "--aqua", build: () => ({
        labels: SV.importance.map((d) => d.label), data: SV.importance.map((d) => d.mean), min: 1, max: 5, fmt: (v) => v.toFixed(2),
        tip: (i) => `95% CI ± ${SV.importance[i].ci} · n = ${SV.importance[i].n}`, axis: "Mean importance (1–5)" }),
      note: () => `<h3>Hygiene and the bracket needs lead</h3><p>Easy to keep hygienic scored highest (${SV.importance[0].mean}). Removing food at brackets (${SV.importance[1].mean}), cleaning under the wire and reaching back teeth follow. Quiet operation ranked last.</p><div class="big">${SV.importance[0].mean} / 5</div><p class="small">top importance score, n = ${SV.n}</p>` },
    { id: "prob", label: "Owners' problems", pc: "--coral", build: () => ({
        labels: SV.problems.map((d) => d.label), data: SV.problems.map((d) => d.mean), min: 1, max: 5, fmt: (v) => v.toFixed(2),
        tip: (i) => `${SV.problems[i].atleast} of ${SV.problems[i].n} say at least “sometimes”`, axis: "Mean frequency (1 never – 5 always)" }),
      note: () => `<h3>Spray is the everyday problem</h3><p>${SV.problems[0].atleast} of ${SV.problems[0].n} owners get water sprayed outside the mouth at least sometimes. Refilling partway comes next.</p><div class="big">${SV.problems[0].atleast} of ${SV.problems[0].n}</div><p class="small">owners deal with spray</p>` },
    { id: "burden", label: "Routine burden", pc: "--teal", build: () => ({
        labels: SV.burden.map((d) => d.label), data: SV.burden.map((d) => d.pct), min: 0, max: 100, fmt: (v) => v + "%",
        tip: (i) => `${SV.burden[i].agree} of ${SV.n} agree or strongly agree`, axis: "% agree" }),
      note: () => `<h3>It takes too long, so people skip it</h3><p>Nearly three in four say cleaning takes longer than they'd like, and the same share skip it when tired. Median time is ${SV.minutesMedian} minutes, not counting brushing.</p><div class="big">${SV.burden[0].pct}%</div><p class="small">say it takes too long</p>` },
    { id: "tools", label: "Tools used", pc: "--indigo", build: () => ({
        labels: SV.tools.map((d) => d.label), data: SV.tools.map((d) => d.pct), min: 0, max: 100, fmt: (v) => v + "%",
        tip: (i) => `${SV.tools[i].count} of ${SV.n} respondents`, axis: "% of respondents", hi: (l) => /water flosser/.test(l) }),
      note: () => `<h3>Nobody relies on one tool</h3><p>Respondents use ${SV.toolsMean} tools on average. ${SV.owners} of ${SV.n} own a water flosser, and ${SV.otherTool.slice(2).reduce((a, b) => a + b, 0)} of ${SV.otherTool.reduce((a, b) => a + b, 0)} owners who answered still use floss or another tool at least sometimes.</p><div class="big">${SV.toolsMean}</div><p class="small">tools per person</p>` },
    { id: "why", label: "Why no flosser", pc: "--amber", build: () => ({
        labels: SV.reasons.map((d) => d.label), data: SV.reasons.map((d) => d.count), min: 0, max: Math.max(...SV.reasons.map((d) => d.count)) + 1, fmt: (v) => v,
        tip: (i) => `${SV.reasons[i].count} of ${SV.nonowners} non-owners`, axis: "Non-owners (select all)" }),
      note: () => `<h3>Awareness and benefit, then cost and space</h3><p>Among ${SV.nonowners} non-owners, not knowing about water flossers and not seeing the need were most common.</p><div class="big">${SV.nonowners}</div><p class="small">non-owners answered</p>` },
    { id: "src", label: "Where they learn", pc: "--rose", build: () => ({
        labels: SV.sources.map((d) => d.label), data: SV.sources.map((d) => d.pct), min: 0, max: 100, fmt: (v) => v + "%",
        tip: (i) => `${SV.sources[i].count} of ${SV.n} respondents`, axis: "% of respondents" }),
      note: () => `<h3>Dental professionals are the channel</h3><p>Dentists and orthodontists are where most people hear about oral-care products, so they need a clear reason to recommend it.</p><div class="big">${SV.sources[0].pct}%</div><p class="small">learn from their dentist or hygienist</p>` }
  ];
  function drawSurvey(id) {
    const t = tabs.find((x) => x.id === id), d = t.build(), col = css(t.pc), muted = css("--muted"), line = css("--line"), ink = css("--ink");
    $$("#svTabs .chip").forEach((c) => c.setAttribute("aria-selected", c.dataset.id === id));
    $("#svTabs").style.setProperty("--pc", `var(${t.pc})`);
    $("#svNote").innerHTML = t.note(); $("#svNote").style.setProperty("--pc", `var(${t.pc})`);
    if (!window.Chart) { $(".chartbox").innerHTML = `<p class="muted">Chart library didn't load. ${d.labels.map((l, i) => `${esc(l)}: ${d.fmt(d.data[i])}`).join(" · ")}</p>`; return; }
    if (svChart) svChart.destroy();
    svChart = new Chart($("#svChart"), {
      type: "bar",
      data: { labels: d.labels.map((l) => wrap(l, 16)), datasets: [{ data: d.data, backgroundColor: d.labels.map((l) => (d.hi && !d.hi(l) ? css("--zero") : col)), borderRadius: 6, barPercentage: 0.78 }] },
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false, animation: { duration: 600 },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `${d.fmt(c.raw)} · ${d.tip(c.dataIndex)}` } } },
        scales: { x: { min: d.min, max: d.max, grid: { color: line }, ticks: { color: muted }, title: { display: true, text: d.axis, color: muted } },
                  y: { grid: { display: false }, ticks: { color: ink, autoSkip: false, font: { size: narrow() ? 11 : 12.5 } } } }
      },
      plugins: [{ id: "vals", afterDatasetsDraw(ch) { const ctx = ch.ctx; ctx.save(); ctx.font = "600 12px Inter, sans-serif"; ctx.fillStyle = ink; ctx.textBaseline = "middle";
        ch.getDatasetMeta(0).data.forEach((b, i) => ctx.fillText(d.fmt(d.data[i]), b.x + 6, b.y)); ctx.restore(); } }]
    });
  }
  $("#svTabs").innerHTML = tabs.map((t) => `<button class="chip" role="tab" data-id="${t.id}" aria-selected="false">${esc(t.label)}</button>`).join("");
  $("#svTabs").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) drawSurvey(b.dataset.id); });

  /* HoQ table */
  const sym = { 9: "●", 3: "○", 1: "△" };
  const maxRel = Math.max(...H.ers.map((e) => e.rel));
  let rows = "", lastG = "";
  H.needs.forEach((n, ri) => {
    if (n.group !== lastG) { rows += `<tr class="grp"><td colspan="${H.ers.length + 2}">${esc(n.group)}</td></tr>`; lastG = n.group; }
    rows += `<tr data-r="${ri}"><th class="need" scope="row" data-r="${ri}">${esc(n.need.replace(/^(The )?[Ff]losser /, ""))}</th><td class="imp" title="Importance (1–5)">${n.imp}</td>${H.ers.map((e, ci) => {
      const v = n.rel[e.id]; return `<td class="c" data-c="${ci}" data-r="${ri}" ${v ? `data-v="${v}" title="${esc(n.need)} ↔ ${esc(e.name)}: ${v}"` : ""}>${v ? `<span>${sym[v]}</span>` : ""}</td>`; }).join("")}</tr>`;
  });
  const foot = (label, f) => `<tr class="foot"><th colspan="2">${label}</th>${H.ers.map((e, ci) => `<td data-c="${ci}">${f(e)}</td>`).join("")}</tr>`;
  $("#hoqScroll").innerHTML = `<table class="hoq"><thead><tr><th class="need">Customer need</th><th class="imp" title="Importance">Wt</th>${H.ers.map((e, ci) => `<th class="er" data-c="${ci}" title="${esc(e.id + ". " + e.name)}"><span>${esc(e.name)}</span><b>${e.id}</b></th>`).join("")}</tr></thead><tbody>${rows}
    ${foot("Direction", (e) => esc(e.dir))}${foot("Target", (e) => `<span title="${esc(e.unit)}">${esc(e.target)}</span>`)}${foot("Unit", (e) => `<span class="small">${esc(e.unit)}</span>`)}
    ${foot("Rel. importance", (e) => `<span class="bar" style="height:${Math.round(4 + 22 * e.rel / maxRel)}px" title="${(e.rel * 100).toFixed(1)}%"></span>`)}${foot("Rank", (e) => `<span class="${e.rank <= 5 ? "rank1" : ""}">${e.rank}</span>`)}</tbody></table>`;
  function hoqShowER(ci) {
    const e = H.ers[ci];
    $$("#hoqScroll .hl,#hoqScroll .dim").forEach((x) => x.classList.remove("hl", "dim"));
    $$(`#hoqScroll [data-c="${ci}"]`).forEach((x) => x.classList.add("hl"));
    const linked = H.needs.filter((n) => n.rel[e.id]).sort((a, b) => b.rel[e.id] - a.rel[e.id]);
    const roof = H.roof.filter((r) => r.a === e.id || r.b === e.id);
    $("#hoqPanel").innerHTML = `<span class="eyebrow">${e.id} · rank ${e.rank} of ${H.ers.length}</span><h3>${esc(e.name)}</h3>
      <dl class="kv"><dt>Target</dt><dd>${esc(e.target)} ${esc(e.unit)}</dd><dt>Direction</dt><dd>${e.dir === "↑" ? "↑ higher is better" : "↓ lower is better"}</dd><dt>Weight</dt><dd>${(e.rel * 100).toFixed(1)}% (score ${e.abs})</dd></dl>
      <p class="small muted"><strong>Serves ${linked.length} needs:</strong> ${linked.slice(0, 6).map((n) => esc(n.need.replace(/^(The )?[Ff]losser /, "")) + ` (${n.rel[e.id]})`).join("; ")}${linked.length > 6 ? "…" : ""}</p>
      ${roof.length ? `<p class="small" style="margin-top:12px"><strong>Roof trade-offs</strong></p><ul class="roof">${roof.slice(0, 5).map((r) => `<li><b class="${r.sign === "+" ? "p" : "m"}">${r.sign === "+" ? "+" : "−"}</b><span>${r.a === e.id ? r.b : r.a}: ${esc(r.why)}</span></li>`).join("")}</ul>` : ""}`;
  }
  function hoqShowNeed(ri) {
    const n = H.needs[ri];
    $$("#hoqScroll .hl,#hoqScroll .dim").forEach((x) => x.classList.remove("hl", "dim"));
    $$(`#hoqScroll tr[data-r="${ri}"] td.c, #hoqScroll th[data-r="${ri}"]`).forEach((x) => x.classList.add("hl"));
    const ers = Object.entries(n.rel).sort((a, b) => b[1] - a[1]).map(([id, v]) => { const e = H.ers.find((x) => x.id === id); return `${id} ${esc(e.name)} (${v})`; });
    const names = ["Aquarius WP-660", "Cordless WP-580", "Budget cordless", "ArchRinse target"];
    $("#hoqPanel").innerHTML = `<span class="eyebrow">Need ${n.n} · ${esc(n.group)}</span><h3>${esc(n.need)}</h3>
      <dl class="kv"><dt>Importance</dt><dd>${n.imp} / 5</dd>${n.now.map((v, i) => `<dt>${names[i]}</dt><dd>${v} / 5</dd>`).join("")}</dl>
      <p class="small muted"><strong>Measured by:</strong> ${ers.join("; ")}</p><p class="small muted" style="margin-top:8px">Competitor ratings are my estimates from published specs and the survey.</p>`;
  }
  $("#hoqScroll").addEventListener("click", (e) => {
    const er = e.target.closest("th.er"), nd = e.target.closest("th.need[data-r]"), c = e.target.closest("td[data-c]");
    if (er) hoqShowER(+er.dataset.c); else if (nd) hoqShowNeed(+nd.dataset.r); else if (c) hoqShowER(+c.dataset.c);
  });
  hoqShowER(H.ers.findIndex((e) => e.rank === 1));

  function drawRanking() {
    if (!window.Chart) return;
    const top = [...H.ers].sort((a, b) => a.rank - b.rank).slice(0, 10);
    const c = Chart.getChart($("#erChart")); if (c) c.destroy();
    new Chart($("#erChart"), { type: "bar",
      data: { labels: top.map((e) => narrow() ? wrap(`${e.id} ${e.name.replace(/ \(.*\)/, "")}`, 18) : `${e.id} ${e.name.length > 38 ? e.name.slice(0, 36) + "…" : e.name}`), datasets: [{ data: top.map((e) => +(e.rel * 100).toFixed(1)), backgroundColor: top.map((e, i) => (i < 5 ? css("--coral") : css("--teal"))), borderRadius: 6 }] },
      options: { indexAxis: "y", maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { callbacks: { label: (x) => `${x.raw}% · target ${top[x.dataIndex].target} ${top[x.dataIndex].unit}` } } },
        scales: { x: { grid: { color: css("--line") }, ticks: { color: css("--muted"), callback: (v) => v + "%" } }, y: { grid: { display: false }, ticks: { color: css("--ink"), autoSkip: false, font: { size: narrow() ? 10.5 : 12 } } } } } });
  }

  /* functional model tabs */
  function absUrl(p) { try { return new URL(p, location.href).href; } catch (e) { return p; } }
  function fm(which) {
    const before = which === "before";
    $$("[data-fm]").forEach((b) => b.setAttribute("aria-selected", b.dataset.fm === which));
    const img = $("#fmImg"); img.src = before ? F.before : F.after;
    img.alt = before ? "Functional model of the Waterpik WF-20" : "Functional model of ArchRinse after the redesign";
    img.dataset.cap = before ? "Functional model: Waterpik WF-20 (before)" : "Functional model: ArchRinse (after). Orange blocks changed.";
    const file = before ? F.drawioBefore : F.drawioAfter;
    $("#fmDl").href = file; $("#fmEdit").href = "https://app.diagrams.net/#U" + encodeURIComponent(absUrl(file));
  }
  $$("[data-fm]").forEach((b) => b.addEventListener("click", () => fm(b.dataset.fm)));
  fm("before");

  /* Pugh */
  const n = P.concepts.length;
  const mark = (a, b) => (a > b ? "+" : a < b ? "-" : "0");
  const nets = P.concepts.map((_, d) => P.concepts.map((_, c) => P.criteria.reduce((s, cr) => s + (cr.r[c] > cr.r[d] ? 1 : cr.r[c] < cr.r[d] ? -1 : 0), 0)));
  function pugh(d) {
    $$("#datumChips .chip").forEach((c, i) => c.setAttribute("aria-selected", i === d));
    const order = [d, ...P.concepts.map((_, i) => i).filter((i) => i !== d)];
    const cell = (m) => `<span class="mark ${m === "+" ? "p" : m === "-" ? "m" : "z"}">${m === "-" ? "−" : m}</span>`;
    let body = P.criteria.map((cr, k) => `<tr class="crit" data-k="${k}"><td>${k + 1}. ${esc(cr.name)}<small>${esc(cr.link)}</small></td>${order.map((c) => `<td class="${c === d ? "datum" : ""}">${c === d ? cell("0") : cell(mark(cr.r[c], cr.r[d]))}</td>`).join("")}</tr><tr class="why" data-k="${k}" hidden><td colspan="${n + 1}">${esc(cr.why)} <span class="small">Ratings 1–5: ${P.concepts.map((c, i) => `${esc(c.name)} ${cr.r[i]}`).join(" · ")}</span></td></tr>`).join("");
    const cnt = (c, s) => P.criteria.filter((cr) => mark(cr.r[c], cr.r[d]) === s).length;
    const foot = `<tfoot><tr><th>Σ+ (Pⱼ)</th>${order.map((c) => `<td class="${c === d ? "datum" : ""}">${c === d ? "0+" : cnt(c, "+")}</td>`).join("")}</tr>
      <tr><th>Σ− (Nⱼ)</th>${order.map((c) => `<td class="${c === d ? "datum" : ""}">${c === d ? "0−" : cnt(c, "-")}</td>`).join("")}</tr>
      <tr><th>Σ = Pⱼ − Nⱼ</th>${order.map((c) => { const v = nets[d][c]; return `<td class="${c === d ? "datum" : v > 0 ? "pos" : v < 0 ? "neg" : ""}">${c === d ? 0 : (v > 0 ? "+" : "") + v}</td>`; }).join("")}</tr></tfoot>`;
    $("#pughTable").innerHTML = `<thead><tr><th>Criterion</th>${order.map((c, i) => `<th class="${c === d ? "datum" : ""}">${c === d ? "Datum<br>" : String.fromCharCode(65 + i) + "<br>"}${esc(P.concepts[c].name)}</th>`).join("")}</tr></thead><tbody>${body}</tbody>${foot}`;
  }
  $("#datumChips").innerHTML = P.concepts.map((c, i) => `<button class="chip" role="tab" data-d="${i}" aria-selected="false">${esc(c.name)}</button>`).join("");
  $("#datumChips").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) pugh(+b.dataset.d); });
  $("#pughTable").addEventListener("click", (e) => { const r = e.target.closest("tr.crit"); if (r) { const w = $(`#pughTable tr.why[data-k="${r.dataset.k}"]`); w.hidden = !w.hidden; } });
  pugh(0);
  const totals = P.concepts.map((_, c) => nets.reduce((s, row) => s + row[c], 0));
  const rank = totals.map((t) => totals.filter((x) => x > t).length + 1);
  const heatBg = (v) => (v > 0 ? `color-mix(in srgb,var(--plus) ${Math.min(14 + v * 9, 80)}%,var(--surface))` : v < 0 ? `color-mix(in srgb,var(--minus) ${Math.min(14 + -v * 9, 80)}%,var(--surface))` : "var(--surface-2)");
  $("#heat").innerHTML = `<thead><tr><th>Concept</th>${P.concepts.map((c) => `<th title="Datum: ${esc(c.name)}">vs ${esc(c.name.split(" ")[0])}</th>`).join("")}<th>Total</th><th>Rank</th></tr></thead><tbody>${P.concepts.map((c, i) => `<tr><td>${esc(c.name)}</td>${nets.map((row) => `<td style="background:${heatBg(row[i])}">${row[i] > 0 ? "+" : ""}${row[i]}</td>`).join("")}<td style="background:${heatBg(totals[i])}">${totals[i] > 0 ? "+" : ""}${totals[i]}</td><td>${rank[i]}</td></tr>`).join("")}</tbody>`;

  /* Norman hotspots */
  function hs(i) { $$("[data-hs]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.hs === i)); }
  $$("[data-hs]").forEach((b) => b.addEventListener("click", () => hs(+b.dataset.hs)));
  hs(0);

  /* lightbox */
  const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let group = [], gi = 0;
  function openLb(list, i) { group = list; gi = i; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lightbox__close").focus(); }
  function showLb() { const it = group[gi]; lbImg.src = it.src; lbImg.alt = it.cap || ""; lbCap.textContent = it.cap || ""; $$(".lightbox__nav").forEach((b) => (b.hidden = group.length < 2)); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ""; lbImg.src = ""; }
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom],[data-zoom-src]"); if (!z) return;
    if (z.dataset.group) { const all = $$(`[data-group="${z.dataset.group}"]`); openLb(all.map((x) => ({ src: x.dataset.zoomSrc, cap: x.dataset.cap })), all.indexOf(z)); }
    else openLb([{ src: z.dataset.zoomSrc || z.currentSrc || z.src, cap: z.dataset.cap || z.alt }], 0);
  });
  $(".lightbox__close").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  $(".lightbox__prev").addEventListener("click", () => { gi = (gi - 1 + group.length) % group.length; showLb(); });
  $(".lightbox__next").addEventListener("click", () => { gi = (gi + 1) % group.length; showLb(); });
  document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") closeLb(); if (e.key === "ArrowRight") $(".lightbox__next").click(); if (e.key === "ArrowLeft") $(".lightbox__prev").click(); });

  /* nav: menu, scrollspy, progress */
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => { const o = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", o); });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", false); } });
  const navMap = { mission: "mission", existing: "mission", needs: "needs", persona: "needs", hoq: "hoq", functional: "functional", ideas: "ideas", pugh: "pugh", proto1: "proto1", norman: "proto1", final: "proto1", beta: "beta", future: "beta" };
  const spy = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { const t = navMap[en.target.id]; $$("#nav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + t)); } }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main > section[id]").forEach((s) => spy.observe(s));
  const bar = $("#progressBar");
  addEventListener("scroll", () => { const h = document.documentElement; bar.style.width = (100 * h.scrollTop / (h.scrollHeight - h.clientHeight || 1)) + "%"; }, { passive: true });

  /* reveal on scroll */
  if ("IntersectionObserver" in window) {
    const ro = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    $$(".reveal").forEach((el) => ro.observe(el));
  } else $$(".reveal").forEach((el) => el.classList.add("in"));

  /* theme */
  const root = document.documentElement;
  try { const saved = localStorage.getItem("theme"); if (saved) root.dataset.theme = saved; } catch (e) {}
  $("#themeBtn").addEventListener("click", () => {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    redraw();
  });
  let current = "imp";
  $("#svTabs").addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (b) current = b.dataset.id; });
  function redraw() { drawSurvey(current); drawRanking(); }
  new MutationObserver(redraw).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
  matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", redraw);
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(redraw, 250); });
  redraw();
})();
