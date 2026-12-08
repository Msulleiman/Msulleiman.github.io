/* Builds the page from content.js and the files in data/. Edit content.js, not this file. */
{
  const S = window.SITE, SV = window.SURVEY, H = window.HOQ, P = window.PUGH;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const narrow = () => innerWidth < 640;
  const WIDE = ["hoq", "fm", "pugh", "figs"];

  /* ---------- header + footer ---------- */
  const pe = S.person;
  $("#logoName").textContent = pe.name;
  $("#logoTag").textContent = pe.tagline;
  const outLinks = [pe.resume && `<a href="${esc(pe.resume)}" target="_blank" rel="noopener">Resume</a>`, pe.linkedin && `<a href="${esc(pe.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`, pe.email && `<a href="mailto:${esc(pe.email)}">Reach out</a>`].filter(Boolean);
  $("#links").innerHTML = [`<a href="#research">The Process</a>`, `<a href="#prototype">Prototypes</a>`, ...outLinks].join("");
  $("#foot").innerHTML = `<span>${esc(pe.name)} · ${esc(pe.tagline)}</span><nav>${[...outLinks, pe.email ? `<span>${esc(pe.email)}</span>` : "", `<a href="#top">Back to top</a>`].join("")}</nav>`;

  /* ---------- small builders ---------- */
  const pic = (src, alt, group) => `<div class="frame"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" data-zoom ${group ? `data-group="${esc(group)}"` : ""} data-cap="${esc(alt)}"></div>`;
  const paras = (arr) => (arr || []).map((t) => `<p>${esc(t)}</p>`).join("");
  const table = (head, rows) => `<div class="tbl"><table class="plain">${head ? `<thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>` : ""}<tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

  function words(b) {
    let h = `<h4>${esc(b.h)}</h4>` + paras(b.body);
    if (b.voc) h += `<div class="voc"><p class="voc-t">${esc(b.voc.title)}</p><div class="voc-g"><div><p class="voc-h like">Likes</p><ul>${b.voc.likes.map((q) => `<li>“${esc(q)}”</li>`).join("")}</ul></div><div><p class="voc-h dis">Dislikes</p><ul>${b.voc.dislikes.map((q) => `<li>“${esc(q)}”</li>`).join("")}</ul></div></div></div>`;
    if (b.key) h += `<p class="key">${esc(b.key)}</p>`;
    if (b.link) h += `<a class="src" href="${esc(b.link.url)}" target="_blank" rel="noopener">${esc(b.link.text)}</a>`;
    h += paras(b.body2);
    if (b.quotes) h += `<ul class="quotes">${b.quotes.map((q) => `<li>${esc(q)}</li>`).join("")}</ul>`;
    if (b.list) h += `<ul>${b.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
    if (b.steps) h += `<ol>${b.steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>`;
    if (b.table) h += table(b.tableHead, b.table);
    if (b.sections) h += b.sections.map((s) => `<p class="sub">${esc(s.h)}</p><ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`).join("");
    if (b.scenario) h += `<p class="sub">Scenario</p><p>${esc(b.scenario)}</p>`;
    if (b.file) h += `<p><a href="${esc(b.file.url)}" download>${esc(b.file.text)}</a></p>`;
    return h;
  }
  function media(b) {
    if (b.widget) return `<div data-widget="${b.widget}"></div>`;
    const vid0 = b.video ? `<div class="frame vid"><video src="${esc(b.video.src)}" poster="${esc(b.video.poster || "")}" controls muted loop playsinline preload="metadata"></video></div><p class="cap">${esc(b.video.cap)}</p>` : "";
    if (b.figs) return b.figs.map((f) => pic(f.img, f.cap.replace(/\. Click to enlarge\.$/, "")) + `<p class="cap">${esc(f.cap)}</p>`).join("") + vid0;
    const list = b.imgs || (b.img ? [b.img] : []);
    const caps = (b.cap || "").replace(/\.$/, "");
    const inner = list.length > 1
      ? `<div class="grid-pics n${list.length}">${list.map((s, i) => pic(s, caps, b.h)).join("")}</div>`
      : pic(list[0], caps);
    const credits = b.credits ? `<p class="credit">Image sources: ${b.credits.map((c) => c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.text)}</a>` : esc(c.text)).join("; ")}.</p>` : "";
    const vid = b.video ? `<div class="frame vid"><video src="${esc(b.video.src)}" poster="${esc(b.video.poster || "")}" controls muted loop playsinline preload="metadata"></video></div><p class="cap">${esc(b.video.cap)}</p>` : "";
    return inner + (b.cap ? `<p class="cap">${esc(b.cap)}</p>` : "") + vid + credits;
  }
  function block(b) {
    if (b.sections) {
      const top = Object.assign({}, b, { sections: null, scenario: null });
      const grid = `<div class="wide persona-more"><div class="pgrid">${b.sections.map((s) => `<div class="pcard"><p class="sub">${esc(s.h)}</p><ul>${s.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}</div>${b.scenario ? `<div class="pcard scen"><p class="sub">Scenario</p><p>${esc(b.scenario)}</p></div>` : ""}</div>`;
      return block(top) + grid;
    }
    if (b.text) return `<div class="block text"><div class="words">${words(b)}</div></div>`;
    if (b.side) return `<div class="block text"><div class="words">${words(b)}</div></div><div class="wide pair"><div>${media(b)}${b.cap ? `<p class="cap">${esc(b.cap)}</p>` : ""}</div><div>${pic(b.side.img, b.side.cap)}<p class="cap">${esc(b.side.cap)}</p></div></div>${b.row2 ? `<div class="wide pair even">${b.row2.map((f) => `<div>${f.video ? `<div class="frame vid"><video src="${esc(f.video.src)}" poster="${esc(f.video.poster || "")}" controls muted loop playsinline preload="metadata"></video></div>` : pic(f.img, f.cap.replace(/\. Click to enlarge\.$/, ""))}<p class="cap">${esc(f.cap)}</p></div>`).join("")}</div>` : ""}`;
    if (WIDE.includes(b.widget)) return `<div class="block text"><div class="words">${words(b)}</div></div><div class="wide" style="margin-top:8px">${media(b)}</div>`;
    return `<div class="block"><div class="media">${media(b)}</div><div class="words">${words(b)}</div></div>`;
  }

  /* ---------- page ---------- */
  const pr = S.project;
  let html = `<h1 class="title">${esc(pr.title)}</h1>
    <figure class="cover"><img src="${esc(pr.cover)}" alt="${esc(pr.coverAlt)}" data-zoom data-cap="${esc(pr.coverCap)}"><figcaption class="cap">${esc(pr.coverCap)}</figcaption></figure>
    <hr class="pause"><div class="meta">${pr.meta.map((m) => `<div><b>${esc(m[0])}:</b> ${esc(m[1])}</div>`).join("")}</div><hr class="pause">
    <section class="hl"><div><h2>Highlights</h2><dl>${pr.highlights.map((h) => `<dt>${esc(h[0])}:</dt><dd>${esc(h[1])}</dd>`).join("")}</dl></div>
    <div class="pics">${pr.highlightImgs.map((im) => pic(im.src, im.alt)).join("")}</div></section>
    <hr class="pause"><p class="jump">${S.phases.map((p) => `<a href="#${p.id}">${esc(p.title)}</a>`).join(" · ")}</p>`;
  S.phases.forEach((ph) => {
    html += `<hr class="pause"><section class="phase" id="${ph.id}"><h2>${esc(ph.title)}</h2>${ph.intro ? `<p class="lede">${esc(ph.intro)}</p>` : ""}`;
    ph.blocks.forEach((b, i) => { html += block(b) + (i < ph.blocks.length - 1 ? `<hr class="pause">` : ""); });
    html += `</section>`;
  });
  $("#page").innerHTML = html;

  /* ---------- sticky section bar ---------- */
  const COLS = ["aqua", "teal", "indigo", "coral", "amber", "rose"];
  const bar = document.createElement("nav");
  bar.className = "secnav"; bar.setAttribute("aria-label", "Sections"); bar.setAttribute("aria-hidden", "true");
  bar.innerHTML = `<div class="secnav__in">${S.phases.map((p, i) => `<a href="#${p.id}" data-id="${p.id}" style="--c:var(--${COLS[i % 6]})" tabindex="-1">${esc(p.title)}</a>`).join("")}<a href="#top" class="secnav__top" tabindex="-1" aria-label="Back to top">↑ Top</a></div>`;
  document.body.appendChild(bar);
  const jump = $(".jump"), barIn = bar.firstElementChild;
  const secs = S.phases.map((p) => document.getElementById(p.id));
  let cur = null, ticking = false;
  const update = () => {
    ticking = false;
    const show = jump.getBoundingClientRect().bottom < 0;
    bar.classList.toggle("on", show);
    bar.setAttribute("aria-hidden", show ? "false" : "true");
    bar.querySelectorAll("a").forEach((a) => (a.tabIndex = show ? 0 : -1));
    const line = innerHeight * 0.35;
    let act = null;
    secs.forEach((s) => { if (s && s.getBoundingClientRect().top <= line) act = s.id; });
    if (act !== cur) {
      cur = act;
      bar.querySelectorAll("a[data-id]").forEach((a) => {
        const on = a.dataset.id === act;
        a.classList.toggle("act", on);
        if (on) { a.setAttribute("aria-current", "true"); barIn.scrollTo({ left: a.offsetLeft - (barIn.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); }
        else a.removeAttribute("aria-current");
      });
    }
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  addEventListener("resize", update);
  update();

  /* ---------- widget: survey chart ---------- */
  const W = (name) => $(`[data-widget="${name}"]`);
  let svChart, svCur = "imp";
  const tabs = [
    { id: "imp", label: "What matters", rows: SV.importance.map((d) => [d.label, d.mean, `95% CI ±${d.ci}, n = ${d.n}`]), min: 1, max: 5, fmt: (v) => v.toFixed(2), axis: "Mean importance, 1 (not at all) to 5 (extremely)" },
    { id: "prob", label: "Owners' problems", rows: SV.problems.map((d) => [d.label, d.mean, `${d.atleast} of ${d.n} say at least “sometimes”`]), min: 1, max: 5, fmt: (v) => v.toFixed(2), axis: `Mean frequency among the ${SV.owners} owners, 1 (never) to 5 (always)` },
    { id: "burden", label: "Routine", rows: SV.burden.map((d) => [d.label, d.pct, `${d.agree} of ${SV.n} agree`]), min: 0, max: 100, fmt: (v) => v + "%", axis: "% who agree or strongly agree" },
    { id: "tools", label: "Tools used", rows: SV.tools.map((d) => [d.label, d.pct, `${d.count} of ${SV.n}`]), min: 0, max: 100, fmt: (v) => v + "%", axis: "% of respondents (select all that apply)" },
    { id: "why", label: "Why no flosser", rows: SV.reasons.map((d) => [d.label, d.count, `${d.count} of ${SV.nonowners} non-owners`]), min: 0, max: Math.max(...SV.reasons.map((d) => d.count)) + 1, fmt: (v) => v, axis: `Number of the ${SV.nonowners} non-owners (select all that apply)` },
    { id: "src", label: "Where they learn", rows: SV.sources.map((d) => [d.label, d.pct, `${d.count} of ${SV.n}`]), min: 0, max: 100, fmt: (v) => v + "%", axis: "% of respondents (select all that apply)" }
  ];
  function wrap(label, n) { if (!narrow()) return label; const out = [""]; label.split(" ").forEach((x) => { if ((out[out.length - 1] + " " + x).trim().length > n) out.push(x); else out[out.length - 1] = (out[out.length - 1] + " " + x).trim(); }); return out; }
  function drawSurvey(id) {
    svCur = id;
    const t = tabs.find((x) => x.id === id);
    $$("[data-widget=survey] .tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.id === id));
    $("[data-widget=survey] .note").textContent = `${t.axis}. Survey n = ${SV.n}, cleaned Dec. 5, 2026.`;
    if (!window.Chart) { $("[data-widget=survey] .box").textContent = t.rows.map((r) => `${r[0]}: ${t.fmt(r[1])}`).join(" · "); return; }
    if (svChart) svChart.destroy();
    const ink = css("--ink"), soft = css("--soft"), acc = css("--accent");
    svChart = new Chart($("#svCanvas"), {
      type: "bar",
      data: { labels: t.rows.map((r) => wrap(r[0], 16)), datasets: [{ data: t.rows.map((r) => r[1]), backgroundColor: t.rows.map((_, i) => (i === 0 ? css("--coral") : css("--aqua"))), barPercentage: 0.7 }] },
      options: { indexAxis: "y", responsive: true, maintainAspectRatio: false, animation: { duration: 400 },
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: (c) => `${t.fmt(c.raw)} · ${t.rows[c.dataIndex][2]}` } } },
        scales: { x: { min: t.min, max: t.max, grid: { color: "#EEE7DD" }, ticks: { color: soft } },
                  y: { grid: { display: false }, ticks: { color: ink, autoSkip: false, font: { size: narrow() ? 11 : 13 } } } } },
      plugins: [{ id: "vals", afterDatasetsDraw(ch) { const x = ch.ctx; x.save(); x.font = "600 12px " + css("--font"); x.fillStyle = ink; x.textBaseline = "middle";
        ch.getDatasetMeta(0).data.forEach((bar, i) => x.fillText(t.fmt(t.rows[i][1]), bar.x + 6, bar.y)); x.restore(); } }]
    });
  }
  if (W("survey")) {
    W("survey").innerHTML = `<div class="tabs" role="tablist">${tabs.map((t) => `<button type="button" role="tab" data-id="${t.id}">${esc(t.label)}</button>`).join("")}</div><div class="chart"><div class="box"><canvas id="svCanvas" role="img" aria-label="Survey results chart"></canvas></div><p class="note"></p></div>`;
    W("survey").addEventListener("click", (e) => { const b = e.target.closest("button[data-id]"); if (b) drawSurvey(b.dataset.id); });
    drawSurvey("imp");
  }

  /* ---------- widget: House of Quality ---------- */
  if (W("hoq")) {
    const short = (t) => t.replace(/^(The )?[Ff]losser /, ""), pct = (x) => (x * 100).toFixed(1) + "%";
    let rows = "", g = "";
    H.needs.forEach((n, r) => {
      if (n.group !== g) { rows += `<tr class="grp"><td colspan="${H.ers.length + 2}">${esc(n.group)}</td></tr>`; g = n.group; }
      rows += `<tr><th class="need" data-r="${r}" scope="row">${esc(short(n.need))}</th><td class="wt">${n.imp}</td>${H.ers.map((e, c) => { const v = n.rel[e.id]; return `<td class="c" data-c="${c}" data-r="${r}" ${v ? `data-v="${v}" title="${esc(short(n.need))} / ${esc(e.name)}: ${v}"` : ""}>${v || ""}</td>`; }).join("")}</tr>`;
    });
    const ft = (label, f, cls = "ft") => `<tr class="${cls}"><th colspan="2">${label}</th>${H.ers.map((e, c) => `<td data-c="${c}">${f(e)}</td>`).join("")}</tr>`;
    W("hoq").innerHTML = `<div class="detail" id="hoqDetail" aria-live="polite"></div><div class="hoq-box"><div class="hoq-scroll"><table class="hoq"><thead><tr><th class="need">Customer Needs</th><th class="wt" title="Relative Importance (1–5)"><span>Relative Importance (1–5)</span></th>${H.ers.map((e, c) => `<th class="er" data-c="${c}" title="${esc(e.id + ". " + e.name)}"><span>${esc(e.name)}</span><b>${e.id}</b></th>`).join("")}</tr></thead><tbody>
      ${ft("Direction of Improvement", (e) => esc(e.dir), "ft dir")}${rows}
      ${ft("Units", (e) => esc(e.unit))}${ft("Target Value", (e) => esc(e.target))}${ft("Absolute Importance", (e) => e.abs)}
      ${ft("Relative Importance", (e) => pct(e.rel))}${ft("Ranked Importance", (e) => `<span class="${e.rank <= 5 ? "top" : ""}">${e.rank}</span>`)}</tbody></table></div>
      <p class="hoq-key">9 = strong, 3 = moderate, 1 = weak, blank = none. Relative Importance (1–5) = how important each need is. Absolute Importance = Σ (need importance × relationship); Relative Importance = share of the total; Rank 1 = most important. Scroll sideways to see all ${H.ers.length} requirements.</p></div>`;
    const clear = () => $$(".hoq .on").forEach((x) => x.classList.remove("on"));
    const showER = (c) => {
      const e = H.ers[c]; clear(); $$(`.hoq [data-c="${c}"]`).forEach((x) => x.classList.add("on"));
      const linked = H.needs.filter((n) => n.rel[e.id]).sort((a, b) => b.rel[e.id] - a.rel[e.id]);
      const roof = H.roof.filter((r) => r.a === e.id || r.b === e.id);
      $("#hoqDetail").innerHTML = `<strong>${e.id}. ${esc(e.name)}</strong>Target ${esc(e.target)} ${esc(e.unit)}; ${e.dir === "↑" ? "higher is better" : "lower is better"}; absolute importance ${e.abs}, relative importance ${pct(e.rel)}, rank ${e.rank} of ${H.ers.length}.<br>Linked to ${linked.length} needs, most strongly: ${linked.slice(0, 3).map((n) => esc(short(n.need))).join("; ")}.${roof.length ? `<br>Trade-off: ${esc(roof[0].why)}` : ""}`;
    };
    const showNeed = (r) => {
      const n = H.needs[r]; clear(); $$(`.hoq [data-r="${r}"]`).forEach((x) => x.classList.add("on"));
      const ers = Object.entries(n.rel).sort((a, b) => b[1] - a[1]).map(([id, v]) => `${id} ${esc(H.ers.find((x) => x.id === id).name)} (${v})`);
      $("#hoqDetail").innerHTML = `<strong>${esc(n.need)}</strong>Relative importance ${n.imp} of 5; ${esc(n.group)}.<br>Measured by: ${ers.join("; ")}.`;
    };
    W("hoq").addEventListener("click", (e) => {
      const er = e.target.closest("th.er"), nd = e.target.closest("th.need[data-r]"), c = e.target.closest("td.c");
      if (er) showER(+er.dataset.c); else if (nd) showNeed(+nd.dataset.r); else if (c) showER(+c.dataset.c);
    });
    showER(H.ers.findIndex((e) => e.rank === 1));
  }

  /* ---------- widget: functional model ---------- */
  if (W("fm")) {
    const F = S.functional;
    const abs = (p) => { try { return new URL(p, location.href).href; } catch (e) { return p; } };
    W("fm").innerHTML = `<div class="fm"><div class="tabs" role="tablist"><button type="button" data-fm="before">Before: Waterpik WF-20</button><button type="button" data-fm="after">After: ArchRinse</button></div><img alt=""><div class="acts"><a class="dl" download>Download the .drawio file</a><a class="ed" target="_blank" rel="noopener">Open it in diagrams.net</a><span style="color:var(--soft)">Orange lines are energy, thick blue lines are material, dashed green lines are signals.</span></div></div>`;
    const set = (w) => {
      const before = w === "before", img = $(".fm img"), file = before ? F.drawioBefore : F.drawioAfter;
      $$(".fm [data-fm]").forEach((b) => b.setAttribute("aria-selected", b.dataset.fm === w));
      img.src = before ? F.before : F.after; img.alt = img.dataset.cap = before ? "Functional model of the Waterpik WF-20" : "Functional model of ArchRinse; changed blocks in orange";
      img.setAttribute("data-zoom", ""); $(".fm .dl").href = file; $(".fm .ed").href = "https://app.diagrams.net/#U" + encodeURIComponent(abs(file));
    };
    W("fm").addEventListener("click", (e) => { const b = e.target.closest("[data-fm]"); if (b) set(b.dataset.fm); });
    set("before");
  }

  /* ---------- widget: survey report charts ---------- */
  if (W("figs")) {
    W("figs").innerHTML = `<div class="figs">${(S.surveyFigs || []).map((f, i) => `<figure><button type="button" data-zoom data-src="${esc(f.src)}" data-group="survey-figs" data-cap="Figure ${i + 1}: ${esc(f.cap)}" aria-label="Enlarge figure ${i + 1}"><img src="${esc(f.src)}" alt="${esc(f.cap)}" loading="lazy"></button><figcaption><b>Figure ${i + 1}.</b> ${esc(f.cap)}</figcaption></figure>`).join("")}</div>`;
  }

  /* ---------- widget: 6-3-5 sheets ---------- */
  if (W("sheets")) {
    W("sheets").innerHTML = `<div class="sheets">${Array.from({ length: 18 }, (_, k) => { const s = `assets/img/635-${String(k + 1).padStart(2, "0")}.jpg`; return `<button type="button" data-zoom data-src="${s}" data-group="635" data-cap="6-3-5 sheet ${k + 1} of 18" aria-label="Open 6-3-5 sheet ${k + 1}"><img src="${s}" alt="" loading="lazy"></button>`; }).join("")}</div><p class="cap">All 18 sheets. Click one to read it.</p>`;
  }

  /* ---------- widget: Pugh ---------- */
  if (W("pugh")) {
    const mark = (a, b) => (a > b ? "+" : a < b ? "-" : "0");
    const nets = P.concepts.map((_, d) => P.concepts.map((_, c) => P.criteria.reduce((s, cr) => s + Math.sign(cr.r[c] - cr.r[d]), 0)));
    const totals = P.concepts.map((_, c) => nets.reduce((s, r) => s + r[c], 0));
    const best = totals.indexOf(Math.max(...totals));
    W("pugh").innerHTML = `<div class="tabs" role="tablist"><span style="color:var(--soft)">Datum:</span>${P.concepts.map((c, i) => `<button type="button" data-d="${i}">${esc(c.name)}</button>`).join("")}</div><div class="pugh-box tbl"><table class="pugh"></table></div>
      <div class="sum tbl"><table><thead><tr><th>Net score (Σ) in each chart</th>${P.concepts.map((c) => `<th>vs ${esc(c.name)}</th>`).join("")}<th>Total</th></tr></thead><tbody>${P.concepts.map((c, i) => `<tr class="${i === best ? "win" : ""}"><td>${esc(c.name)}</td>${nets.map((r) => `<td>${r[i] > 0 ? "+" : ""}${r[i]}</td>`).join("")}<td>${totals[i] > 0 ? "+" : ""}${totals[i]}</td></tr>`).join("")}</tbody></table></div>`;
    const draw = (d) => {
      $$("[data-widget=pugh] [data-d]").forEach((b) => b.setAttribute("aria-selected", +b.dataset.d === d));
      const order = [d, ...P.concepts.map((_, i) => i).filter((i) => i !== d)];
      const cell = (m) => `<span class="${m === "+" ? "p" : m === "-" ? "m" : "z"}">${m === "-" ? "−" : m}</span>`;
      const cnt = (c, s) => P.criteria.filter((cr) => mark(cr.r[c], cr.r[d]) === s).length;
      $(".pugh").innerHTML = `<thead><tr><th>Criteria</th>${order.map((c, i) => `<th class="${c === d ? "datum" : ""}">${c === d ? "Datum: " : String.fromCharCode(65 + i) + ". "}${esc(P.concepts[c].name)}</th>`).join("")}</tr></thead>
        <tbody>${P.criteria.map((cr, k) => `<tr class="crit" data-k="${k}"><td>${k + 1}. ${esc(cr.name)}</td>${order.map((c) => `<td class="${c === d ? "datum" : ""}">${c === d ? cell("0") : cell(mark(cr.r[c], cr.r[d]))}</td>`).join("")}</tr><tr class="why" data-k="${k}" hidden><td colspan="${order.length + 1}">${esc(cr.why)} (Ratings 1–5: ${P.concepts.map((c, i) => `${esc(c.name)} ${cr.r[i]}`).join(", ")}. Linked target: ${esc(cr.link)}.)</td></tr>`).join("")}</tbody>
        <tfoot><tr><th>Σ+ (Pⱼ)</th>${order.map((c) => `<td class="${c === d ? "datum" : ""}">${c === d ? "0+" : cnt(c, "+")}</td>`).join("")}</tr><tr><th>Σ− (Nⱼ)</th>${order.map((c) => `<td class="${c === d ? "datum" : ""}">${c === d ? "0−" : cnt(c, "-")}</td>`).join("")}</tr><tr><th>Σ</th>${order.map((c) => { const v = nets[d][c]; return `<td class="${c === d ? "datum" : ""}">${c === d ? 0 : (v > 0 ? "+" : "") + v}</td>`; }).join("")}</tr></tfoot>`;
    };
    W("pugh").addEventListener("click", (e) => {
      const b = e.target.closest("[data-d]"); if (b) return draw(+b.dataset.d);
      const r = e.target.closest("tr.crit"); if (r) { const w = $(`.pugh tr.why[data-k="${r.dataset.k}"]`); w.hidden = !w.hidden; }
    });
    draw(0);
  }

  /* ---------- widget: Norman ---------- */
  function normanWidget(id, N) {
    const box = W(id); if (!box) return;
    box.innerHTML = `<div class="norman"><img src="${esc(N.image)}" alt="${esc(N.alt || "Render with numbered markers")}">${N.spots.map((s, i) => `<button type="button" style="left:${s.x}%;top:${s.y}%" data-s="${i}" aria-label="${esc(s.name)}" aria-pressed="false">${i + 1}</button>`).join("")}</div>`;
    const words = (box.closest(".pair") ? box.closest(".pair").previousElementSibling : box.closest(".block")).querySelector(".words p");
    words.insertAdjacentHTML("afterend", `<ul class="spots" data-n="${id}">${N.spots.map((s, i) => `<li data-s="${i}"><b>${i + 1}</b><span><strong>${esc(s.name)}.</strong> ${esc(s.text)}</span></li>`).join("")}</ul>`);
    const list = document.querySelector(`ul.spots[data-n="${id}"]`);
    const pick = (i) => { [...box.querySelectorAll("[data-s]"), ...list.querySelectorAll("[data-s]")].forEach((el) => { const on = +el.dataset.s === i; el.tagName === "BUTTON" ? el.setAttribute("aria-pressed", on) : el.classList.toggle("on", on); }); };
    [box, list].forEach((el) => el.addEventListener("click", (e) => { const t = e.target.closest("[data-s]"); if (t) pick(+t.dataset.s); }));
    pick(0);
  }
  normanWidget("norman", S.norman);
  normanWidget("norman2", S.norman2);


  /* ---------- lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  let group = [], gi = 0;
  const show = () => { lbImg.src = group[gi].src; lbImg.alt = group[gi].cap || ""; lbCap.textContent = group[gi].cap || ""; $$(".lb-nav").forEach((b) => (b.hidden = group.length < 2)); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; lbImg.removeAttribute("src"); };
  document.addEventListener("click", (e) => {
    const z = e.target.closest("[data-zoom]"); if (!z) return;
    const src = (el) => el.dataset.src || el.currentSrc || el.src;
    if (z.dataset.group) { const all = $$(`[data-zoom][data-group="${CSS.escape(z.dataset.group)}"]`); group = all.map((el) => ({ src: src(el), cap: el.dataset.cap })); gi = all.indexOf(z); }
    else { group = [{ src: src(z), cap: z.dataset.cap || z.alt }]; gi = 0; }
    show(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus();
  });
  $(".lb-close").addEventListener("click", close);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  $(".lb-prev").addEventListener("click", () => { gi = (gi - 1 + group.length) % group.length; show(); });
  $(".lb-next").addEventListener("click", () => { gi = (gi + 1) % group.length; show(); });
  document.addEventListener("keydown", (e) => { if (lb.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") $(".lb-prev").click(); if (e.key === "ArrowRight") $(".lb-next").click(); });

  /* ---------- mobile menu ---------- */
  const menu = $("#menuBtn"), links = $("#links");
  menu.addEventListener("click", () => { const o = links.classList.toggle("open"); menu.setAttribute("aria-expanded", o); });
  links.addEventListener("click", (e) => { if (e.target.closest("a")) { links.classList.remove("open"); menu.setAttribute("aria-expanded", false); } });
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => W("survey") && drawSurvey(svCur), 250); });
}
