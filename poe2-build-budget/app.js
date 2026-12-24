/* global BUILD_DATA */
(function () {
  "use strict";

  const DATA = window.BUILD_DATA;
  if (!DATA) return;

  const ITEMS = DATA.items;
  const RATES = DATA.meta.rates;
  const LEAGUE = DATA.meta.league;
  const PRESET_KEYS = ["full", "smart", "ultra"];

  const COLORS = ["#e7b85a", "#ff7a7a", "#b08cff", "#4fd1c5", "#f0a742", "#6fa8ff", "#5fd38d", "#8a91a6"];
  const SHORT = {
    ring2: "Kalandra's Touch",
    body: "Fallen Formation",
    helmet: "Hallowed Monarch",
    amulet: "Astramentis",
    ring1: "Ring 1 (Breach)",
    weapon2: "Sceptre",
    weapon1: "Greentusk ×2",
    gloves: "Gloves",
    boots: "Boots",
    belt: "Belt",
    charm1: "For Utopia",
    charm2: "Thawing Charm",
    charm3: "Grounding Charm",
    flask1: "Life Flask",
    flask2: "Lavianga's",
    jewel: "Flesh Crucible",
    runes: "Robust Runes ×8",
    idol: "Idol of the Martyr",
    soulcore: "Opiloti's Soul Core",
    catalysts: "Catalysts",
    anoint: "Enveloping Presence"
  };
  const POE_CAT = {
    ring2: ["unique-accessories", "kalandras-touch-ring"],
    body: ["unique-armours", "the-fallen-formation-lamellar-mail"],
    helmet: ["unique-armours", "the-hallowed-monarch-lavish-crown"],
    amulet: ["unique-accessories", "astramentis-stellar-amulet"],
    weapon1: ["unique-weapons", "greentusk-sanctuary-sword"],
    charm1: ["unique-charms", "for-utopia-stone-charm"],
    flask2: ["unique-flasks", "laviangas-spirits-gargantuan-mana-flask"],
    jewel: ["unique-jewels", "flesh-crucible-diamond"]
  };
  const ICON_GLYPH = {
    runes: "ᛉ", idol: "✦", soulcore: "◈", catalysts: "❖", anoint: "✧"
  };

  const state = {
    preset: "full",
    currency: "divine",
    toggles: {}
  };
  ITEMS.forEach(it => { state.toggles[it.id] = false; });

  const $ = sel => document.querySelector(sel);
  const esc = s => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  /* ---------- MONEY ---------- */
  function trimNum(v, maxDec) {
    let s = v.toFixed(maxDec);
    if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
    return s;
  }
  function fmtDiv(v) {
    if (v === 0) return "0";
    if (v >= 10) return trimNum(v, 1);
    if (v >= 1) return trimNum(v, 2);
    if (v >= 0.01) return trimNum(v, 3);
    return trimNum(v, 4);
  }
  function fmtChaos(v) {
    if (v === 0) return "0";
    const n = v * RATES.chaos;
    if (n < 1) return trimNum(n, 2);
    if (n < 100) return trimNum(n, 1);
    return Math.round(n).toLocaleString("en-US");
  }
  function fmtEx(v) {
    if (v === 0) return "0";
    const n = v * RATES.exalted;
    if (n < 100) return trimNum(n, 1);
    return Math.round(n).toLocaleString("en-US");
  }
  const UNITS = { divine: "div", chaos: "chaos", exalted: "ex" };
  function fmt(div, cur) {
    cur = cur || state.currency;
    if (cur === "divine") return fmtDiv(div) + " div";
    if (cur === "chaos") return fmtChaos(div) + " chaos";
    return fmtEx(div) + " ex";
  }
  function fmtAlt(div) {
    const cur = state.currency;
    if (cur === "divine") return "≈ " + fmtChaos(div) + " chaos · " + fmtEx(div) + " ex";
    if (cur === "chaos") return "≈ " + fmtDiv(div) + " div · " + fmtEx(div) + " ex";
    return "≈ " + fmtDiv(div) + " div · " + fmtChaos(div) + " chaos";
  }
  function fmtCompact(div) {
    const cur = state.currency;
    if (cur === "divine") return fmtDiv(div) + " div";
    if (cur === "chaos") return fmtChaos(div) + " c";
    return fmtEx(div) + " ex";
  }

  /* ---------- PRICES / TOTALS ---------- */
  function isBudget(it) { return !!(it.budget && state.toggles[it.id]); }
  function currentPrice(it) { return isBudget(it) ? it.budget.price : it.original.price; }
  function totals() {
    let total = 0, full = 0, changed = 0, toggleable = 0;
    ITEMS.forEach(it => {
      full += it.original.price;
      total += currentPrice(it);
      if (it.budget) { toggleable++; if (state.toggles[it.id]) changed++; }
    });
    return { total, full, saved: full - total, changed, toggleable };
  }
  function presetTotal(key) {
    const t = DATA.presets[key].toggles || {};
    let sum = 0;
    ITEMS.forEach(it => { sum += (it.budget && t[it.id]) ? it.budget.price : it.original.price; });
    return sum;
  }
  function togglesFor(key) {
    const out = {};
    ITEMS.forEach(it => { out[it.id] = !!(it.budget && DATA.presets[key].toggles && DATA.presets[key].toggles[it.id]); });
    return out;
  }
  function detectPreset() {
    for (const key of PRESET_KEYS) {
      const t = togglesFor(key);
      if (ITEMS.every(it => t[it.id] === !!state.toggles[it.id])) return key;
    }
    return "custom";
  }

  /* ---------- URLS ---------- */
  function tradeUrl(qName) {
    const q = DATA.queries[qName];
    if (!q) return null;
    const base = "https://www.pathofexile.com/trade2/search/poe2/" + encodeURIComponent(LEAGUE);
    return base + "?q=" + encodeURIComponent(JSON.stringify(q));
  }
  function poeNinjaUrl(it) {
    const c = POE_CAT[it.id];
    if (!c) return null;
    return "https://poe.ninja/poe2/economy/" + DATA.meta.leagueSlug + "/" + c[0] + "/" + c[1];
  }

  /* ---------- RENDER: META ---------- */
  function renderMeta() {
    $("#leagueLabel").textContent = DATA.meta.league;
    $("#snapshotLabel").textContent = "ข้อมูล ณ " + DATA.meta.snapshot;
    $("#sourceLink").href = DATA.meta.sourceUrl;
    $("#statChips").innerHTML = DATA.meta.stats.map(s =>
      `<span class="stat-chip"><span>${esc(s.label)}</span><strong>${esc(s.value)}</strong></span>`
    ).join("");
  }

  /* ---------- RENDER: CURRENCY TOGGLE ---------- */
  function renderCurrency() {
    const opts = [["divine", "Divine"], ["chaos", "Chaos"], ["exalted", "Exalted"]];
    const el = $("#currencyToggle");
    el.innerHTML = opts.map(([k, l]) =>
      `<button type="button" data-cur="${k}" class="${state.currency === k ? "active" : ""}">${l}</button>`
    ).join("");
  }

  /* ---------- RENDER: PRESETS ---------- */
  function renderPresets() {
    const active = state.preset;
    const subs = {
      full: "ของตามบิลด์ทุกชิ้น",
      smart: "สลับของที่ทดแทนได้ — คง Fallen Formation + Sceptre Presence",
      ultra: "สลับ Fallen Formation → rare chest + ตัด Sceptre Presence/Stone Charm"
    };
    $("#presetRow").innerHTML = PRESET_KEYS.map(k => {
      const p = DATA.presets[k];
      const tot = presetTotal(k);
      return `<button type="button" class="preset-btn ${active === k ? "active" : ""}" data-preset="${k}">
        <span class="p-tag">${esc(p.tag)}</span>
        <span class="p-price">${fmtCompact(tot)}</span>
        <span class="p-label">${esc(p.label)}</span>
        <span class="p-sub">${esc(subs[k])}</span>
      </button>`;
    }).join("");
  }

  /* ---------- RENDER: TOTAL CARD ---------- */
  function renderTotal() {
    const t = totals();
    const pct = t.full > 0 ? (t.saved / t.full) * 100 : 0;
    const remainPct = t.full > 0 ? Math.max(2, (t.total / t.full) * 100) : 0;
    $("#totalValue").textContent = fmt(t.total);
    $("#totalSub").textContent = fmtAlt(t.total) + " · " + DATA.meta.ratesLabel;
    $("#savingsBar").style.width = remainPct + "%";
    $("#fullValue").textContent = fmt(t.full);
    $("#savedValue").textContent = (t.saved > 0 ? "−" : "") + fmt(Math.abs(t.saved)) + (t.saved > 0 ? " (−" + pct.toFixed(0) + "%)" : "");
    $("#changedCount").textContent = t.changed + " / " + t.toggleable + " รายการ";
    const badge = $("#presetBadge");
    if (state.preset === "custom") {
      badge.textContent = "กำหนดเอง";
      badge.className = "tag warn";
    } else {
      badge.textContent = DATA.presets[state.preset].label;
      badge.className = "tag " + (state.preset === "full" ? "gold" : state.preset === "smart" ? "good" : "neutral");
    }
  }

  /* ---------- RENDER: DONUT ---------- */
  function renderDonut() {
    const rows = ITEMS.map(it => ({ it, val: currentPrice(it) })).filter(r => r.val > 0).sort((a, b) => b.val - a.val);
    const total = rows.reduce((s, r) => s + r.val, 0);
    const segs = [];
    const top = rows.slice(0, 7);
    top.forEach((r, i) => segs.push({ label: SHORT[r.it.id] || r.it.name, val: r.val, color: COLORS[i % COLORS.length] }));
    const rest = rows.slice(7).reduce((s, r) => s + r.val, 0);
    if (rest > 0) segs.push({ label: "อื่น ๆ (" + (rows.length - 7) + " รายการ)", val: rest, color: COLORS[7] });

    const svg = $("#donut");
    const NS = "http://www.w3.org/2000/svg";
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    const R = 88, C = 2 * Math.PI * R, cx = 120, cy = 120;
    const bg = document.createElementNS(NS, "circle");
    bg.setAttribute("cx", cx); bg.setAttribute("cy", cy); bg.setAttribute("r", R);
    bg.setAttribute("stroke", "rgba(255,255,255,0.06)");
    bg.setAttribute("stroke-width", "22"); bg.setAttribute("fill", "none");
    svg.appendChild(bg);

    let offset = 0;
    segs.forEach(seg => {
      const len = total > 0 ? (seg.val / total) * C : 0;
      const c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", R);
      c.setAttribute("stroke", seg.color);
      c.setAttribute("stroke-width", "22");
      c.setAttribute("fill", "none");
      c.setAttribute("stroke-dasharray", len.toFixed(2) + " " + (C - len).toFixed(2));
      c.setAttribute("stroke-dashoffset", (-offset).toFixed(2));
      const title = document.createElementNS(NS, "title");
      title.textContent = seg.label + ": " + fmt(seg.val) + " (" + ((seg.val / total) * 100).toFixed(1) + "%)";
      c.appendChild(title);
      svg.appendChild(c);
      offset += len;
    });

    $("#donutTotal").textContent = fmtCompact(total);
    $("#donutCaption").textContent = state.preset === "full" ? "งบเต็ม" : state.preset === "smart" ? "งบประหยัด" : state.preset === "ultra" ? "งบประหยัดสุด" : "งบกำหนดเอง";
    $("#donutLegend").innerHTML = segs.map(s =>
      `<div class="legend-item">
        <span class="sw" style="background:${s.color}"></span>
        <span class="nm" title="${esc(s.label)}">${esc(s.label)}</span>
        <span class="vl">${esc(fmtCompact(s.val))} · ${((s.val / total) * 100).toFixed(0)}%</span>
      </div>`
    ).join("");
  }

  /* ---------- RENDER: TOP COSTS ---------- */
  function renderTopCosts() {
    const rows = ITEMS.map(it => ({ it, val: it.original.price })).sort((a, b) => b.val - a.val).slice(0, 6);
    const max = rows[0].val || 1;
    const full = ITEMS.reduce((s, it) => s + it.original.price, 0);
    $("#topCosts").innerHTML = rows.map((r, i) =>
      `<div class="bar-row">
        <span class="bar-name" title="${esc(SHORT[r.it.id] || r.it.name)}">${esc(SHORT[r.it.id] || r.it.name)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${(r.val / max) * 100}%;background:linear-gradient(90deg, ${COLORS[i % COLORS.length]}, ${COLORS[i % COLORS.length]}aa)"></span></span>
        <span class="bar-val"><strong>${esc(fmt(r.val))}</strong> · ${((r.val / full) * 100).toFixed(1)}%</span>
      </div>`
    ).join("");
  }

  /* ---------- RENDER: ITEM CARDS ---------- */
  function renderCard(it) {
    const budget = isBudget(it);
    const hasAlt = !!it.budget;
    const iconHtml = it.icon
      ? `<div class="item-icon"><img src="assets/${esc(it.icon)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('glyph');this.parentNode.textContent='${esc(ICON_GLYPH[it.id] || "◆")}'"></div>`
      : `<div class="item-icon glyph">${esc(ICON_GLYPH[it.id] || "◆")}</div>`;

    const reqHtml = it.req ? `<span class="item-req">Req Lv.${it.req}</span>` : "";
    const tierHtml = it.tier ? `<span class="item-req">${esc(it.tier)}</span>` : "";

    let toggleHtml = "";
    if (hasAlt) {
      toggleHtml = `<div class="item-toggle-row">
        <span class="toggle-label">ใช้ตัวเลือกประหยัด? <strong>${budget ? "ประหยัด" : "ตามบิลด์"}</strong></span>
        <label class="switch" title="สลับ ตามบิลด์ / ประหยัด">
          <input type="checkbox" data-toggle="${esc(it.id)}" ${budget ? "checked" : ""} aria-label="ใช้ตัวเลือกประหยัดสำหรับ ${esc(it.name)}">
          <span class="track"></span>
          <span class="switch-text">${budget ? "ประหยัด" : "ตามบิลด์"}</span>
        </label>
      </div>`;
    } else {
      toggleHtml = `<div class="item-toggle-row">
        <span class="static-badge">✓ ใช้ของเดียวกันทั้งสองแบบ</span>
        <span class="static-badge">${esc(it.original.note ? "อ้างอิงราคา poe.ninja / trade" : "")}</span>
      </div>`;
    }

    const savePill = hasAlt
      ? `<span class="save-pill">${it.budget.price === 0 ? "ฟรี" : "−" + Math.round((1 - it.budget.price / it.original.price) * 100) + "%"}</span>`
      : "";

    const origBox = `<div class="price-box original ${!budget ? "active" : "dimmed"}">
      <div class="pb-label">${hasAlt ? "ตามบิลด์" : "ราคา"}</div>
      <div class="pb-name">${esc(it.original.label)}</div>
      <div class="pb-price">${esc(fmt(it.original.price))}</div>
      <div class="pb-alt">${esc(fmtAlt(it.original.price))}</div>
      ${it.original.note ? `<div class="pb-detail">${esc(it.original.note)}</div>` : ""}
    </div>`;

    const budgetBox = hasAlt ? `<div class="price-box budget ${budget ? "active" : "dimmed"}">
      ${savePill}
      <div class="pb-label">ตัวเลือกประหยัด</div>
      <div class="pb-name">${esc(it.budget.label)}</div>
      <div class="pb-price">${esc(fmt(it.budget.price))}</div>
      <div class="pb-alt">${it.budget.price === 0 ? "ไม่ต้องจ่ายเพิ่ม" : esc(fmtAlt(it.budget.price))}</div>
      ${it.budget.detail ? `<div class="pb-detail">${esc(it.budget.detail)}</div>` : ""}
    </div>` : "";

    const coreHtml = (it.modsCore || []).map(m => `<li>${esc(m)}</li>`).join("");
    const niceHtml = (it.modsNice || []).map(m => `<li>${esc(m)}</li>`).join("");

    const links = [];
    if (hasAlt && it.budget.query) {
      const u = tradeUrl(it.budget.query);
      if (u) links.push(`<a href="${u}" target="_blank" rel="noopener">ค้นหาตัวเลือกประหยัดใน Trade ↗</a>`);
    }
    if (it.original && it.original.query) {
      const u = tradeUrl(it.original.query);
      if (u) links.push(`<a href="${u}" target="_blank" rel="noopener">ค้นหาแบบใกล้เคียงใน Trade ↗</a>`);
    }
    const pn = poeNinjaUrl(it);
    if (pn) links.push(`<a href="${pn}" target="_blank" rel="noopener">ดูราคา poe.ninja ↗</a>`);
    if (it.id === "amulet") {
      const u = tradeUrl("astramentis");
      if (u) links.push(`<a href="${u}" target="_blank" rel="noopener">ค้นหา Astramentis ใน Trade ↗</a>`);
    }

    const tradeoffWarn = it.id === "body" || it.id === "soulcore" || it.id === "jewel";
    return `<article class="item-card ${budget ? "is-budget" : ""}" data-id="${esc(it.id)}">
      <div class="item-head">
        ${iconHtml}
        <div class="item-head-main">
          <div class="item-slotline">
            <span class="item-slot">${esc(it.groupTh || "")} · ${esc(it.slotTh || "")}</span>
            ${reqHtml}${tierHtml}
          </div>
          <div class="item-name">${esc(it.name)}</div>
          <div class="item-base">${esc(it.base)}</div>
        </div>
      </div>
      ${toggleHtml}
      <div class="price-compare ${hasAlt ? "" : "single"}">${origBox}${budgetBox}</div>
      <div class="mods">
        <div class="mod-group core"><h5><i class="dot must"></i>${hasAlt ? "mod ที่ต้องมี (ถ้าใช้ตัวเลือกประหยัด)" : "mod ที่ต้องมี / จุดสำคัญ"}</h5><ul>${coreHtml}</ul></div>
        <div class="mod-group nice"><h5><i class="dot nice"></i>nice to have</h5><ul>${niceHtml}</ul></div>
      </div>
      <div class="tradeoff ${tradeoffWarn ? "warn-box" : ""}"><strong>แลกอะไรไป:</strong> ${esc(it.tradeoff || "")}</div>
      <div class="item-links">${links.join("")}<span class="item-src">ที่มา: ${esc(it.source || "poe.ninja")}</span></div>
    </article>`;
  }

  function renderItems() {
    const gear = ITEMS.filter(it => it.section === "gear");
    const socket = ITEMS.filter(it => it.section === "socket");
    $("#gearGrid").innerHTML = gear.map(renderCard).join("");
    $("#socketGrid").innerHTML = socket.map(renderCard).join("");
    $("#gearCount").textContent = gear.length + " ชิ้น";
    $("#socketCount").textContent = socket.length + " รายการ";
  }

  /* ---------- RENDER: NOTES ---------- */
  function renderNotes() {
    const t = totals();
    const notes = [
      { ico: "💰", title: "Kalandra's Touch ราคาเท่าไรแน่?", html: `poe.ninja ให้ <strong>54 div</strong> แต่ listing ล่าสุดบน trade เริ่มที่ <strong>60–62 div</strong> (และมี mirror listing 1,995 div) — หน้านี้คิดที่ 54 div ตาม poe.ninja ถ้าซื้อจาก listing จริงงบเต็มอาจสูงถึง ~105 div` },
      { ico: "💱", title: "อัตราแลกเปลี่ยน & ราคาเปลี่ยนได้", html: `ณ วันที่เก็บข้อมูล: <strong>${esc(DATA.meta.ratesLabel)}</strong> — สลับดูเป็น Chaos/Exalted ได้ที่ปุ่มมุมขวาบน ราคา listing จาก trade อาจต่างจาก poe.ninja และขยับทุกวัน` },
      { ico: "🧪", title: "Catalyst 16 ลูกเป็นค่าประเมิน", html: `คิดจาก Breach Ring 60% quality (~12 ลูก) + Astramentis 20% (~4 ลูก) ที่ 5% ต่อลูก — ถ้าซื้อของที่มี quality อยู่แล้วหรือไม่ทำ quality จะประหยัดได้อีก <strong>~0.57 div</strong>` },
      { ico: "💎", title: "ทำไม Greater Robust Rune คุ้มกว่า", html: `Perfect: +15 Str · Greater: +12 Str (ต่างกัน 3 ต่อลูก) แต่ <strong>Bonded Armour +20 Life / +20 Mana เท่ากันเป๊ะ</strong> — 8 ลูกประหยัด <strong>13.35 div</strong> เสีย Str รวม ~35 (จาก 875 → ~840) โดย life/mana ไม่ลด` },
      { ico: "🛡️", title: "The Fallen Formation สำคัญแค่ไหน", html: `mod <strong>Allies in your Presence gain 15–25% ของ Armour/Evasion + added Attack Damage 10–15% ของดาเมจอาวุธมือหลัก</strong> คือหัวใจดาเมจของ Squire — rare chest 1 chaos มีแค่ Spirit/Armour/Life ให้ใช้เป็น "ตัวผ่านงบ" เท่านั้น ถ้าจะเล่นจริงควรเก็บ Fallen Formation (17 div)` },
      { ico: "📜", title: "งบนี้ไม่รวมค่าหินสกิล", html: `เป็นค่าไอเทม + วัสดุฝังเป็นหลัก — Uncut Skill Gem Lv20 ~<strong>3.5 div</strong>, Uncut Spirit Gem Lv20 ~<strong>3.3 div</strong> (poe.ninja) ถ้าซื้อใหม่ทั้งชุด และ Eviscerate 20/20 corrupted +1 level ก็มีค่าใช้จ่ายเพิ่ม` },
      { ico: "⚔️", title: "Master-at-Arms Lv.92 ใช้บิลด์นี้ได้ไหม?", html: `ไม่ได้ครบกลไก — Squire / Liberator's Chariot / Bannerlord เป็นของ <strong>Knight</strong>; ไอเทมทุกชิ้นใส่ได้ที่ Lv.92 (req สูงสุด 75) แต่จะขาดดาเมจหลักจาก Squire ถ้าตั้งใจเล่นบิลด์นี้ต้องเป็น Knight (Lv.92 มีพอยต์น้อยกว่า Lv.95 อยู่ 3 แต้ม)` },
      { ico: "⚠️", title: "ระวังซื้อผิด variant", html: `<strong>Flesh Crucible</strong> ต้องเป็นตัวที่มี <strong>Conduit</strong> + (10–20)% less Damage; <strong>Opiloti's Soul Core of Assault</strong> คนละตัวกับ <strong>Soul Core of Opiloti</strong> (ถูกกว่าแต่ให้ Bleed magnitude ไม่ใช่ Frenzy Charge)` }
    ];
    $("#notesGrid").innerHTML = notes.map(n =>
      `<div class="note-card"><h3><span class="n-ico">${n.ico}</span>${esc(n.title)}</h3><p>${n.html}</p></div>`
    ).join("");
  }

  /* ---------- EVENTS ---------- */
  function renderAll() {
    renderCurrency();
    renderPresets();
    renderTotal();
    renderDonut();
    renderTopCosts();
    renderItems();
    renderNotes();
    $("#donutCenterLabel").textContent = state.preset === "full" ? "งบเต็ม" : state.preset === "smart" ? "งบประหยัด" : state.preset === "ultra" ? "งบประหยัดสุด" : "งบกำหนดเอง";
  }

  document.addEventListener("click", e => {
    const curBtn = e.target.closest("#currencyToggle button");
    if (curBtn) {
      state.currency = curBtn.dataset.cur;
      renderAll();
      return;
    }
    const preBtn = e.target.closest("#presetRow .preset-btn");
    if (preBtn) {
      const key = preBtn.dataset.preset;
      state.toggles = togglesFor(key);
      state.preset = key;
      renderAll();
      return;
    }
    const altLink = e.target.closest(".jump-toggle");
    if (altLink) {
      e.preventDefault();
      const id = altLink.dataset.id;
      const card = document.querySelector(`.item-card[data-id="${id}"]`);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  document.addEventListener("change", e => {
    const cb = e.target.closest('input[data-toggle]');
    if (!cb) return;
    const id = cb.dataset.toggle;
    state.toggles[id] = cb.checked;
    state.preset = detectPreset();
    renderAll();
  });

  /* ---------- INIT ---------- */
  renderMeta();
  state.toggles = togglesFor("full");
  state.preset = "full";
  renderAll();
})();
