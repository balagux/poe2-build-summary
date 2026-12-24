# สรุปบิลด์ รำไทเก๊ก — Lv.88 Master at Arms (Path of Exile 2)

> **อัปเดตล่าสุด: snapshot 21 ธ.ค. 2026 13:35 น.** — `index.html` สร้างใหม่จาก poe.ninja model/10: Life 1,913 (+330) · ES 341 · Pool 2,254 (+42%) · Phys Max Hit 2,509 (+34.6%) · Ele Max Hit 8,244 (+40%) · DPS 693,483 (+1.8%) · หมวก Rune Shelter / ถุงมือ Dragon Touch / รองเท้า Anarchy Dash / Jewels 4 เม็ดใหม่ · เครื่องคิดเลข baseline ใหม่ · แผนต่อ (Spirit +40, Ignore Pain+Insulated Treads, แหวน flat damage, Viper Cap/Surrounded, Giant's Blood) — หน้าเวอร์ชันก่อน (09:44, Life 1,583) เก็บที่ `v1-0944.html`

หน้าเว็บสรุป (static single-page) จากการวิเคราะห์บิลด์ตัวละคร **รำไทเก๊ก** ลีก **Conquerors of Wraeclast** (PoE2) โดยดึงข้อมูลจริงจากโปรไฟล์ poe.ninja + Path of Building import code และเช็คราคาจาก official Trade2 API

![preview](preview.png)

## เปิดดู

- เปิดไฟล์ `index.html` ได้เลย (ไม่ต้องใช้เซิร์ฟเวอร์ ไม่มี dependency ภายนอก)
- หรือเผยแพร่ผ่าน GitHub Pages: push repo นี้ แล้วไปที่ **Settings → Pages → Deploy from branch → main / (root)** จะได้ URL ประมาณ
  `https://<username>.github.io/poe2-build-summary/`

## เนื้อหาในหน้าเว็บ

| หัวข้อ | เนื้อหา |
|---|---|
| สรุป 60 วินาที | จุดแข็ง/จุดอ่อน และ 3 อย่างที่คุ้มที่สุด |
| ซื้ออะไรก่อน (เห็นผลทันที) | ชุดอัปเกรดที่ผลรวมธาตุยัง cap 75/75/75 + attribute/req ผ่าน โดยไม่ต้องใช้รูนชดเชย (Rune Shelter 5c + Dragon Touch 15c ฯลฯ) + แบนเนอร์สรุปด้านบน |
| 🧮 เครื่องคิดเลขเปลี่ยนของ | วางข้อความไอเทม (Ctrl+C จากเกม / Copy จาก trade) หรือกดจำลองของแนะนำ → คำนวณ Fire/Cold/Lightning/Chaos, Str/Dex/Int, Life/ES/Pool, Armour/Evasion, Phys/Elemental/Chaos Max Hit ใหม่ทันที + บอกว่าขาดอะไรต้องหาเพิ่ม (ทำงานในเบราว์เซอร์ 100%, จำค่าใน localStorage) |
| เทียบค่ามาตรฐานคลาส | Life / EHP / DPS เทียบ Master at Arms Lv90–92 (n=100 จากดัชนีสาธารณะ poe.ninja) |
| ตรวจแนวรับ | Life, Armour, Evasion, Deflect, Block, Res, Max Hit, Recovery, Stun/Ailment, Charm, Quest reward ที่ขาด |
| ตรวจแนวรุก | Eviscerate Lv28, Support 6 ลิงก์, กลไก Frenzy charge ผ่าน Engage + Greentusk, บัฟ/ตัวคูณ |
| ตรวจทีละชิ้น | จุดเด่น/ที่ขาด ของไอเทมทุกช่อง + 4 Jewels |
| แผนอัปเกรด 10 ข้อ | เรียงตามความคุ้มค่า (ฟรี → แพง) พร้อมตัวเลขคาดหวัง |
| จัด Stat / Attribute | วิธีแก้ปัญหา Str/Dex/Int ไม่พอ (Giant's Blood ×3) ลำดับการเปลี่ยนของ และตัวช่วย reduced Attribute Requirements |
| ค้นหาแบบกันธาตุพัง (Res-safe) | ตารางว่าช่องไหนถือธาตุอะไร + ลิงก์ค้นหา Instant Buyout ที่บังคับค่า res ขั้นต่ำ + ตัวอย่างที่คำนวณแล้วไม่พังธาตุ/attribute/req |
| ผลเช็คราคา trade | ตัวอย่างราคาจาก Trade2 API (Instant Buyout) หมวก/ลำตัว/แหวน/ถุงมือ/รองเท้า/Charm/Jewels/อาวุธ/Rune + กล่อง "Jewel แรงสุดในลิสต์" (max roll 12/12/18 = Plague Solace 3 div) |
| เข็มขัด: Headhunter / Mageblood | วิเคราะห์ HH (~336 div) vs Mageblood (~390 div) กับบิลด์นี้ — ผลของ legacy, สิ่งที่พังถ้าถอดเข็มขัดเดิม, ตัวอย่าง roll |
| FAQ: Armour/Evasion 10k–20k? | ทำไมบิลด์เดียวกันเห็น 10k–20k, diminishing return, เป้าที่คุ้มกว่า |
| พอยพาสซีฟ | โครงสร้างพอยต์, notables, ascendancy, แต้มที่เสียเปล่า (กิ่ง Projectile) |
| วิธีเล่น/ข้อควรระวัง | ลูปการเล่น, ข้อควรระวังก่อนเปลี่ยนของ |

## ไฟล์ในโปรเจกต์

```
index.html                 หน้าเว็บสรุปทั้งหมด (inline CSS, ไม่มี JS ภายนอก)
preview.png                ภาพตัวอย่างหน้าเว็บ
data/charModel.json        ข้อมูลตัวละครจาก poe.ninja model API (defensiveStats, skills, items, passives)
data/pob-code.txt          Path of Building import code (ต้นฉบับจาก poe.ninja profile)
data/pob-build.xml         XML ที่ถอดได้จาก import code
data/trade-links-ib.json   ลิงก์ค้นหา Trade2 แบบ Instant Buyout ที่ใช้ในหน้าเว็บ (search state มีอายุ)
```

## แหล่งข้อมูล

- **poe.ninja** — หน้าโปรไฟล์ `/poe2/profile/Marinpoe-3590/conquerorsofwraeclast/character/รำไทเก๊ก` (PoB import code + `model/8` JSON)
- **Path of Building Community (PoE2)** — `src/TreeData/1_0/tree.json` สำหรับชื่อ/สถานะพาสซีฟ
- **Official Trade2 API** — `pathofexile.com/api/trade2` (ค้นหาแบบ `"status":{"option":"securable"}` = Instant Buyout) และราคา currency จาก poe.ninja economy
- ข้อมูล ณ วันที่ **21 ธันวาคม 2026**

## หมายเหตุ

- ตัวเลข DPS/EHP/Max Hit เป็นค่าที่ PoB/poe.ninja คำนวณจากบิลด์ ณ เวลาที่ดึงข้อมูล (ไม่ใช่ผลในเกมจริง 100%)
- ราคาในหน้าเว็บเป็นตัวอย่าง ณ วันเช็ค ไม่ใช่ราคาการันตี และของอาจถูกกวาดไปแล้ว
- ลิงก์ค้นหา trade เป็น **search state** ที่ฝังมา — ถ้าเปิดแล้วขึ้น `Failed to load search state` แปลว่า state หมดอายุ ต้องสร้างลิงก์ใหม่จากตัวกรองเดิม
- โครงการนี้ไม่มีความเกี่ยวข้องกับ Grinding Gear Games; Path of Exile เป็นเครื่องหมายการค้าของ GGG

## เพิ่มเติม (24 ธ.ค. 2026): งบ 160 div — MagickyDuelist Knight Lv.96

- [Knight Lv.95 Presence / Squire — สรุปงบ & ตัวเลือกประหยัด](poe2-build-budget/index.html)
- [MagickyDuelist — Full Max ในงบ 160 div + เทียบแหวน minion 2 วง (ไม่ใช้ Kalandra's Touch) + PoB 2 variants](poe2-build-budget/magicky.html)

โฟลเดอร์ `poe2-build-budget/` เป็น static site แยกอิสระจากหน้าหลัก (ไม่กระทบ index.html เดิม) — ราคา snapshot 24 ธ.ค. 2026, 1 div = 24.09 chaos = 292 ex
