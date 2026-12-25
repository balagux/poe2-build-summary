/* global MAGICKY, POB_CODE */
(function () {
  "use strict";
  const M = window.MAGICKY;
  if (!M) return;

  const RATES = M.meta.rates;
  const LEAGUE = M.meta.league;
  const BUDGET = M.meta.budget;
  const $ = sel => document.querySelector(sel);
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const state = { currency: "divine" };
  const GROUP_GLYPH = { A: "✦", B: "◈", C: "❖", D: "◆", E: "⚔" };

  /* ---------- money ---------- */
  function trimNum(v, d) { let s = v.toFixed(d); if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, ""); return s; }
  function fmtDiv(v) { if (v === 0) return "0"; if (v >= 10) return trimNum(v, 1); if (v >= 1) return trimNum(v, 2); if (v >= 0.01) return trimNum(v, 3); return trimNum(v, 4); }
  function fmtChaos(v) { if (v === 0) return "0"; const n = v * RATES.chaos; if (n < 1) return trimNum(n, 2); if (n < 100) return trimNum(n, 1); return Math.round(n).toLocaleString("en-US"); }
  function fmtEx(v) { if (v === 0) return "0"; const n = v * RATES.exalted; if (n < 100) return trimNum(n, 1); return Math.round(n).toLocaleString("en-US"); }
  function fmt(v) { const c = state.currency; if (c === "divine") return fmtDiv(v) + " div"; if (c === "chaos") return fmtChaos(v) + " chaos"; return fmtEx(v) + " ex"; }
  function fmtAlt(v) { const c = state.currency; if (c === "divine") return "≈ " + fmtChaos(v) + " chaos · " + fmtEx(v) + " ex"; if (c === "chaos") return "≈ " + fmtDiv(v) + " div · " + fmtEx(v) + " ex"; return "≈ " + fmtDiv(v) + " div · " + fmtChaos(v) + " chaos"; }
  function fmtCompact(v) { const c = state.currency; if (c === "divine") return fmtDiv(v) + " div"; if (c === "chaos") return fmtChaos(v) + " c"; return fmtEx(v) + " ex"; }

  /* ---------- totals ---------- */
  function planRows() { const out = []; M.plan.forEach(g => g.rows.forEach(r => out.push(r))); return out; }
  const PLAN_TOTAL = planRows().reduce((s, r) => s + r.price, 0);
  const EXACT_TOTAL = M.exact.reduce((s, r) => s + r.price, 0);
  const GROUP_TOTALS = {}; M.plan.forEach(g => { GROUP_TOTALS[g.group] = g.rows.reduce((s, r) => s + r.price, 0); });

  function tradeUrl(qName) {
    const q = M.queries[qName];
    if (!q) return null;
    return "https://www.pathofexile.com/trade2/search/poe2/" + encodeURIComponent(LEAGUE) + "?q=" + encodeURIComponent(JSON.stringify(q));
  }

  /* ---------- static meta ---------- */
  function renderMeta() {
    $("#snapLabel").textContent = "ข้อมูล ณ " + M.meta.snapshot;
    $("#profileLink").href = M.meta.profileUrl;
    $("#statChips").innerHTML = M.meta.stats.map(s => `<span class="stat-chip"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong></span>`).join("");
    $("#rateFoot").textContent = M.meta.ratesLabel;
  }

  function renderCurrency() {
    const opts = [["divine", "Divine"], ["chaos", "Chaos"], ["exalted", "Exalted"]];
    $("#currencyToggle").innerHTML = opts.map(([k, l]) => `<button type="button" data-cur="${k}" class="${state.currency === k ? "active" : ""}">${l}</button>`).join("");
  }

  /* ---------- stat tiles ---------- */
  function renderTiles() {
    const left = BUDGET - PLAN_TOTAL;
    const saved = EXACT_TOTAL - PLAN_TOTAL;
    const pct = EXACT_TOTAL > 0 ? (saved / EXACT_TOTAL) * 100 : 0;
    const nRows = planRows().length;
    const top3 = ["Kalandra's Touch", "Rare Minion Sapphire Jewels ×5", "The Fallen Formation"]
      .reduce((s, name) => { const r = planRows().find(x => x.name === name); return s + (r ? r.price : 0); }, 0);
    const tiles = [
      { label: "งบที่ใช้ในแผน", value: fmt(PLAN_TOTAL), sub: left >= 0 ? ("เหลือ " + fmt(left) + " จาก " + fmt(BUDGET)) : ("เกินงบ " + fmt(-left) + " จาก " + fmt(BUDGET)), color: left >= 0 ? "#5fd38d" : "#ff6b6b" },
      { label: "ของจริงตามต้นฉบับ", value: "≈ " + fmt(EXACT_TOTAL), sub: "ประเมินช่วง 950–1,150 div (ไม่รวม Legacy of Greymake)", color: "#ff6b6b" },
      { label: "ประหยัดได้", value: "−" + fmt(saved), sub: "ประหยัด " + pct.toFixed(1) + "% จากของจริง", color: "#e7b85a" },
      { label: "รายการในแผน", value: nRows + " รายการ", sub: "5 กลุ่ม · Kalandra + Jewels + Fallen = " + Math.round(top3 / PLAN_TOTAL * 100) + "% ของงบ", color: "#6fa8ff" }
    ];
    $("#statTiles").innerHTML = tiles.map(t => `<div class="stat-tile" style="--tile-color:${t.color}">
      <div class="st-label">${esc(t.label)}</div>
      <div class="st-value">${esc(t.value)}</div>
      <div class="st-sub">${esc(t.sub)}</div>
    </div>`).join("");
  }

  /* ---------- total card ---------- */
  function renderTotal() {
    const left = BUDGET - PLAN_TOTAL;
    const pctFill = Math.min(100, (PLAN_TOTAL / BUDGET) * 100);
    $("#planTotal").textContent = fmt(PLAN_TOTAL) + " / " + fmt(BUDGET);
    $("#planTotalSub").textContent = fmtAlt(PLAN_TOTAL) + " · " + M.meta.ratesLabel;
    $("#budgetMeterFill").style.width = pctFill.toFixed(1) + "%";
    $("#budgetCapLabel").textContent = fmt(BUDGET);
    $("#budgetCapValue").textContent = fmt(BUDGET);
    const leftEl = $("#budgetLeft");
    if (left >= 0) { leftEl.textContent = fmt(left) + " (" + (left / BUDGET * 100).toFixed(1) + "%)"; leftEl.style.color = ""; }
    else { leftEl.textContent = "เกิน " + fmt(-left) + " (" + (-left / BUDGET * 100).toFixed(1) + "%)"; leftEl.style.color = "#ff9a9a"; }
    $("#exactCompare").textContent = "≈ " + fmt(EXACT_TOTAL);
    const badge = $("#planBadge");
    badge.textContent = PLAN_TOTAL <= BUDGET ? "อยู่ในงบ 160 div ✓" : "เกินงบ!";
    badge.className = "tag " + (PLAN_TOTAL <= BUDGET ? "good" : "danger");
  }

  /* ---------- donut ---------- */
  function renderDonut() {
    const svg = $("#donut");
    const NS = "http://www.w3.org/2000/svg";
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const R = 88, C = 2 * Math.PI * R, cx = 120, cy = 120;
    const bg = document.createElementNS(NS, "circle");
    bg.setAttribute("cx", cx); bg.setAttribute("cy", cy); bg.setAttribute("r", R);
    bg.setAttribute("stroke", "rgba(255,255,255,0.06)"); bg.setAttribute("stroke-width", "22"); bg.setAttribute("fill", "none");
    svg.appendChild(bg);
    const total = PLAN_TOTAL;
    let offset = 0;
    const legend = [];
    M.plan.forEach(g => {
      const val = GROUP_TOTALS[g.group];
      const color = M.groups[g.group].color;
      if (val <= 0) return;
      const len = (val / total) * C;
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", R);
      c.setAttribute("stroke", color); c.setAttribute("stroke-width", "22"); c.setAttribute("fill", "none");
      c.setAttribute("stroke-dasharray", len.toFixed(2) + " " + (C - len).toFixed(2));
      c.setAttribute("stroke-dashoffset", (-offset).toFixed(2));
      const title = document.createElementNS(NS, "title");
      title.textContent = M.groups[g.group].label + ": " + fmt(val) + " (" + (val / total * 100).toFixed(1) + "%)";
      c.appendChild(title); svg.appendChild(c); offset += len;
      legend.push({ label: M.groups[g.group].label, val, color });
    });
    $("#donutTotal").textContent = fmtCompact(PLAN_TOTAL);
    $("#donutLegend").innerHTML = legend.map(s => `<div class="legend-item">
      <span class="sw" style="background:${s.color}"></span>
      <span class="nm" title="${esc(s.label)}">${esc(s.label)}</span>
      <span class="vl">${esc(fmtCompact(s.val))} · ${(s.val / total * 100).toFixed(1)}%</span>
    </div>`).join("");
  }

  /* ---------- top plan costs ---------- */
  function renderTopCosts() {
    const rows = planRows().slice().sort((a, b) => b.price - a.price).slice(0, 6);
    const max = rows[0].price || 1;
    const colors = ["#e7b85a", "#ff7a7a", "#b08cff", "#4fd1c5", "#f0a742", "#6fa8ff"];
    const topSum = rows.reduce((s, r) => s + r.price, 0);
    const cap = document.querySelector("#topPlanCosts").previousElementSibling.querySelector(".muted");
    if (cap) cap.textContent = "รวมกัน ~" + Math.round(topSum / PLAN_TOTAL * 100) + "% ของงบ";
    $("#topPlanCosts").innerHTML = rows.map((r, i) => {
      const label = r.qty > 1 && !/×/.test(r.name) ? r.name + " ×" + r.qty : r.name;
      return `<div class="bar-row">
        <span class="bar-name" title="${esc(label)}">${esc(label)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${(r.price / max) * 100}%;background:linear-gradient(90deg, ${colors[i % colors.length]}, ${colors[i % colors.length]}aa)"></span></span>
        <span class="bar-val"><strong>${esc(fmt(r.price))}</strong> · ${(r.price / PLAN_TOTAL * 100).toFixed(1)}%</span>
      </div>`;
    }).join("");
  }

  /* ---------- swap table ---------- */
  function renderSwapTable() {
    const rows = [];
    M.plan.forEach(g => g.rows.forEach(r => { if (r.from && r.fromPrice != null && r.fromPrice !== r.price) rows.push(r); }));
    rows.sort((a, b) => b.fromPrice - a.fromPrice);
    const html = rows.map(r => {
      const diff = r.fromPrice - r.price;
      const big = diff > 40 ? " row-big" : "";
      const pct = r.fromPrice > 0 ? Math.round((1 - r.price / r.fromPrice) * 100) : 0;
      const tag = r.tag === "estimate" ? `<span class="tag estimate">ประเมิน</span>` : `<span class="tag swap">สลับ</span>`;
      return `<tr class="${big.trim()}">
        <td>${esc(r.slot)}</td>
        <td><span class="sw-old">${esc(r.from)}<small>${r.tag === "estimate" ? "ราคาประเมิน (ไม่มี listing ตรง)" : "ของตามบิลด์ (ราคาอ้างอิง)"}</small></span></td>
        <td class="num"><span class="sw-price">${esc(fmt(r.fromPrice))}<small>${esc(fmtAlt(r.fromPrice))}</small></span></td>
        <td><span class="sw-new">${esc(r.name)}<small>${esc(r.base)}</small></span></td>
        <td class="num"><span class="sw-price new">${esc(fmt(r.price))}${pct > 0 ? `<small>−${pct}% · ประหยัด ${esc(fmt(diff))}</small>` : ""}</span></td>
        <td><span class="sw-why">${tag} ${esc(r.tradeWhy || r.why)}</span></td>
      </tr>`;
    }).join("");
    const leftAfter = BUDGET - PLAN_TOTAL;
    const leftNote = leftAfter >= 0 ? ("เหลือ " + fmt(leftAfter)) : ("เกินงบ " + fmt(-leftAfter));
    const totalRow = `<tr class="row-total">
      <td colspan="2"><strong>รวมทั้งบิลด์</strong> <span class="mini-muted">(ของตามต้นฉบับ → แผน 160 div · ราคา ${esc(M.meta.snapshot)})</span></td>
      <td class="num"><span class="sw-price">${esc(fmt(EXACT_TOTAL))}<small>${esc(fmtAlt(EXACT_TOTAL))}</small></span></td>
      <td><strong>แผน 160 div</strong></td>
      <td class="num"><span class="sw-price new">${esc(fmt(PLAN_TOTAL))}<small>−${Math.round((1 - PLAN_TOTAL / EXACT_TOTAL) * 100)}% · ${esc(leftNote)}</small></span></td>
      <td><span class="sw-why">ยังคงกลไกหลักของบิลด์ครบ (Squire +4 daggers, Svalinn block, Kalandra, Fallen Formation, Presence, MF rarity บางส่วน) — ราคา ${esc(M.meta.snapshot)} ขยับขึ้น ต้องตัด Jiquani's Soul Core of Severing 12.65 div หรือหารายการถูกกว่านี้ถ้าจะให้อยู่ใน 160 div</span></td>
    </tr>`;
    $("#swapBody").innerHTML = html + totalRow;
  }

  /* ---------- plan groups ---------- */
  function planIcon(r, groupKey) {
    if (r.icon) return `<div class="pr-icon"><img src="assets/${esc(r.icon)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('glyph');this.parentNode.textContent='${GROUP_GLYPH[groupKey] || "◆"}'"></div>`;
    return `<div class="pr-icon glyph">${GROUP_GLYPH[groupKey] || "◆"}</div>`;
  }
  function tagHtml(tag) {
    if (tag === "keep") return `<span class="tag keep">เก็บของเดิม</span>`;
    if (tag === "swap") return `<span class="tag swap">สลับของประหยัด</span>`;
    return `<span class="tag estimate">วงเงินประเมิน</span>`;
  }
  function renderPlan() {
    $("#planGroups").innerHTML = M.plan.map(g => {
      const meta = M.groups[g.group];
      const sub = GROUP_TOTALS[g.group];
      const rows = g.rows.map(r => {
        const tu = r.query ? tradeUrl(r.query) : null;
        const links = [];
        if (tu) links.push(`<a href="${tu}" target="_blank" rel="noopener">ค้นหาใน Trade ↗</a>`);
        const unitText = r.qty > 1 && r.unit ? `${r.qty} × ${fmt(r.unit)}` : "";
        const hasFrom = !!(r.from && (r.fromPrice == null || r.fromPrice !== r.price));
        const fromPriceText = r.fromPrice != null ? fmt(r.fromPrice) : "ไม่มีราคาตลาด";
        const swapLine = hasFrom
          ? `<div class="pr-swap"><strong>จาก:</strong> ${esc(r.from)} (${esc(fromPriceText)}) → ${esc(r.tradeWhy || "")}</div>` : "";
        return `<div class="plan-row">
          <div class="pr-main">
            ${planIcon(r, g.group)}
            <div class="pr-text">
              <div class="pr-slot">${esc(r.slot)}</div>
              <div class="pr-name">${esc(r.name)}</div>
              <div class="pr-base">${esc(r.base)}</div>
              <div class="pr-tags">${tagHtml(r.tag)}${r.qty > 1 ? `<span class="tag neutral">×${r.qty}</span>` : ""}</div>
            </div>
          </div>
          <div class="pr-price">
            <span class="pp-main">${esc(fmt(r.price))}</span>
            <span class="pp-sub">${unitText ? esc(unitText) + " · " : ""}${esc(fmtAlt(r.price))}</span>
            ${(hasFrom && r.fromPrice > r.price && r.fromPrice != null) ? `<span class="pp-orig" title="ราคาต้นฉบับ">${esc(fmt(r.fromPrice))}</span>` : ""}
          </div>
          <div class="pr-detail">
            <div class="pr-why">${esc(r.why)}</div>
            ${swapLine}
            ${links.length ? `<div class="pr-links">${links.join("")}</div>` : ""}
          </div>
        </div>`;
      }).join("");
      return `<div class="plan-group">
        <div class="pg-head">
          <span class="pg-dot" style="background:${meta.color}"></span>
          <span class="pg-title">${g.group}. ${esc(g.groupTh)}</span>
          <span class="pg-count">${g.rows.length} รายการ</span>
          <span class="pg-subtotal">${esc(fmt(sub))} <small>${esc(fmtAlt(sub))}</small></span>
          <div class="pg-note">${esc(g.note)}</div>
        </div>
        ${rows}
      </div>`;
    }).join("");
  }

  /* ---------- upgrade ladder ---------- */
  function renderUpgrades() {
    const ups = [
      { step: "1", title: "Squire Dagger เล่ม 1 → Woe Song", price: "+30–60 div", html: "ต้นฉบับ: <strong>+4 Melee Skills</strong> + fractured <strong>25% Attack Speed</strong> + Fire 84–118 / Cold 77–116 + desecrated Lightning 7–192 + crit 62% — เพิ่มดาเมจ Squire ประมาณ 20–30% จาก Glyph Needle" },
      { step: "2", title: "Rare Ring → Dire Band (GG) ×2 ผ่าน Kalandra", price: "+15–35 div", html: "เพิ่ม fractured <strong>20% to Maximum Quality</strong> + Catalyst 40% + desecrated <strong>Minions deal 15–25% increased Damage if you've Hit Recently</strong> — Kalandra's Touch ก๊อปทั้งวงทำให้ได้สองเท่า" },
      { step: "3", title: "Sceptre → Doom Blow / Boots → Damnation Sole", price: "+15–30 div", html: "Doom Blow: <strong>176 Spirit</strong>, 73% Presence AoE, Allies 15% Attack Speed, Allies 34% Crit Chance — หรือเก็บ Mind Star ไว้แล้วอัปเกรด boots เพิ่ม Lightning Res 34% + immune to chill" },
      { step: "4", title: "จบเกม 100%: Mageblood + Rite of Passage", price: "+599 div", html: "Mageblood <strong>439 div</strong> (Legacy of Basalt / Quicksilver / Gold ×2 — flask effect ทรงพลังมาก) + Rite of Passage <strong>160 div</strong> (Spirit of the Ox possession) = บิลด์ของ MagickyDuelist ครบ 100%", final: true }
    ];
    $("#upgradeGrid").innerHTML = ups.map(u => `<div class="upgrade-card ${u.final ? "final" : ""}">
      <span class="up-step">${u.step}</span>
      <h3>${esc(u.title)}</h3>
      <div class="up-price">${esc(u.price)}</div>
      <p>${u.html}</p>
    </div>`).join("");
  }

  /* ---------- notes ---------- */
  function renderNotes() {
    const notes = [
      { ico: "💱", title: "ราคาอ้างอิง & อัตราแลกเปลี่ยน", html: `snapshot <strong>${esc(M.meta.snapshot)}</strong> · ${esc(M.meta.ratesLabel)} — ราคา poe.ninja คือค่าเฉลี่ย/ต่ำสุดของ listing; ของ rare ที่ไม่มี listing ตรง ๆ ใช้ราคาของเทียบเคียงหรือวงเงินประเมิน (ระบุชัดในตาราง)` },
      { ico: "🧾", title: "ตัวเลข “ประเมิน” คืออะไร", html: `รายการที่ติดป้าย <strong>วงเงินประเมิน</strong> ได้แก่ Rare Minion Gold Ring (วงเงิน 5 div — ของจริงเริ่ม 0.016 div), Rare Minion Sapphires ×5 (35 div = 7 div/ดวง) และ Hexed Blade เล่ม 2 (3 div) — เป็นวงเงินสำหรับซื้อของจริงใน trade; ถ้าซื้อได้ถูกกว่านี้ เงินเหลือเอาไปอัปเกรดต่อได้เลย (Ulaman's Gaze 18 div ถูกแทนด้วย Soul Core of Tacati 0.26 div และ Legacy of Greymake ใช้ Greater Robust Rune 0.018 div แทน)` },
      { ico: "💎", title: "Kalandra's Touch 55 div — คุ้มไหม?", html: `คุ้มในฐานะตัวคูณ: มันก๊อปปี้ <strong>Dire Band ทั้งวง</strong> (minion damage, crit, attack speed, all res) กลายเป็นสองเท่า — แต่ถ้าต้องการเซฟงบจริง ๆ สามารถตัด Kalandra ออกแล้วใช้ rare ring สองวง (~1.2–5 div) ประหยัด ~50–54 div แต่เสีย stat ซ้ำหนึ่งชุด` },
      { ico: "🧪", title: "Spirit ในแผน ~327 (จาก 336)", html: `Mind Star ให้ <strong>167 Spirit</strong> (เทียบ Doom Blow 176; Rapture Ram 169 เดิม listing หลุดตลาด) + Greentusk ×2 กับ Soul Core of Azcapa ×4 = +60 + Fallen Formation +60 → รวมลดลง ~9 Spirit; ถ้า reserve skill ไม่พอ ให้ลองปิด/ลดสกิลที่ไม่ได้ใช้ก่อน อย่าเพิ่งเปลี่ยน sceptre เป็นตัว Spirit ต่ำ (Helmet ใช้ Greater Robust Rune แทน Legacy of Greymake — เสีย +50 all Attributes)` },
      { ico: "🛡️", title: "Mageblood 439 div แทนด้วย Soul Strap 3 ex", html: `Mageblood ให้ Legacy ของ Basalt / Quicksilver / Gold ×2 + flask recovery instant — เป็น QoL/defense ระดับหรู; Soul Strap (Double Belt rare) ให้ 2 charm slots, +246 Armour, +121 Life, 25% charm charges gained, 7% charm effect duration, +301 stun threshold — ของหลักครบในราคา 3 exalted (Rage Leash listing เดิมหลุดตลาด)` },
      { ico: "📜", title: "ไม่รวมค่า Gem / ค่าคราฟต์", html: `งบ 160 div เป็นค่าไอเทม + วัสดุฝังเป็นหลัก — <strong>ไม่รวม</strong> ค่าหินสกิล/ซัพพอร์ต (Uncut Skill Gem Lv20 ~3.5 div, Uncut Spirit Gem Lv20 ~3.3 div ตาม poe.ninja) และค่า craft fee ถ้าจ้างคราฟต์; gem ชุดเดิมของ Magicky อยู่ใน PoB แล้ว` },
      { ico: "⚔️", title: "ต้องเป็น Knight — ไม่ใช่ Master-at-Arms", html: `บิลด์นี้ใช้ <strong>Summon Squire</strong> (Esteemed Mentor), <strong>Bannerlord of the Kalguur</strong>, <strong>Crusade of Justice</strong> และ <strong>Righteous Bastion</strong> ของ Ascendancy <strong>Knight</strong> — ถ้าตัวละครของคุณเป็น Master-at-Arms Lv.92 จะใช้ในเกมไม่ได้ (PoB เปิดดูได้แต่เป็น Lv.96 Knight; ถ้าจะเล่นจริงต้องเป็น Knight และเวลถึง 96 หรือตัดพอยต์ส่วนเกิน)` },
      { ico: "⚠️", title: "ถ้าของจริงราคาเกินวงเงิน", html: `ราคา 25 ธ.ค. 2026 แผน ≈ 168.7 div เกินงบ ~8.7 div — ลำดับการตัด: (1) ตัด <strong>Jiquani's Soul Core of Severing 12.65 div</strong> ออกก่อน → เหลือ ~156.0 div (กันสำรอง ~4 div) (2) ใช้ rare ring ราคาถูก (Gale Knot 0.016 / Miracle Twirl 0.204 / Demon Loop 1 div) แทนวงเงิน 5 div (3) ลดงบ jewels จาก 7 → 3–5 div/ดวง หรือใช้ rare jewel ที่ไม่มี Suffix Effect` }
    ];
    $("#notesGrid").innerHTML = notes.map(n => `<div class="note-card"><h3><span class="n-ico">${n.ico}</span>${esc(n.title)}</h3><p>${n.html}</p></div>`).join("");
  }

  /* ---------- no-mirror comparison ---------- */
  function renderNoMirror() {
    const NM = M.nomirror;
    const ringPlanA = NM.kalandraPrice + NM.rings[0].price;                 // Kalandra + Miracle Twirl
    const ringPlanB = NM.rings[0].price + NM.rings[1].price;                 // Miracle Twirl + Morbid Gyre
    const planB = PLAN_TOTAL - NM.kalandraPrice - NM.ringBudgetInPlan + ringPlanB;
    const woeUpgrade = NM.woeSongEstimate - NM.glyphNeedlePrice;
    const planBWoe = planB + woeUpgrade;
    const planBUp = planB + 15;
    const savedB = ringPlanA - ringPlanB;

    const tiles = [
      { label: "A · ใช้แหวนกระจก", value: fmt(ringPlanA), sub: "Kalandra's Touch 55 + Miracle Twirl 0.204", color: "#ff6b6b" },
      { label: "B · แหวน minion 2 วง", value: fmt(ringPlanB), sub: "Miracle Twirl 0.204 + Morbid Gyre 1.0 (listing จริง)", color: "#5fd38d" },
      { label: "ต่างกันที่ราคาแหวน", value: "−" + fmt(savedB), sub: "B ประหยัดกว่า " + (savedB / ringPlanA * 100).toFixed(1) + "%", color: "#e7b85a" },
      { label: "งบรวมแบบ B", value: fmt(planB), sub: "หรือ " + fmt(planBWoe) + " ถ้าอัปเกรด Woe Song", color: "#6fa8ff" }
    ];
    $("#nmTiles").innerHTML = tiles.map(t => `<div class="stat-tile" style="--tile-color:${t.color}">
      <div class="st-label">${esc(t.label)}</div>
      <div class="st-value">${esc(t.value)}</div>
      <div class="st-sub">${esc(t.sub)}</div>
    </div>`).join("");

    $("#nmRings").innerHTML = `<div class="card-top" style="margin-bottom:2px"><span>แหวน minion 2 วง (listing จริงบน trade)</span><span class="muted">รวม ${esc(fmt(ringPlanB))}</span></div>` +
      NM.rings.map(r => {
        const u = tradeUrl(r.query);
        return `<div class="nm-ring">
          <div class="nm-icon"><img src="assets/${esc(r.icon)}" alt="" loading="lazy"></div>
          <div class="nm-ring-body">
            <div class="nm-ring-top">
              <div class="nm-ring-name">${esc(r.name)} <small>${esc(r.base)} · ilvl ${r.ilvl} · Req Lv.${r.req}</small></div>
              <div class="nm-ring-price">${esc(fmt(r.price))}<small>${esc(r.priceLabel)} · ${esc(fmtAlt(r.price))}</small></div>
            </div>
            <div class="nm-implicit">Implicit: ${esc(r.implicit.join(" · "))}</div>
            <ul class="nm-mods">${r.mods.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
            <div class="nm-ring-foot">${u ? `<a href="${u}" target="_blank" rel="noopener">ค้นหาแหวนแนวนี้ใน Trade ↗</a> · ` : ""}ราคา snapshot ${esc(M.meta.snapshot)}</div>
          </div>
        </div>`;
      }).join("");

    $("#nmVerdict").innerHTML = `<div class="card-top"><span>สรุป</span><span class="tag good">B ประหยัด ~${esc(fmt(savedB))}</span></div>
      <h3>ไม่ใช้แหวนกระจก คุ้มไหม?</h3>
      <div class="nm-big">${esc(fmt(savedB))} ที่ประหยัดได้</div>
      <p>ได้ <strong>Minion Damage +52%</strong> และ <strong>Minions +50% all Elemental Res</strong> เท่ากับ Kalandra + Miracle Twirl เป๊ะ ๆ · แถม <strong>Minion Crit Chance +44%</strong> · เสียแค่ <strong>Attack/Cast Speed 10%</strong> (จาก +20% เหลือ +10%) และ implicit rarity ต่างกันเล็กน้อย (B ได้ +13% รวม)</p>
      <div class="nm-versus">
        <div class="nm-vs-box">
          <div class="vs-label">A · Kalandra + Miracle Twirl</div>
          <div class="vs-price">${esc(fmt(ringPlanA))}</div>
          <div class="vs-sub">Dmg +52% · Speed +20% · Crit — · Res +50%</div>
        </div>
        <div class="nm-vs-box b">
          <div class="vs-label">B · Miracle Twirl + Morbid Gyre</div>
          <div class="vs-price">${esc(fmt(ringPlanB))}</div>
          <div class="vs-sub">Dmg +52% · Speed +10% · Crit +44% · Res +50%</div>
        </div>
      </div>
      <p><strong>คำแนะนำ:</strong> ถ้าไม่ติดเรื่อง Attack Speed เลือก B แล้วเอาเงินที่ประหยัดได้ไปอัปเกรด <strong>Woe Song</strong> (Squire dagger) จะแรงกว่าใช้ Kalandra ในงบ 160 — ดูตัวเลือกด้านล่าง</p>`;

    $("#nmCompare").innerHTML = NM.compare.map(row => {
      const win = String(row.win || "");
      const cls = win.startsWith("A") ? "win a-win" : "win";
      return `<tr><td>${esc(row.mod)}</td><td>${esc(row.a)}</td><td>${esc(row.b)}</td><td class="${cls}">${esc(win)}</td></tr>`;
    }).join("");

    const opts = [
      { label: "B0 · ประหยัดสุด", price: "≈ " + fmt(planB), title: "ไม่ใช้ Kalandra · แหวน 2 วง " + fmt(ringPlanB), html: `คงทุกรายการอื่นตามแผน 160 เดิม → งบรวม <strong>${esc(fmt(planB))}</strong> เหลือเงิน <strong>${esc(fmt(BUDGET - planB))}</strong> (${((BUDGET - planB) / BUDGET * 100).toFixed(0)}% ของงบ) — PoB Variant B ด้านล่าง`, cls: "" },
      { label: "B1 · เต็มงบ แรงสุด (แนะนำ)", price: "≈ " + fmt(planBWoe), title: "B0 + อัปเกรด Woe Song (~60 div)", html: `เอา Squire Dagger เล่ม 1 เป็น <strong>Woe Song</strong> (ประเมิน ~${NM.woeSongEstimate} div) แทน Glyph Needle ${NM.glyphNeedlePrice} div → ได้ +25% Attack Speed, Fire 84–118, Cold 77–116, crit 62%, desecrated Lightning 7–192 · งบรวม <strong>${esc(fmt(planBWoe))}</strong> ยังอยู่ใน 160 div`, cls: "highlight" },
      { label: "B2 · ทางกลาง", price: "≈ " + fmt(planBUp), title: "B0 + อัปเกรด jewels +15 div", html: `เพิ่มงบ jewels อีก ~15 div (จาก 7 div/ดวง → ~10 div/ดวง) หรือเก็บไว้ซื้อ <strong>Doom Blow</strong> (sceptre 176 Spirit) — งบรวม <strong>${esc(fmt(planBUp))}</strong> เหลือสำรองอีก ~${esc(fmt(BUDGET - planBUp))}`, cls: "" }
    ];
    $("#nmOptions").innerHTML = opts.map(o => `<div class="nm-option ${o.cls}">
      <div class="no-label">${esc(o.label)}</div>
      <div class="no-price">${esc(o.price)}</div>
      <h4>${esc(o.title)}</h4>
      <p>${o.html}</p>
    </div>`).join("");

    const icos = ["💍", "💡", "📈", "🔁"];
    $("#nmNotes").innerHTML = NM.notes.map((t, i) => `<div class="note-card"><h3><span class="n-ico">${icos[i % icos.length]}</span>${i === 0 ? "แหวน 2 วงนี้มาจาก listing จริง" : i === 1 ? "ทำไม Kalandra แพงเมื่อเทียบ" : i === 2 ? "เอาเงินที่ประหยัดได้ไปทำอะไร" : "ถ้าอยากได้ Attack Speed คืน"}</h3><p>${esc(t)}</p></div>`).join("");
  }

  /* ---------- PoB ---------- */
  const POB_VARIANTS = {
    A: { code: (window.POB_CODE || "").trim(), title: "Knight Lv.96 — MagickyDuelist 160-div (Variant A: Kalandra's Touch)", head: "IMPORT CODE · VARIANT A", file: "pob-160div.txt", dl: "magicky-160div-pob.txt" },
    B: { code: (window.POB_NOMIRROR_CODE || "").trim(), title: "Knight Lv.96 — MagickyDuelist No-Mirror (Variant B: แหวน minion 2 วง)", head: "IMPORT CODE · VARIANT B", file: "pob-160div-nomirror.txt", dl: "magicky-nomirror-pob.txt" }
  };
  const statePob = { variant: "A" };

  function showPobVariant(key) {
    const v = POB_VARIANTS[key] || POB_VARIANTS.A;
    statePob.variant = key;
    $("#pobCode").value = v.code;
    $("#pobLen").textContent = v.code ? v.code.length.toLocaleString("en-US") + " ตัวอักษร" : "ไม่พบโค้ด";
    $("#pobVariantTitle").textContent = v.title;
    $("#pobCodeHead").textContent = v.head;
    const dl = $("#downloadPob");
    dl.href = v.file; dl.setAttribute("download", v.dl);
    document.querySelectorAll("#pobTabs button").forEach(b => {
      const on = b.dataset.pob === key;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    $("#copyStatus").textContent = "";
  }

  function renderPob() {
    const ta = $("#pobCode");
    document.querySelectorAll("#pobTabs button").forEach(b => {
      b.addEventListener("click", () => showPobVariant(b.dataset.pob));
    });
    $("#copyPobBtn").addEventListener("click", async () => {
      const code = POB_VARIANTS[statePob.variant].code;
      const status = $("#copyStatus");
      let ok = false;
      try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(code); ok = true; } } catch (e) { ok = false; }
      if (!ok) {
        try { ta.focus(); ta.select(); ta.setSelectionRange(0, code.length); ok = document.execCommand("copy"); } catch (e2) { ok = false; }
      }
      status.textContent = ok ? ("คัดลอก Variant " + statePob.variant + " แล้ว ✓ ไปวางใน Path of Building ได้เลย") : "คัดลอกอัตโนมัติไม่ได้ — กดในช่องโค้ดแล้ว Ctrl+A / Ctrl+C";
      window.setTimeout(() => { if ($("#copyStatus")) $("#copyStatus").textContent = ""; }, 5000);
    });
    ta.addEventListener("focus", () => ta.select());
    showPobVariant("A");
  }

  /* ---------- events / init ---------- */
  function renderAll() {
    renderCurrency(); renderTiles(); renderTotal(); renderDonut(); renderTopCosts();
    renderSwapTable(); renderPlan(); renderNoMirror(); renderUpgrades(); renderNotes();
  }

  document.addEventListener("click", e => {
    const b = e.target.closest("#currencyToggle button");
    if (b) { state.currency = b.dataset.cur; renderAll(); }
  });

  renderMeta();
  renderPob();
  renderAll();
})();
