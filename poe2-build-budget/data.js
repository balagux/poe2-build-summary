/* ข้อมูลบิลด์ + ราคาอ้างอิง (poe.ninja / official PoE2 trade) ณ 24 ธ.ค. 2026
   League: Conquerors of Wraeclast */
window.BUILD_DATA = {
  meta: {
    title: "Knight Lv.95 — Presence / Squire",
    subtitle: "Duelist · Knight · Level 95 · PoB import",
    sourceUrl: "https://poe.ninja/poe2/pob/319a6",
    league: "Conquerors of Wraeclast",
    leagueSlug: "conquerorsofwraeclast",
    snapshot: "24 ธ.ค. 2026",
    rates: { divine: 1, chaos: 24.09, exalted: 292 },
    ratesLabel: "1 Divine = 24.09 Chaos = 292 Exalted",
    stats: [
      { label: "Life", value: "3,834" },
      { label: "Energy Shield", value: "240" },
      { label: "Mana", value: "924" },
      { label: "Spirit", value: "260" },
      { label: "Armour", value: "7,410" },
      { label: "Damage Reduction", value: "43%" },
      { label: "STR / DEX / INT", value: "875 / 289 / 235" },
      { label: "Resistances", value: "9% / 27% / 28% / 55%" }
    ],
    ascendancy: {
      knightNodes: ["Esteemed Mentor → Summon Squire", "Glorious Entrance → Liberator's Chariot", "Bannerlord → Ezomyte Standard", "Lead the Crusade"],
      userClass: "Master-at-Arms Lv.92"
    }
  },

  queries: {
    ringBudget: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_1589917703", value: { min: 20 } },
          { id: "explicit.stat_3299347043", value: { min: 70 } },
          { id: "explicit.stat_4080418644", value: { min: 20 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "accessory.ring" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    sceptreNear: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_849987426", value: { min: 18 } },
          { id: "explicit.stat_2347036682", value: { min: 8 } },
          { id: "explicit.stat_2854751904", value: { min: 1 } },
          { id: "explicit.stat_101878827", value: { min: 40 } }
        ] }],
        filters: {
          type_filters: { filters: { category: { option: "weapon.sceptre" }, rarity: { option: "rare" } } },
          equipment_filters: { filters: { spirit: { min: 100 } } }
        }
      },
      sort: { price: "asc" }
    },
    sceptreBudget: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_849987426", value: { min: 20 } },
          { id: "explicit.stat_2347036682", value: { min: 10 } },
          { id: "explicit.stat_2854751904", value: { min: 2 } }
        ] }],
        filters: {
          type_filters: { filters: { category: { option: "weapon.sceptre" }, rarity: { option: "rare" } } },
          equipment_filters: { filters: { spirit: { min: 100 } } }
        }
      },
      sort: { price: "asc" }
    },
    glovesBudget: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [{ id: "explicit.stat_2081918629", value: { min: 55 } }] }],
        filters: { type_filters: { filters: { category: { option: "armour.gloves" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    bootsBudget: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_2250533757", value: { min: 20 } },
          { id: "explicit.stat_3299347043", value: { min: 60 } },
          { id: "explicit.stat_2081918629", value: { min: 50 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "armour.boots" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    beltBudget: {
      query: {
        status: { option: "online" },
        type: "Double Belt",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_3299347043", value: { min: 100 } },
          { id: "explicit.stat_809229260", value: { min: 150 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "accessory.belt" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    chestBudget: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_3981240776", value: { min: 45 } },
          { id: "explicit.stat_3299347043", value: { min: 80 } },
          { id: "explicit.stat_1062208444", value: { min: 80 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "armour.chest" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    charmThaw: {
      query: {
        status: { option: "online" },
        type: "Thawing Charm",
        stats: [{ type: "and", filters: [{ id: "explicit.stat_1120862500", value: { min: 150 } }] }],
        filters: { type_filters: { filters: { category: { option: "flask.charm" }, rarity: { option: "magic" } } } }
      },
      sort: { price: "asc" }
    },
    charmGround: {
      query: {
        status: { option: "online" },
        type: "Grounding Charm",
        stats: [{ type: "and", filters: [{ id: "explicit.stat_2365392475", value: { min: 120 } }] }],
        filters: { type_filters: { filters: { category: { option: "flask.charm" }, rarity: { option: "magic" } } } }
      },
      sort: { price: "asc" }
    },
    lifeFlask: {
      query: {
        status: { option: "online" },
        type: "Ultimate Life Flask",
        stats: [{ type: "and", filters: [{ id: "explicit.stat_700317374", value: { min: 55 } }] }],
        filters: { type_filters: { filters: { category: { option: "flask.life" }, rarity: { option: "magic" } } } }
      },
      sort: { price: "asc" }
    },
    astramentis: {
      query: { status: { option: "online" }, name: "Astramentis" },
      sort: { price: "asc" }
    }
  },

  /* section: gear | socket
     original = ของตามบิลด์ / ตัวเลือกที่ใกล้เคียงที่สุด; budget = ตัวเลือกประหยัด (null = ใช้ตัวเดียวกัน)
     presets: smart = เปิดใช้ budget ในงบประหยัดแนะนำ; ultra = เปิดใช้ในงบประหยัดสุด */
  items: [
    /* ---------- GEAR ---------- */
    {
      id: "ring2", section: "gear", group: "ring", groupTh: "Ring 2", slotTh: "แหวนวงที่ 2",
      name: "Kalandra's Touch", base: "Ring", icon: "kalandra.webp", req: 0,
      tier: "unique", source: "poe.ninja",
      original: { label: "Kalandra's Touch", price: 54.0, note: "poe.ninja 54 div · listing ล่าสุดบน trade เริ่ม ~60–62 div" },
      budget: {
        label: "Storm Eye Gold Ring (rare)", price: 0.042,
        detail: "+124 Life · +93 Mana · +23 Str · Minions deal 24% inc Damage · Minions 36% inc Crit Chance (1 chaos)",
        query: "ringBudget"
      },
      modsCore: ["Reflects opposite Ring — ก๊อปปี้สเตตัสทั้งวงของ Rune Nail (Breach Ring)", "ได้ Str / all Attributes / Life / Minion Damage ซ้ำอีกชุด"],
      modsNice: ["Mirrored — แก้ไขไม่ได้"],
      tradeoff: "ตัวเลือกที่คุ้มที่สุดของบิลด์: ใช้ rare ring อีกวงที่มี Minion Damage + Str + Life แทน ประหยัด ~53.9 div โดยเสียสเตตัสซ้ำเพียงบางส่วน",
      presets: { smart: true, ultra: true }
    },
    {
      id: "body", section: "gear", group: "body", groupTh: "Body Armour", slotTh: "เสื้อเกราะ",
      name: "The Fallen Formation", base: "Lamellar Mail", icon: "fallen-formation.webp", req: 54,
      tier: "unique", source: "poe.ninja",
      original: { label: "The Fallen Formation", price: 17.0, note: "poe.ninja 17 div · 642 listings" },
      budget: {
        label: "Kraken Shell Conqueror Plate (rare)", price: 0.042,
        detail: "100% inc Armour · +189 max Life · +55 Spirit · 35% reduced Attribute Requirements (1 chaos)",
        query: "chestBudget"
      },
      modsCore: ["+60 Spirit — จำเป็นต่อการ reserve skill", "Allies in your Presence gain added Attack Damage = 10–15% ของดาเมจอาวุธมือหลัก", "Allies in your Presence gain 15–25% ของ Armour และ Evasion จาก armour items", "Allies in Presence regen Life 2–4% และ Mana 2–4% ต่อวินาที", "+10–20 Str & Dex · 90–125% inc Armour & Evasion"],
      modsNice: ["8–12 Life regen/sec", "Implicit: 15–20% inc Cooldown Recovery Rate"],
      tradeoff: "⚠️ ตัวเลือก 1 chaos เก็บได้แค่ +Spirit / Armour / Life — เสีย mod แชร์ Armour, Evasion และดาเมจให้ Allies ทั้งหมด (Squire ดาเมจตกหนัก) ใช้เป็นตัวผ่านงบเท่านั้น ถ้าจะเล่นจริงแนะนำเก็บ Fallen Formation",
      presets: { smart: false, ultra: true }
    },
    {
      id: "helmet", section: "gear", group: "helmet", groupTh: "Helmet", slotTh: "หมวก",
      name: "The Hallowed Monarch", base: "Lavish Crown", icon: "hallowed-monarch.webp", req: 54,
      tier: "unique", source: "poe.ninja",
      original: { label: "The Hallowed Monarch", price: 1.28, note: "poe.ninja 1.28 div · 1,123 listings" },
      budget: null,
      modsCore: ["Grants Skill: Level 18 Holyflame Link", "On Killing a Rare monster, a random Linked Minion gains its Modifiers for 60 seconds", "2 Augment Sockets (ใส่ Perfect Robust Rune ×2)", "+(10–15) to all Attributes · +(10–15)% to all Elemental Resistances"],
      modsNice: ["(150–200)% increased Armour and Energy Shield", "50% increased Light Radius"],
      tradeoff: "ของบังคับของบิลด์ — ไม่มีตัวแทนที่ให้ Holyflame Link + Linked Minion mods และราคาไม่แพงอยู่แล้ว (1.28 div) ใช้เหมือนกันทั้งสองงบ"
    },
    {
      id: "amulet", section: "gear", group: "amulet", groupTh: "Amulet", slotTh: "สร้อยคอ",
      name: "Astramentis", base: "Stellar Amulet", icon: "astramentis.webp", req: 24,
      tier: "unique", source: "poe.ninja",
      original: { label: "Astramentis", price: 0.7151, note: "poe.ninja 0.7151 div · 1,859 listings" },
      budget: null,
      modsCore: ["+(50–97) to all Attributes · implicit +(5–7) to all Attributes", "Sturdy Ally (passive): Companions gain your Strength → Astramentis คือแหล่ง Str หลักของ Squire", "โน้ต: Enveloping Presence anoint แยกอยู่ในหัวข้อวัสดุสิ้นเปลืองด้านล่าง"],
      modsNice: ["−4 Physical Damage taken from Attack Hits", "Adaptive Catalyst 20% quality (อยู่ในรายการ Catalyst)"],
      tradeoff: "ถูกมากเมื่อเทียบกับ stat ที่ให้ เก็บไว้ทั้งสองงบ (ถ้าตัด anoint ออกจะประหยัดเพิ่ม 1.73 div)"
    },
    {
      id: "ring1", section: "gear", group: "ring1", groupTh: "Ring 1", slotTh: "แหวนวงที่ 1",
      name: "Rune Nail", base: "Breach Ring (rare)", icon: "breach-ring.webp", req: 52,
      tier: "rare", source: "trade",
      original: { label: "Onslaught Twirl Breach Ring (ใกล้เคียงสุด)", price: 0.229, note: "+89 Life · +30 Str · Minions deal 24% inc Damage · Minions +25% to all Elemental Resistances — 0.229 div (67 ex)" },
      budget: {
        label: "Empyrean Spiral Iron Ring (rare)", price: 0.042,
        detail: "+86 Life · +13 to all Attributes · +22 Str · Minions deal 27% inc Damage · Minions 26% inc Crit Chance (1 chaos)",
        query: "ringBudget"
      },
      modsCore: ["Prefix (fractured): Minions deal 25–27% increased Damage", "+120–139 to maximum Life", "+28–30 to Strength", "+11–13 to all Attributes", "Adaptive Catalyst 60% quality (Breach Ring +20% to Maximum Quality)"],
      modsNice: ["Suffix (desecrated): +13–17% to Cold and Chaos Resistances", "Breach Ring base"],
      tradeoff: "ตัวเลือก 1 chaos ให้ minion damage + Str + all Attributes + Life ครบเกือบทั้งหมด เสียแค่ฐาน Breach Ring, cold/chaos res และ quality",
      presets: { smart: true, ultra: true }
    },
    {
      id: "weapon2", section: "gear", group: "weapon2", groupTh: "Weapon 2 (Sceptre)", slotTh: "คทา",
      name: "Glyph Cry", base: "Shrine Sceptre (rare)", icon: "shrine-sceptre.webp", req: 50,
      tier: "rare", source: "trade",
      original: { label: "Foe Crusher Shrine Sceptre (ใกล้เคียงสุด)", price: 1.0, note: "3 ธาตุ 14–23 Fire / 15–23 Cold / 1–46 Lightning · 71% inc Presence AoE · 18% inc Mana Regen — 1 div" },
      budget: {
        label: "Eagle Chant Clasped Sceptre (rare)", price: 0.014,
        detail: "3 ธาตุ 19–30 Fire / 15–24 Cold / 1–33 Lightning · Minions have 45% inc maximum Life · Spirit 100 (4 exalted)",
        query: "sceptreBudget"
      },
      modsCore: ["3 Prefix: Allies in your Presence deal # to # added Attack Fire / Cold / Lightning Damage", "Sceptre base → +100 Spirit (ทุกฐาน Sceptre ใน 1.0)", "Rune: Idol of the Martyr (อยู่ในหัวข้อวัสดุสิ้นเปลือง)", "Grants Skill: Level 18 Purity of Lightning (มาจาก rune Idol of the Martyr)"],
      modsNice: ["(66–80)% increased Presence Area of Effect", "Aura Skills have (15–20)% increased Magnitudes (crafted)", "(60–69)% increased Mana Regeneration Rate"],
      tradeoff: "ตัวเลือก 4 exalted ได้ครบ 3 ธาตุ + minion life แต่เสีย Presence AoE 71% และ Aura Magnitudes — งบประหยัดแนะนำเลยใช้ตัว 1 div (Foe Crusher) ที่เก็บ Presence AoE ไว้ดีกว่า",
      presets: { smart: false, ultra: true }
    },
    {
      id: "weapon1", section: "gear", group: "weapon", groupTh: "Weapons (Greentusk ×2)", slotTh: "อาวุธคู่",
      name: "Greentusk ×2", base: "Sanctuary Sword", icon: "greentusk.webp", req: 10,
      tier: "unique", source: "poe.ninja",
      original: { label: "Greentusk ×2", price: 0.07852, note: "0.03926 div/เล่ม × 2 (poe.ninja · 10,000 listings)" },
      budget: null,
      modsCore: ["Engage applies Parried on Hit while in Off-hand", "Hits do not remove the Parried Debuff while in your Main Hand", "All Hits count as Consuming the Parried Debuff while in your Main Hand", "ใช้ 2 เล่ม: Main Hand + Off-hand (Weapon 2 Swap)"],
      modsNice: ["Adds (8–12) to (14–20) Physical Damage", "(10–15)% increased Attack Speed", "+(10–20) to Dexterity", "Implicit: Parried lasts +(1–2) seconds"],
      tradeoff: "ถูกมาก (~0.04 div/เล่ม) — เก็บทั้งสองงบ เล่มที่สองใส่ Opiloti's Soul Core of Assault (ดูด้านล่าง)"
    },
    {
      id: "gloves", section: "gear", group: "gloves", groupTh: "Gloves", slotTh: "ถุงมือ",
      name: "Onslaught Fingers", base: "Vaal Mitts (rare)", icon: "vaal-mitts.webp", req: 75,
      tier: "rare", source: "trade",
      original: { label: "Horror Claw Vaal Gloves (ใกล้เคียงสุด)", price: 0.623, note: "60% increased effect of Socketed Augment Items + mods อื่น — 0.623 div (15 chaos)" },
      budget: {
        label: "Carrion Fist Cultist Gauntlets (rare)", price: 0.208,
        detail: "60% increased effect of Socketed Augment Items · +35 max Life · +29% Fire Res · +37% Cold Res · Adds 14–23 Phys · +87 Mana (5 chaos)",
        query: "glovesBudget"
      },
      modsCore: ["60% increased effect of Socketed Augment Items (crafted) — บูสต์ rune ×2", "2 Augment Sockets", "+(42–49) to maximum Life", "+(28–30) to Strength · +(31–33) to Dexterity", "Armour สูง (816) จาก local armour mods"],
      modsNice: ["+(99–127) to Armour · (92–100)% increased Armour (desecrated)", "Vaal Mitts base (ไม่บังคับ — ใช้ rare gloves base อื่นได้)"],
      tradeoff: "ตัวเลือก 5 chaos มี 60% augment effect + Life + Res ครบ; เสีย Str/Dex/Armour ก้อนใหญ่ (แต่ยังได้ผลของ rune เต็มที่เหมือนกัน)",
      presets: { smart: true, ultra: true }
    },
    {
      id: "boots", section: "gear", group: "boots", groupTh: "Boots", slotTh: "รองเท้า",
      name: "Pain Pace", base: "Vaal Greaves (rare)", icon: "vaal-greaves.webp", req: 75,
      tier: "rare", source: "trade",
      original: { label: "Morbid Spur Fortress Sabatons (ใกล้เคียงสุด)", price: 1.0, note: "30% MS · +101 Life · +15 Str & Dex · +34% Fire Res · 60% augment effect · 96% inc Armour & Evasion — 1 div" },
      budget: {
        label: "Golem Spark Veteran Sabatons (rare)", price: 0.208,
        detail: "30% MS · +157 max Life · 95% inc Armour & Evasion · 60% augment effect · 25% reduced Attribute Requirements · +14% Lightning & Chaos Res (5 chaos)",
        query: "bootsBudget"
      },
      modsCore: ["60% increased effect of Socketed Augment Items (crafted)", "2 Augment Sockets", "+25% increased Movement Speed", "+(140–159) to maximum Life · +(28–30) to Strength", "Armour สูง (511+)"],
      modsNice: ["+(38–43)% of Armour also applies to Elemental Damage (desecrated) — ตัวเลือกประหยัดไม่มี mod นี้", "Vaal Greaves base"],
      tradeoff: "ตัวเลือก 5 chaos ได้ 30% MS + Life 157 + 60% augment effect (ดีกว่าเรื่อง life ด้วยซ้ำ); เสีย Str/Dex และ % Armour applies to Elemental Damage",
      presets: { smart: true, ultra: true }
    },
    {
      id: "belt", section: "gear", group: "belt", groupTh: "Belt", slotTh: "เข็มขัด",
      name: "Entropy Girdle", base: "Double Belt (rare)", icon: "double-belt.webp", req: 56,
      tier: "rare", source: "trade",
      original: { label: "Double Belt 2 charm slots + Life/Armour (ใกล้เคียง)", price: 0.042, note: "ของในบิลด์เป็น craft เพิ่ม explicit res magnitudes — ไม่มี listing ตรงตัว; ราคาอ้างอิง Double Belt 2 ช่องแบบมี life/armour 1 chaos" },
      budget: {
        label: "Rage Leash Double Belt (rare)", price: 0.003,
        detail: "+248 Armour · +158 max Life · +21 Str · 2 Charm Slots · 23% inc Charm Charges gained · 18% reduced Charm Charges used (1 exalted)",
        query: "beltBudget"
      },
      modsCore: ["Double Belt — Has 2 Charm Slots + implicit (20–30)% increased Charm Charges gained", "+(120–139) to maximum Life", "+(226–267) to Armour"],
      modsNice: ["+36–40% Fire Res · +26–30% Cold Res · +16–19% Chaos Res", "Crafted: (20–30)% increased Explicit Resistance Modifier magnitudes", "บิลด์นี้ resist ไม่ได้ cap อยู่แล้ว — res บนเข็มขัดเป็นของแถม"],
      tradeoff: "ตัวเลือก 1 exalted ได้ 2 charm slots + Life 158 + Armour 248 + Str 21 — คุ้มกว่าและใช้ได้เต็มที่ในงบประหยัด",
      presets: { smart: true, ultra: true }
    },
    {
      id: "charm1", section: "gear", group: "charm", groupTh: "Charm 1", slotTh: "ชาร์ม",
      name: "For Utopia", base: "Stone Charm", icon: "stone-charm.webp", req: 8,
      tier: "unique", source: "poe.ninja",
      original: { label: "For Utopia", price: 0.5406, note: "poe.ninja 0.5406 div · 277 listings" },
      budget: { label: "ไม่ใส่ (ข้ามได้)", price: 0, detail: "ประหยัด 0.54 div — แลกกับการไม่มี defensive ช่วงโดน Stun" },
      modsCore: ["Used when you become Stunned", "Defend with 200% of Armour during effect"],
      modsNice: ["Stone Charm base"],
      tradeoff: "ข้ามได้ถ้างบตึง — เสีย defensive ตอนโดน Stun; งบประหยัดแนะนำยังเก็บไว้ (ราคา 0.54 div)",
      presets: { smart: false, ultra: true }
    },
    {
      id: "charm2", section: "gear", group: "charm", groupTh: "Charm 2", slotTh: "ชาร์ม",
      name: "Oceanic Thawing Charm of the Practitioner", base: "Thawing Charm (magic)", icon: "thawing-charm.webp", req: 53,
      tier: "magic", source: "trade",
      original: { label: "Oceanic Thawing Charm of the Practitioner", price: 0.042, note: "ราคาประเมิน: Oceanic Thawing Charm (Recover 202 Mana) = 1 ex; suffix Practitioner (18–20% reduced Charges per use) เพิ่มเล็กน้อย" },
      budget: {
        label: "Oceanic Thawing Charm (magic)", price: 0.003,
        detail: "Used when you become Frozen · Recover 202 Mana when Used (1 exalted)",
        query: "charmThaw"
      },
      modsCore: ["Used when you become Frozen", "Recover (185–225) Mana when Used", "Suffix: (18–20)% reduced Charges per use"],
      modsNice: ["Oceanic prefix = tier สูงสุดของ Thawing Charm"],
      tradeoff: "ตัวเลือก 1 exalted แก้ Frozen + คืนมานา 202 — เสียแค่ % reduced charges (ใช้งานได้เหมือนกัน)",
      presets: { smart: true, ultra: true }
    },
    {
      id: "charm3", section: "gear", group: "charm", groupTh: "Charm 3", slotTh: "ชาร์ม",
      name: "Petaled Grounding Charm of the Perpetual", base: "Grounding Charm (magic)", icon: "grounding-charm.webp", req: 50,
      tier: "magic", source: "trade",
      original: { label: "Petaled Grounding Charm of the Perpetual", price: 0.042, note: "ราคาประเมินจาก Grounding Charm 1 ex + suffix Perpetual (55–62% increased Charges gained)" },
      budget: {
        label: "Natural Grounding Charm of the Copious (magic)", price: 0.003,
        detail: "Used when you become Shocked · Recover 271 Life when Used · 31% increased maximum Charges (1 exalted)",
        query: "charmGround"
      },
      modsCore: ["Used when you become Shocked", "Recover (134–180) Life when Used", "Suffix: (55–62)% increased Charges gained"],
      modsNice: ["Grounding Charm base"],
      tradeoff: "ตัวเลือก 1 exalted ได้ Recover Life 271 (มากกว่าเดิม) + maximum charges — แทบไม่เสียอะไรเลย",
      presets: { smart: true, ultra: true }
    },
    {
      id: "flask1", section: "gear", group: "flask", groupTh: "Flask 1", slotTh: "ขวดยา",
      name: "Substantial Ultimate Life Flask of the Constant", base: "Ultimate Life Flask (magic)", icon: "ultimate-life-flask.webp", req: 60,
      tier: "magic", source: "trade",
      original: { label: "Concentrated Ultimate Life Flask of the Perpetual", price: 0.003, note: "67% increased Amount Recovered · 62% increased Charges gained · 1 exalted (ดีกว่าของในบิลด์ด้วยซ้ำ)" },
      budget: null,
      modsCore: ["Ultimate Life Flask base (tier สูงสุด)", "(61–65)% increased Amount Recovered", "(23–30)% increased Charges gained"],
      modsNice: ["Quality 20%", "ใช้ Concentrated Ultimate Life Flask of the Perpetual (1 ex) แทนได้เลย"],
      tradeoff: "ราคา 1 exalted เท่านั้น — ไม่ต้องเปลี่ยน ใช้ตัวที่ดียิ่งกว่าเดิมได้"
    },
    {
      id: "flask2", section: "gear", group: "flask", groupTh: "Flask 2", slotTh: "ขวดยา",
      name: "Lavianga's Spirits", base: "Gargantuan Mana Flask", icon: "lavianga.webp", req: 49,
      tier: "unique", source: "poe.ninja",
      original: { label: "Lavianga's Spirits", price: 1.02, note: "poe.ninja 1.02 div · 1,190 listings" },
      budget: null,
      modsCore: ["This Flask cannot be Used but applies its Effect constantly", "(70–80)% reduced Amount Recovered", "Mana sustain แบบไม่ต้องกด"],
      modsNice: ["เป็น unique flask ที่ถูกและจำเป็นต่อ mana sustain ของบิลด์"],
      tradeoff: "เก็บไว้ทั้งสองงบ (1.02 div) — ถ้าตัดจริง ๆ จะประหยัดเพิ่มได้อีก 1 div"
    },
    {
      id: "jewel", section: "gear", group: "jewel", groupTh: "Jewel", slotTh: "จิวเวล",
      name: "Flesh Crucible", base: "Diamond (corrupted)", icon: "flesh-crucible.webp", req: 0,
      tier: "unique", source: "poe.ninja",
      original: { label: "Flesh Crucible (Conduit)", price: 0.118, note: "poe.ninja 0.118 div (corrupted, 3,412 listings)" },
      budget: null,
      modsCore: ["(10–20)% less Damage", "Conduit — แชร์ Power Charges ให้ Allies ใน Presence (เช็ค variant ก่อนซื้อ: Flesh Crucible มีหลายคีย์สโตน)"],
      modsNice: ["Corrupted unique jewel — limited to 1"],
      tradeoff: "ถูกมาก (0.118 div) — เก็บไว้ทั้งสองงบ; ระวังซื้อผิด variant เพราะราคาแต่ละคีย์สโตนต่างกัน"
    },

    /* ---------- SOCKET / CONSUMABLE ---------- */
    {
      id: "runes", section: "socket", group: "socketable", groupTh: "Runes", slotTh: "อัญมณี/enchant",
      name: "Perfect Robust Rune ×8", base: "Rune · ใส่ 8 ลูก", icon: null, req: 50,
      tier: "socketable", source: "poe.ninja",
      original: { label: "Perfect Robust Rune ×8", price: 13.52, unit: 1.69, qty: 8, note: "1.69 div/ลูก × 8 (poe.ninja)" },
      budget: { label: "Greater Robust Rune ×8", price: 0.16744, unit: 0.02093, qty: 8, detail: "+12 Str (แทน +15) · Bonded (Armour): +20 max Life, +20 max Mana เหมือน Perfect เป๊ะ · 0.02093 div/ลูก" },
      modsCore: ["ใส่: หมวก 2 · เสื้อ 2 · ถุงมือ 2 · รองเท้า 2", "Perfect: +15 Str (All Equipment) · Bonded (Armour): +20 max Life, +20 max Mana ต่อลูก", "6 ลูกบนเสื้อ/ถุงมือ/รองเท้าโดน 60% increased effect → +24 Str, +32 Life, +32 Mana ต่อลูก", "รวม Perfect: +174 Str · +232 Life · +232 Mana"],
      modsNice: ["Greater Robust Rune ให้ life/mana เท่ากันเป๊ะ ต่างแค่ +12 Str แทน +15 Str"],
      tradeoff: "⭐ คุ้มที่สุดในงบประหยัด: Greater Robust Rune รวมเสียแค่ ~35 Str (จาก 875) แต่ Life/Mana เท่าเดิม และถูกกว่า ~80 เท่า (ประหยัด 13.35 div)",
      presets: { smart: true, ultra: true }
    },
    {
      id: "idol", section: "socket", group: "socketable", groupTh: "Idol", slotTh: "ไอดอล",
      name: "Idol of the Martyr", base: "Idol · ใส่ใน Sceptre", icon: null, req: 0,
      tier: "socketable", source: "poe.ninja",
      original: { label: "Idol of the Martyr", price: 0.175, note: "poe.ninja 0.175 div (Idols exchange)" },
      budget: null,
      modsCore: ["Allies in your Presence Regenerate 3% of your Maximum Life per second", "Aura Skills have 25% increased Magnitudes", "Grants Skill: Level 18 Purity of Lightning", "Bonded: 25% reduced Life Regeneration rate · 40% reduced Presence Area of Effect"],
      modsNice: ["เป็นแหล่ง life regen หลักให้ Squire และ aura magnitude ของ sceptre"],
      tradeoff: "ราคา 0.175 div — เก็บไว้ทั้งสองงบ (ห้ามลืมใส่ เพราะ Purity of Lightning + regen มาจากไอดอลนี้)"
    },
    {
      id: "soulcore", section: "socket", group: "socketable", groupTh: "Soul Core", slotTh: "โซลคอร์",
      name: "Opiloti's Soul Core of Assault", base: "Soul Core · ใส่ใน Greentusk เล่ม 2", icon: null, req: 0,
      tier: "socketable", source: "poe.ninja",
      original: { label: "Opiloti's Soul Core of Assault", price: 4.85, note: "poe.ninja 4.85 div (SoulCores exchange)" },
      budget: { label: "ไม่ใส่ / ใส่ Soul Core ถูก ๆ (~0.003 div)", price: 0, detail: "ข้ามได้เลย — เสียโอกาสได้ Frenzy Charge เพิ่ม" },
      modsCore: ["50% chance when you gain a Frenzy Charge to gain an additional Frenzy Charge"],
      modsNice: ["⚠️ ระวัง: Soul Core of Opiloti (0.047 div) คนละตัว — ให้ Bleed magnitude / Pin duration ไม่ใช่ Frenzy charge"],
      tradeoff: "ข้ามได้ในงบประหยัด — เสีย Frenzy charge เพิ่มบางครั้ง (ลดดาเมจ/ความเร็ว Squire เล็กน้อย) ประหยัด 4.85 div",
      presets: { smart: true, ultra: true }
    },
    {
      id: "catalysts", section: "socket", group: "socketable", groupTh: "Catalyst", slotTh: "คาตาลิสต์",
      name: "Adaptive Catalyst ×16", base: "Breach Catalyst · เพิ่ม Quality", icon: null, req: 0,
      tier: "socketable", source: "poe.ninja",
      original: { label: "Adaptive Catalyst ×16 (ประเมิน)", price: 0.57136, unit: 0.03571, qty: 16, note: "0.03571 div/ลูก × 16 (Breach Ring 60% + Astramentis 20%)" },
      budget: { label: "ไม่ใช้ (ข้ามได้)", price: 0, detail: "ประหยัด ~0.57 div — เสีย quality bonus เล็กน้อย" },
      modsCore: ["Adaptive Catalyst เพิ่ม quality ให้ mod กลุ่ม Attribute / Resistance", "Breach Ring 60% quality (~12 ลูก) + Astramentis 20% quality (~4 ลูก)"],
      modsNice: ["จำนวนลูกเป็นค่าประเมินจาก CatalystQuality ใน PoB"],
      tradeoff: "ข้ามได้ในงบประหยัด — ประหยัด ~0.57 div เสียเพียง attribute/resistance จาก quality",
      presets: { smart: true, ultra: true }
    },
    {
      id: "anoint", section: "socket", group: "socketable", groupTh: "Anoint", slotTh: "ออยล์",
      name: "Enveloping Presence (Anoint)", base: "2× Concentrated Liquid Fear + 1× Diluted Liquid Greed", icon: null, req: 0,
      tier: "socketable", source: "poe.ninja",
      original: { label: "Enveloping Presence — 2× Concentrated Liquid Fear + 1× Diluted Liquid Greed", price: 1.73132, note: "0.8616 × 2 + 0.008122 = 1.7313 div (Delirium exchange)" },
      budget: { label: "ไม่ anoint (ข้ามได้)", price: 0, detail: "ประหยัด 1.73 div — เสีย Presence AoE 30% + Aura Magnitude 6%" },
      modsCore: ["30% increased Presence Area of Effect", "Aura Skills have 6% increased Magnitudes", "Instill ที่ Astramentis (Allocates Enveloping Presence)"],
      modsNice: ["เป็น notable บน tree (Presence cluster) — anoint ช่วยให้ไม่ต้องเดินไปเอา"],
      tradeoff: "ข้ามได้ในงบประหยัด — เสีย Presence AoE 30% + Aura Magnitude 6% (รัศมี Presence แคบลง) แต่ประหยัด 1.73 div; ถ้าอยากได้ Presence คุ้มกว่าให้เก็บ sceptre 1 div ที่มี Presence 71%",
      presets: { smart: true, ultra: true }
    }
  ],

  presets: {
    full: { label: "จัดเต็มตามบิลด์", tag: "Full build", toggles: {} },
    smart: {
      label: "งบประหยัด (แนะนำ)", tag: "Best value",
      toggles: {
        ring2: true, ring1: true, gloves: true, boots: true, belt: true,
        charm2: true, charm3: true, runes: true, soulcore: true, catalysts: true, anoint: true
      }
    },
    ultra: {
      label: "ประหยัดสุด (แลกกลไกหลัก)", tag: "Ultra budget",
      toggles: {
        ring2: true, ring1: true, gloves: true, boots: true, belt: true,
        charm2: true, charm3: true, runes: true, soulcore: true, catalysts: true, anoint: true,
        body: true, weapon2: true, charm1: true
      }
    }
  }
};
