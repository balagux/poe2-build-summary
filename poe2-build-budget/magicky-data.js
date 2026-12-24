/* MagickyDuelist (ItsMagicky#3673) — Conquerors of Wraeclast — snapshot 24 ธ.ค. 2026
   งบ 160 divine plan + ราคาอ้างอิง poe.ninja / official PoE2 trade */
window.MAGICKY = {
  meta: {
    account: "ItsMagicky#3673",
    name: "MagickyDuelist",
    title: "Knight Lv.96 — Presence / Squire / Block / MF",
    className: "Duelist · Knight",
    level: 96,
    league: "Conquerors of Wraeclast",
    leagueSlug: "conquerorsofwraeclast",
    profileUrl: "https://poe.ninja/poe2/profile/ItsMagicky-3673/conquerorsofwraeclast/character/MagickyDuelist",
    snapshot: "24 ธ.ค. 2026",
    rates: { divine: 1, chaos: 24.09, exalted: 292 },
    ratesLabel: "1 Divine = 24.09 Chaos = 292 Exalted",
    budget: 160,
    stats: [
      { label: "Life", value: "2,730" },
      { label: "Energy Shield", value: "258" },
      { label: "Runic Ward", value: "118" },
      { label: "Mana", value: "817" },
      { label: "Spirit", value: "336" },
      { label: "Armour", value: "22,578" },
      { label: "Block", value: "70%" },
      { label: "Damage Reduction", value: "82% / 75%" },
      { label: "EHP", value: "35k" },
      { label: "Movement Speed", value: "180%" },
      { label: "Item Rarity", value: "162%" },
      { label: "STR / DEX / INT", value: "433 / 142 / 149" }
    ],
    keystones: ["Emergency Aid", "Iron Reflexes", "Bannerlord of the Kalguur", "Crusade of Justice", "Esteemed Mentor", "Righteous Bastion"],
    mainSkills: "Squire (Shroud / Blade of Night) · Kalguuran Standard · Frost Bomb · Tornado · Overwhelming Presence · Elemental Weakness",
    pobNote: "PoB ใช้ tree + สกิลชุดเดิมของ MagickyDuelist (Knight Lv.96) และสลับเฉพาะไอเทมหลักที่อยู่ในงบ 160 (Belt / Charm 3 / Amulet / Sceptre / Gloves / Boots) — Squire gear ทั้ง 6 ชิ้นอยู่ใน Notes ของ PoB และในหน้านี้"
  },

  /* ราคาของจริง/ของเทียบEquip (divine) */
  plan: [
    { group: "A", groupTh: "Core Uniques — ของหลักที่ห้ามตัด", note: "ราคา poe.ninja ทั้งหมด; ยกเว้น Mageblood (394) และ Rite of Passage (169) ที่ถูกแทน", rows: [
      { slot: "Ring 2", name: "Kalandra's Touch", base: "Ring", price: 54.0, icon: "kalandra.webp", tag: "keep", why: "ก๊อปปี้สเตตัสทั้งวงของ Dire Band (rare ring) — หัวใจของ minion stats + rarity", from: "Kalandra's Touch", fromPrice: 54.0, query: "uniqueKalandra" },
      { slot: "Body Armour", name: "The Fallen Formation", base: "Lamellar Mail", price: 17.0, icon: "fallen-formation.webp", tag: "keep", why: "+60 Spirit, Allies gain 16% ของ Armour/Evasion, allies regen, +20 Str/Dex", from: "The Fallen Formation", fromPrice: 17.0 },
      { slot: "Helmet", name: "The Hallowed Monarch", base: "Lavish Crown", price: 1.28, icon: "hallowed-monarch.webp", tag: "keep", why: "Lv.18 Holyflame Link + Linked Minion รับ mod ของ Rare ที่ฆ่า; corrupted 2 sockets (Legacy of Greymake + Tacati)", from: "The Hallowed Monarch", fromPrice: 1.28 },
      { slot: "Shield (Weapon 2 Swap)", name: "Svalinn", base: "Crucible Tower Shield", price: 0.311, icon: "magicky/items-svalinn.png", tag: "keep", why: "Block chance is Lucky + Lv.19 Cast on Block + Raise Shield; 2 Ox Idol = +30% block chance, Bonded 30% unlucky damage", from: "Svalinn", fromPrice: 0.311 },
      { slot: "Squire Helmet", name: "Crown of Eyes", base: "Vermeil Circlet", price: 0.205, icon: "magicky/squire-crown-of-eyes.png", tag: "keep", why: "Spell damage modifiers apply to Attacks; +15 all Attributes; 1 Perfect Robust Rune + Bear Idol (10% AoE)", from: "Crown of Eyes", fromPrice: 0.205 },
      { slot: "Squire Body", name: "Irongrasp", base: "Knight Armour", price: 0.5442, icon: "magicky/squire-irongrasp.png", tag: "keep", why: "+120 Strength, Iron Grip, Iron Will, 112% armour/evasion; 2 Perfect Robust Rune = +30 Str + bonded 40 life/mana", from: "Irongrasp", fromPrice: 0.5442 },
      { slot: "Charm 1", name: "For Utopia", base: "Stone Charm", price: 0.5406, icon: "stone-charm.webp", tag: "keep", why: "Used when Stunned — Defend with 200% of Armour during effect", from: "For Utopia", fromPrice: 0.5406 },
      { slot: "Charm 2", name: "Nascent Hope", base: "Thawing Charm", price: 0.1171, icon: "magicky/nascent-hope.png", tag: "keep", why: "Used when Frozen — 22% chance gain charge on kill, ES Recharge starts on use (ไม่ต้องเสีย 169 div กับ Rite of Passage)", from: "Nascent Hope", fromPrice: 0.1171 },
      { slot: "Flask 2", name: "Lavianga's Spirits", base: "Gargantuan Mana Flask", price: 1.02, icon: "lavianga.webp", tag: "keep", why: "Mana flask แบบconstant effect — mana sustain หลัก", from: "Lavianga's Spirits", fromPrice: 1.02 },
      { slot: "Jewel (Tree)", name: "From Nothing", base: "Diamond (corrupted)", price: 0.03935, icon: "magicky/from-nothing.png", tag: "keep", why: "Allocate passives around Blackflame Covenant without pathing — เปิด clique ของ passive minion", from: "From Nothing", fromPrice: 0.03935 },
      { slot: "Weapon ×2", name: "Greentusk ×2", base: "Sanctuary Sword", price: 0.07852, icon: "greentusk.webp", tag: "keep", why: "Parry engine; corrupted + 2× Soul Core of Azcapa ต่อเล่ม = +30 Spirit ต่อเล่ม", from: "Greentusk ×2", fromPrice: 0.07852 }
    ]},

    { group: "B", groupTh: "Augments & Runes — ซ็อกเก็ต/Object", note: "ราคา poe.ninja exchange; Ulaman's Gaze (45 div) ถูกแทนด้วย Soul Core of Tacati, Legacy of Greymake (ไม่มีราคาตลาด) ใช้ Greater Robust Rune แทน", rows: [
      { slot: "Runes ×5", name: "Perfect Robust Rune ×5", base: "Rune", price: 8.45, unit: 1.69, qty: 5, tag: "keep", why: "Crown of Eyes ×1, Irongrasp ×2, Dire Goad ×2 — +15 Str ต่อลูก (+24 Str บน Dire Goad เพราะ 60% augment effect)", from: "Perfect Robust Rune ×5", fromPrice: 8.45 },
      { slot: "Greentusk ×2", name: "Soul Core of Azcapa ×4", base: "Soul Core", price: 7.6, unit: 1.9, qty: 4, tag: "keep", why: "+15 Spirit ต่อลูกบน Martial Weapon — รวม +60 Spirit (จำเป็นต่อ reservation ในงบนี้)", from: "Soul Core of Azcapa ×4", fromPrice: 7.6 },
      { slot: "Various", name: "Soul Core of Tacati ×3", base: "Soul Core", price: 0.8808, unit: 0.2936, qty: 3, tag: "keep", why: "+13% Chaos Res บน Armour (Helmet / Body / Boots)", from: "Soul Core of Tacati ×3", fromPrice: 0.8808 },
      { slot: "Woe Song", name: "Jiquani's Soul Core of Severing", base: "Soul Core", price: 9.0, tag: "keep", why: "+1 to Level of all Strike Skill Gems — อัปเกรดตัวสุดท้ายของงบ (ถ้าต้องการประหยัด ตัดออกก่อนได้ 9 div)", from: "Jiquani's Soul Core of Severing", fromPrice: 9.0 },
      { slot: "Body Armour", name: "Soul Core of Jiquani", base: "Soul Core", price: 0.7979, tag: "keep", why: "5% increased maximum Life (Body Armour)", from: "Soul Core of Jiquani", fromPrice: 0.7979 },
      { slot: "Gloves", name: "Cadigan's Epiphany", base: "Rune", price: 0.4238, tag: "keep", why: "Destroys all Augment Sockets on the item to create a Jewel Socket — ทำให้ gloves ใส่ Eagle Ornament ได้", from: "Cadigan's Epiphany", fromPrice: 0.4238 },
      { slot: "Boots", name: "Uhtred's Sidereus", base: "Rune", price: 0.2507, tag: "keep", why: "Can roll Chronomancy modifiers + Bonded 10% Cooldown Recovery + 13% Chaos Res", from: "Uhtred's Sidereus", fromPrice: 0.2507 },
      { slot: "Sceptre", name: "Idol of the Martyr", base: "Idol", price: 0.175, tag: "keep", why: "Sceptre: 40% reduced Presence AoE, Aura Skills 25% inc Magnitudes, Allies regen 3% life/sec, 25% reduced Life Regen", from: "Idol of the Martyr", fromPrice: 0.175 },
      { slot: "Shield", name: "Ox Idol ×2", base: "Idol", price: 0.07396, unit: 0.03698, qty: 2, tag: "keep", why: "Shields: 15% increased Block chance ต่อลูก (+30%) + Bonded 30% unlucky damage", from: "Ox Idol ×2", fromPrice: 0.07396 },
      { slot: "Woe Song", name: "Saqawal's Rune of the Sky", base: "Rune", price: 0.06809, tag: "keep", why: "Martial Weapon: Gain 5% of Damage as Extra Damage of all Elements", from: "Saqawal's Rune of the Sky", fromPrice: 0.06809 },
      { slot: "Behemoth Scratch", name: "Idol of the Sycophant", base: "Idol", price: 0.068, tag: "keep", why: "Martial Weapon: Gain 20% of Damage as Extra random Element, -20% all res; Bonded +20% extra Chaos", from: "Idol of the Sycophant", fromPrice: 0.068 },
      { slot: "Body Armour", name: "The Greatwolf's Rune of Willpower", base: "Rune", price: 0.04784, tag: "keep", why: "Body Armours: 15% of Damage is taken from Mana before Life", from: "The Greatwolf's Rune of Willpower", fromPrice: 0.04784 },
      { slot: "Squire Helmet", name: "Bear Idol", base: "Idol", price: 0.0216, tag: "keep", why: "Helmets: 10% increased Area of Effect; Sceptres: Allies in Presence deal 12–18 added Phys", from: "Bear Idol", fromPrice: 0.0216 },
      { slot: "Squire Gloves", name: "Boar Idol", base: "Idol", price: 0.01453, tag: "keep", why: "Gloves: Gain 1 Rage on Melee Hit", from: "Boar Idol", fromPrice: 0.01453 },
      { slot: "Squire Helmet", name: "Greater Robust Rune (Helmet)", base: "Rune", price: 0.02093, tag: "swap", from: "Legacy of Greymake (ไม่มีราคาตลาด)", fromPrice: null, why: "Helmet: +12 Str, Bonded (Armour): +20 max Life / +20 max Mana — แทน Legacy of Greymake (+50 all Attributes) ที่ไม่มีราคาตลาด/หายาก", tradeWhy: "Legacy of Greymake เป็น augment หายาก (ไม่พบใน trade/poe.ninja) — ใช้ Greater Robust Rune 0.021 div แทน; เสีย all Attributes 50 (Str/Dex/Int) แต่ได้ bonded life/mana เพิ่ม" },
      { slot: "Squire Gloves", name: "Soul Core of Tacati (Gloves)", base: "Soul Core", price: 0.2936, tag: "swap", from: "Ulaman's Gaze", fromPrice: 45.0, why: "Armour: +13% Chaos Resistance — แทน Ulaman's Gaze ในงบ 160", tradeWhy: "Ulaman's Gaze ราคา 45 div (listing เดียวบน trade): Gloves: Crit chance is Lucky against Parried enemies — เป็น DPS boost แต่ไม่คุ้มในงบ 160; ใช้ Soul Core of Tacati (+13% chaos res) แทน ประหยัด ~44.7 div", query: "ulaman" }
    ]},

    { group: "C", groupTh: "Main Rares & Flask — สลับของหรูเป็นของคุ้ม", note: "ราคาจาก listing จริงใน trade (24 ธ.ค. 2026) ยกเว้น Ring ที่เป็นวงเงินสำรอง", rows: [
      { slot: "Weapon 1 Swap (Sceptre)", name: "Rapture Ram", base: "Rattling Sceptre (rare)", price: 5.0, icon: "shrine-sceptre.webp", tag: "swap", from: "Doom Blow (Rattling Sceptre) — ประเมิน", fromPrice: 30.0, why: "69% inc Spirit (169 Spirit) · Allies in Presence deal 85% inc Damage · +16% all Elemental Res to Allies · Allies regen 28.5 life/sec · 58% inc Presence AoE · + Idol of the Martyr (ในกลุ่ม B)", tradeWhy: "เทียบ Doom Blow: 176 Spirit, 73% Presence, 15% aspd Allies, 34% crit Allies — ต่างเล็กน้อยแต่ถูกกว่า ~25 div (หรือประหยัดสุดใช้ Woe Star 0.62 div = 55% Spirit, 72% Presence, 71% AoE)", query: "sceptre" },
      { slot: "Ring 1", name: "Rare Minion Gold Ring (Dire Band-like)", base: "Gold Ring (rare)", price: 5.0, icon: "magicky/items-dire-band.png", tag: "swap", from: "Dire Band (Gold Ring GG) — ประเมิน", fromPrice: 40.0, why: "วงเงิน 5 div สำหรับ Gold Ring สาย minion: Minions deal 24%+ inc Damage · 7%+ Attack/Cast Speed · Minions 40%+ Crit Chance · +all res — Kalandra's Touch จะก๊อปทั้งวง (listing จริงที่เห็น: Gale Knot 0.017 div, Miracle Twirl 0.208 div, Demon Loop 1 div)", tradeWhy: "ต้นฉบับมี fractured 20% max quality + deserated minion dmg + allres + crit + catalyst 40%; ตัวเลือกในงบเริ่ม 0.017–1 div สำหรับ minion dmg + attack speed — วงเงิน 5 div ไว้เผื่อตัวเลือกที่ crit chance/allres ครบ; ถ้าซื้อถูกกว่านี้เอาเงินไปลง jewels", query: "ringSpeed" },
      { slot: "Gloves", name: "Bramble Vise", base: "Vaal Mitts (rare)", price: 0.415, icon: "vaal-mitts.webp", tag: "swap", from: "Brimstone Touch — ประเมิน", fromPrice: 15.0, why: "96% increased Armour · +172 max Life · +34% of Armour also applies to Elemental Damage · Gain 65 Life per enemy killed · + Cadigan's Epiphany (กลุ่ม B) + Eagle Ornament jewel (กลุ่ม D)", tradeWhy: "เสีย fractured flat Armour ~187, Cold Res 36–40%, Rarity 18% — แต่ได้ life 172 สูงกว่า และ still 34% armour→elemental", query: "gloves" },
      { slot: "Boots", name: "Blight Spark", base: "Vaal Greaves (rare)", price: 1.0, icon: "vaal-greaves.webp", tag: "swap", from: "Damnation Sole — ประเมิน", fromPrice: 10.0, why: "30% increased Movement Speed · +147 max Life · +38% Fire Res · 25% reduced Attribute Requirements · 53% reduced Chill Duration · + Uhtred's Sidereus + Tacati (กลุ่ม B)", tradeWhy: "เสีย Lightning Res 34% (ชดเชยด้วย Entropy Choker +31% Lightning) และ 23% sprint speed, fractured immune to chill", query: "boots" },
      { slot: "Amulet", name: "Entropy Choker", base: "Gold Amulet (rare)", price: 0.125, icon: "magicky/items-ghoul-heart.png", tag: "swap", from: "Ghoul Heart + Gigantic Following anoint — ประเมิน", fromPrice: 23.411, why: "40% inc Armour · 47% inc max ES · +124 max Life · +17 all Attributes · +40% Fire Res · +31% Lightning Res · implicit 14% Rarity — ไม่ anoint", tradeWhy: "ประหยัด Gigantic Following 8.41 div (Concentrated Liquid Isolation 8.38 div) — เป็น anoint เพื่อความเท่/ขยาย minion ไม่ใช่ดาเมจ; เสีย fractured 18% explicit rarity + 16% Aura Magnitude + 10% Str craft", query: "amulet" },
      { slot: "Belt", name: "Rage Leash", base: "Double Belt (rare)", price: 0.003, icon: "double-belt.webp", tag: "swap", from: "Mageblood", fromPrice: 394.0, why: "Has 2 Charm Slots · 23% inc Charm Charges gained · +248 Armour · +158 max Life · +21 Str · 8.6 Life Regen · 18% reduced Charm Charges used · Flasks gain 0.48 charges/sec — 1 exalted", tradeWhy: "★ ประหยัด 394 div: Mageblood ให้ Legacy ของ Basalt/Quicksilver/Gold×2 + flask recovery instant — แพงเกินงบ; Rage Leash ให้ defensive stats + 2 charm slots ครบในราคา 1 ex", query: "belt" },
      { slot: "Charm 3", name: "Natural Grounding Charm of the Copious", base: "Grounding Charm (magic)", price: 0.003, icon: "grounding-charm.webp", tag: "swap", from: "Rite of Passage", fromPrice: 169.0, why: "Used when Shocked · Recover 271 Life when Used · 31% increased maximum Charges — 1 exalted", tradeWhy: "★ ประหยัด 169 div: เสียเฉพาะ Spirit of the Ox possession ตอนฆ่า Rare/Unique (buff ชั่วคราว 20 วิ) — ไม่ใช่กลไกหลักของบิลด์", query: "charmGround" },
      { slot: "Flask 1", name: "Hearty Ultimate Life Flask of the Brewer", base: "Ultimate Life Flask (magic)", price: 0.01, icon: "ultimate-life-flask.webp", tag: "keep", from: "Hearty Ultimate Life Flask of the Brewer", fromPrice: 0.01, why: "53% increased Recovery rate · 27% reduced Charges per use (ตรงตามต้นฉบับ 3 exalted)", query: "flask" }
    ]},

    { group: "D", groupTh: "Rare Jewels ×5 — Minion Crit Engine", note: "ราคาประเมินจากต้นทุนคราฟต์/ของเทียบ; ไม่มี listing ตรง ๆ ที่มี Suffix Effect + Crit Multi + Attack Speed ครบ", rows: [
      { slot: "Jewels (Tree + Gloves)", name: "Rare Minion Sapphire Jewels ×5", base: "Sapphire (rare)", price: 35.0, qty: 5, unit: 7.0, icon: "magicky/eagle-eye.png", tag: "estimate", from: "Eagle Eye / Cataclysm Solace / Phoenix Scar / Blight Glimmer / Eagle Ornament — ประเมิน", fromPrice: 35.0, why: "5 ดวง: prefix Fragment Skills +13% dmg หรือ Triggered Spells +12% dmg (Cataclysm: desecrated Minions deal 14% dmg) · suffix Minions +4–7% Attack/Cast Speed · Minions +32–40% Critical Damage Bonus · crafted 40–57% increased Effect of Suffixes", tradeWhy: "วงเงิน 7 div/ดวง — listing เทียบ: Pandemonium Joy 0.415 div (minion 4% speed, 22% crit dmg, ไม่มี suffix effect) / Hypnotic Breath 15 div (10% minion dmg, 13% fragment dmg, 4% speed, 24% crit dmg) — ตัว GG ที่มี suffix effect 40–57% ต้องคราฟต์/หาของเฉพาะ", query: "jewel" }
    ]},

    { group: "E", groupTh: "Squire Gear — เพื่อนร่วมทีมตัวจริง", note: "Squire ไม่ถูก export ใน PoB code — ต้องซื้อแยกตามนี้", rows: [
      { slot: "Squire Weapon 1", name: "Glyph Needle", base: "Hexed Blade (rare)", price: 3.0, icon: "magicky/squire-woe-song.png", tag: "swap", from: "Woe Song — ประเมิน", fromPrice: 60.0, why: "+4 to Level of all Melee Skills · 23% increased Attack Speed · Adds 67–103 Cold · Adds 4–69 Lightning · 41% inc Physical · 7% mana leech · + Saqawal's Sky + Jiquani's Severing (กลุ่ม B)", tradeWhy: "★ ราคา 3 div (listing จริง): +4 melee + 23% aspd ครบ — ต้นฉบับ Woe Song ยังมี Fire 84–118, Cold 77–116, fractured 25% aspd, desecrated 7–192 Lightning, crit 62% (แรงกว่า ~20–30% แต่แพงกว่า ~20 เท่า)", query: "dagger" },
      { slot: "Squire Weapon 2", name: "+4 Melee Hexed Blade (second)", base: "Hexed Blade (rare)", price: 3.0, icon: "magicky/squire-behemoth-scratch.png", tag: "estimate", from: "Behemoth Scratch — ประเมิน", fromPrice: 50.0, why: "+4 to Level of all Melee Skills · เพิ่ม Elemental Damage สูง · Attack Speed 20%+ · + Idol of the Sycophant (กลุ่ม B)", tradeWhy: "วงเงิน 3 div (เท่าราคา Glyph Needle) — ค้นหา Hexed Blade +4 melee เพิ่มอีกเล่ม; ต้นฉบับ Behemoth Scratch มี fractured 90% inc Elemental Damage with Attacks + Fire 77–119 + Lightning 5–195 + deserated crit 26% (แรงกว่าแต่แพงกว่ามาก)", query: "dagger" },
      { slot: "Squire Gloves", name: "Loath Caress", base: "Ancient Cuffs (rare)", price: 3.0, icon: "magicky/squire-gloom-hand.png", tag: "swap", from: "Gloom Hand — ประเมิน", fromPrice: 10.0, why: "94% increased Armour and Energy Shield · +129 max Life · +2 to Level of all Melee Skills · +30 Strength · + Boar Idol + Ulaman's Gaze", tradeWhy: "listing เดียวที่มี +2 melee + life — ต้นฉบับ Gloom Hand มี Adds 24–33 Fire, 1–40 Lightning, fractured crit 25%, life 139 desecrated (+2 melee เหมือนกัน)", query: "sqGloves" },
      { slot: "Squire Boots", name: "Eagle Spark", base: "Monument Greaves (rare)", price: 0.007, icon: "magicky/squire-dire-goad.png", tag: "swap", from: "Dire Goad — ประเมิน", fromPrice: 2.0, why: "25% MS · +165 Armour · +26 Str · +32% Fire Res (2 exalted) · + Perfect Robust Rune ×2 (ในกลุ่ม B — bonded +64 life/mana, +24 Str หลัง 60% boost)", tradeWhy: "เทียบ Dire Goad: 30% MS, +178 Armour, +90 Mana, +33 Str, fractured immune to chill, crafted 60% socketed effect — ตัวเลือกนี้ถูกกว่า ~300 เท่า", query: "sqBoots" }
    ]}
  ],

  /* ประวัติเทียบงบ: ของตามต้นฉบับทั้งหมด (ราคา point estimate; ตัวเลขในวงเล็บคือช่วงประเมิน) */
  exact: [
    { group: "Unique", name: "Mageblood", price: 394.0, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Rite of Passage", price: 169.0, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Kalandra's Touch", price: 54.0, src: "poe.ninja", note: "trade listing ล่าสุด 60–62 div" },
    { group: "Unique", name: "The Fallen Formation", price: 17.0, src: "poe.ninja", note: "" },
    { group: "Unique", name: "The Hallowed Monarch", price: 1.28, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Lavianga's Spirits", price: 1.02, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Irongrasp", price: 0.5442, src: "poe.ninja", note: "" },
    { group: "Unique", name: "For Utopia", price: 0.5406, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Svalinn", price: 0.311, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Crown of Eyes", price: 0.205, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Nascent Hope", price: 0.1171, src: "poe.ninja", note: "" },
    { group: "Unique", name: "Greentusk ×2", price: 0.07852, src: "poe.ninja", note: "0.03926 × 2" },
    { group: "Unique", name: "From Nothing", price: 0.03935, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Perfect Robust Rune ×5", price: 8.45, src: "poe.ninja", note: "1.69 × 5" },
    { group: "Augment", name: "Soul Core of Azcapa ×4", price: 7.6, src: "poe.ninja", note: "1.90 × 4" },
    { group: "Augment", name: "Jiquani's Soul Core of Severing", price: 9.0, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Soul Core of Tacati ×3", price: 0.8808, src: "poe.ninja", note: "0.2936 × 3" },
    { group: "Augment", name: "Soul Core of Jiquani", price: 0.7979, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Cadigan's Epiphany", price: 0.4238, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Uhtred's Sidereus", price: 0.2507, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Idol of the Martyr", price: 0.175, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Ox Idol ×2", price: 0.07396, src: "poe.ninja", note: "0.03698 × 2" },
    { group: "Augment", name: "Saqawal's Rune of the Sky", price: 0.06809, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Idol of the Sycophant", price: 0.068, src: "poe.ninja", note: "" },
    { group: "Augment", name: "The Greatwolf's Rune of Willpower", price: 0.04784, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Bear Idol", price: 0.0216, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Boar Idol", price: 0.01453, src: "poe.ninja", note: "" },
    { group: "Augment", name: "Ulaman's Gaze", price: 45.0, src: "trade", note: "listing เดียว 45 div" },
    { group: "Augment", name: "Legacy of Greymake", price: 0.0, src: "ไม่มีราคาตลาด", note: "ไม่รวมในยอดประเมิน" },
    { group: "Main Rare", name: "Dire Band (Gold Ring)", price: 40.0, src: "ประเมิน", note: "ช่วง 30–60" },
    { group: "Main Rare", name: "Doom Blow (Rattling Sceptre)", price: 30.0, src: "ประเมิน", note: "ช่วง 20–45" },
    { group: "Main Rare", name: "Brimstone Touch (Vaal Mitts)", price: 15.0, src: "ประเมิน", note: "ช่วง 8–25" },
    { group: "Main Rare", name: "Damnation Sole (Vaal Greaves)", price: 10.0, src: "ประเมิน", note: "ช่วง 5–15" },
    { group: "Main Rare", name: "Ghoul Heart + Gigantic Following anoint", price: 23.411, src: "ประเมิน", note: "amulet 10–25 + anoint 8.411" },
    { group: "Main Rare", name: "Hearty Ultimate Life Flask of the Brewer", price: 0.01, src: "trade", note: "" },
    { group: "Rare Jewel", name: "Rare Minion Sapphire Jewels ×5", price: 35.0, src: "ประเมิน", note: "5–10 ต่อดวง × 5" },
    { group: "Squire Rare", name: "Woe Song (Hexed Blade)", price: 60.0, src: "ประเมิน", note: "ช่วง 40–90" },
    { group: "Squire Rare", name: "Behemoth Scratch (Hexed Blade)", price: 50.0, src: "ประเมิน", note: "ช่วง 30–70" },
    { group: "Squire Rare", name: "Gloom Hand (Ancient Cuffs)", price: 10.0, src: "ประเมิน", note: "ช่วง 5–15" },
    { group: "Squire Rare", name: "Dire Goad (Monument Greaves)", price: 2.0, src: "ประเมิน", note: "ช่วง 0.5–3" }
  ],

  queries: {
    ring: {
      query: {
        status: { option: "online" }, type: "Gold Ring",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_1589917703", value: { min: 24 } },
          { id: "explicit.stat_491450213", value: { min: 40 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "accessory.ring" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    ringSpeed: {
      query: {
        status: { option: "online" }, type: "Gold Ring",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_1589917703", value: { min: 22 } },
          { id: "explicit.stat_3091578504", value: { min: 6 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "accessory.ring" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    sceptre: {
      query: {
        status: { option: "online" },
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_1798257884", value: { min: 70 } },
          { id: "explicit.stat_101878827", value: { min: 45 } }
        ] }],
        filters: {
          type_filters: { filters: { category: { option: "weapon.sceptre" }, rarity: { option: "rare" } } },
          equipment_filters: { filters: { spirit: { min: 150 } } }
        }
      },
      sort: { price: "asc" }
    },
    gloves: {
      query: {
        status: { option: "online" }, type: "Vaal Mitts",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_3299347043", value: { min: 130 } },
          { id: "explicit.stat_1062208444", value: { min: 80 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "armour.gloves" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    boots: {
      query: {
        status: { option: "online" }, type: "Vaal Greaves",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_2250533757", value: { min: 25 } },
          { id: "explicit.stat_3299347043", value: { min: 130 } },
          { id: "explicit.stat_3372524247", value: { min: 30 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "armour.boots" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    amulet: {
      query: {
        status: { option: "online" }, type: "Gold Amulet",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_1379411836", value: { min: 17 } },
          { id: "pseudo.pseudo_total_life", value: { min: 100 } },
          { id: "explicit.stat_2866361420", value: { min: 35 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "accessory.amulet" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    belt: {
      query: {
        status: { option: "online" }, type: "Double Belt",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_3299347043", value: { min: 100 } },
          { id: "explicit.stat_809229260", value: { min: 150 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "accessory.belt" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    charmGround: {
      query: {
        status: { option: "online" }, type: "Grounding Charm",
        stats: [{ type: "and", filters: [{ id: "explicit.stat_2365392475", value: { min: 120 } }] }],
        filters: { type_filters: { filters: { category: { option: "flask.charm" }, rarity: { option: "magic" } } } }
      },
      sort: { price: "asc" }
    },
    flask: {
      query: {
        status: { option: "online" }, type: "Ultimate Life Flask",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_173226756", value: { min: 50 } },
          { id: "explicit.stat_388617051", value: { max: -25 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "flask.life" }, rarity: { option: "magic" } } } }
      },
      sort: { price: "asc" }
    },
    dagger: {
      query: {
        status: { option: "online" }, type: "Hexed Blade",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_9187492", value: { min: 4 } },
          { id: "explicit.stat_210067635", value: { min: 20 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "weapon.dagger" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    sqGloves: {
      query: {
        status: { option: "online" }, type: "Ancient Cuffs",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_9187492", value: { min: 2 } },
          { id: "pseudo.pseudo_total_life", value: { min: 120 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "armour.gloves" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    sqBoots: {
      query: {
        status: { option: "online" }, type: "Monument Greaves",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_2250533757", value: { min: 25 } },
          { id: "explicit.stat_4080418644", value: { min: 25 } },
          { id: "explicit.stat_3484657501", value: { min: 150 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "armour.boots" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    jewel: {
      query: {
        status: { option: "online" }, type: "Sapphire",
        stats: [{ type: "and", filters: [
          { id: "explicit.stat_1854213750", value: { min: 20 } },
          { id: "explicit.stat_3091578504", value: { min: 3 } }
        ] }],
        filters: { type_filters: { filters: { category: { option: "jewel" }, rarity: { option: "rare" } } } }
      },
      sort: { price: "asc" }
    },
    ulaman: {
      query: { status: { option: "online" }, type: "Ulaman's Gaze" },
      sort: { price: "asc" }
    }
  },

  groups: {
    A: { label: "Core Uniques", color: "#e7b85a" },
    B: { label: "Augments & Runes", color: "#b08cff" },
    C: { label: "Main Rares & Flask", color: "#4fd1c5" },
    D: { label: "Rare Jewels ×5", color: "#ff7a7a" },
    E: { label: "Squire Gear", color: "#6fa8ff" }
  },

  /* ทางเลือก: ไม่ใช้ Kalandra's Touch (แหวนกระจก) — ใช้แหวน minion 2 วง */
  nomirror: {
    kalandraPrice: 54.0,
    ringBudgetInPlan: 5.0,
    rings: [
      { key: "A", name: "Miracle Twirl", base: "Gold Ring (rare)", ilvl: 80, req: 64, price: 0.208, priceLabel: "5 chaos", icon: "magicky/items-dire-band.png", query: "ringSpeed",
        implicit: ["6% increased Rarity of Items found"],
        mods: ["Gain 12 Mana per enemy killed", "Minions deal 26% increased Damage", "Minions have +25% to all Elemental Resistances", "Minions have 10% increased Attack and Cast Speed"] },
      { key: "B", name: "Morbid Gyre", base: "Gold Ring (rare)", ilvl: 80, req: 63, price: 0.042, priceLabel: "1 chaos", icon: "magicky/items-dire-band.png", query: "ring",
        implicit: ["7% increased Rarity of Items found"],
        mods: ["+160 to maximum Mana", "61% increased Mana Regeneration Rate", "Minions deal 26% increased Damage", "Minions have +25% to all Elemental Resistances", "Minions have 44% increased Critical Hit Chance"] }
    ],
    /* แถวเทียบ: A = Kalandra's Touch + Miracle Twirl / B = Miracle Twirl + Morbid Gyre */
    compare: [
      { mod: "Minions deal increased Damage", a: "+52% (26% × 2)", b: "+52% (26% + 26%)", win: "เท่ากัน" },
      { mod: "Minions increased Attack & Cast Speed", a: "+20% (10% × 2)", b: "+10% (10%)", win: "A ดีกว่า +10%" },
      { mod: "Minions increased Critical Hit Chance", a: "—", b: "+44%", win: "B ดีกว่า +44%" },
      { mod: "Minions +all Elemental Resistances", a: "+50% (25% × 2)", b: "+50% (25% + 25%)", win: "เท่ากัน" },
      { mod: "Rarity of Items found (implicit)", a: "+6% (หรือ +12% ถ้า Kalandra ก๊อป implicit)", b: "+13% (6% + 7%)", win: "B +7%" },
      { mod: "Mana", a: "Gain 12 Mana per enemy killed ×2", b: "+160 Mana · 61% inc Mana Regen · Gain 12 Mana on kill", win: "B" },
      { mod: "ราคาแหวน 2 วง", a: "54.208 div (Kalandra 54 + Miracle Twirl 0.208)", b: "0.250 div (0.208 + 0.042)", win: "B ประหยัด 53.958 div" }
    ],
    woeSongEstimate: 60.0,
    glyphNeedlePrice: 3.0,
    notes: [
      "แหวนทั้ง 2 วงเป็น listing จริงบน trade (24 ธ.ค. 2026): Miracle Twirl 5 chaos · Morbid Gyre 1 chaos",
      "Kalandra's Touch ราคา 54 div = 34% ของงบ 160 ทั้งหมด — ตัดออกแล้วเอาเงินไปลงอย่างอื่นได้เยอะ",
      "ถ้าไม่ใช้ Kalandra งบรวมเหลือ ~100.1 div (เหลือ ~59.9 div) หรือเอาไปอัปเกรด Woe Song (~60 div) → ~157.1 div",
      "ถ้าอยากได้ Attack Speed คืน ให้เปลี่ยน Morbid Gyre เป็น Rage Band (4 chaos: minion dmg 24%, crit 43%, +8% all res, +120 mana, +33 Int) หรือ Gale Knot (5 ex: minion dmg 24%, speed 7%, minion max life 29%)"
    ]
  }
};
