# Playloom

ต้นแบบเว็บไซต์คลังเกมบนเบราว์เซอร์ คลังเริ่มต้นว่าง มีช่องค้นหา ตัวกรองหมวด และหน้าต่างเล่นเกม

## เปิดและแก้ไขบน Windows

1. แตก ZIP แล้วเปิดโฟลเดอร์ Playloom ใน VS Code ผ่าน File > Open Folder
2. ดับเบิลคลิก index.html เพื่อดูหน้าเว็บ หรือเปิด Terminal ใน VS Code แล้วใช้ `py -m http.server 5500` (ต้องติดตั้ง Python) จากนั้นเปิด http://localhost:5500/
3. แก้โครงหน้าใน index.html แก้สีและเลย์เอาต์ใน style.css แก้หมวดและพฤติกรรมใน app.js และเพิ่มรายการเกมใน games.js

## เพิ่มเกม

1. สร้างโฟลเดอร์ games/my-game/ ใต้ Playloom
2. คัดลอกไฟล์เกมที่สร้างหรือส่งออกสำหรับเว็บลงไปทั้งชุด เช่น index.html, JavaScript, รูปและเสียง โดยรักษาโครงสร้างเดิม
3. เพิ่มรายการลงใน games.js ตัวอย่างนี้เป็นข้อมูลสำหรับแก้ตามไฟล์ของคุณ

```js
const games = [
  {
    title: "ชื่อเกมของคุณ",
    category: "ผจญภัย",
    url: "./games/my-game/index.html",
    cover: "./games/my-game/cover.webp"
  }
];
```

ลบบรรทัด cover ได้ถ้ายังไม่มีภาพปก ชื่อหมวดให้ตรงกับรายการใน app.js ใช้ตัวพิมพ์ใหญ่เล็กของเส้นทางให้ตรงกับชื่อไฟล์ ทดสอบผ่าน localhost แล้วค้นชื่อเกม กดการ์ด และลองเล่น ใช้เกมที่สร้างเองหรือได้รับสิทธิ์เผยแพร่ ถ้าใส่ URL จากเว็บอื่น เว็บต้นทางต้องอนุญาตให้ฝัง iframe

## ใช้โปรแกรมอะไรทำเกม

- เกม 2D เริ่มจาก HTML/CSS/JavaScript หรือ Phaser แล้วแก้ใน VS Code
- โปรเจกต์ Unity ให้ส่งออกด้วยเป้าหมาย Web แล้วนำผลลัพธ์ทั้งโฟลเดอร์มาวาง ตรวจให้โฮสต์รองรับไฟล์ WebAssembly และการบีบอัดตามที่บิลด์ใช้
- Godot ใช้ Web export และนำไฟล์ผลลัพธ์ทั้งชุดมาวาง
- Roblox Studio ให้เผยแพร่เกมบน Roblox แล้วใช้ลิงก์พาผู้เล่นไปยังหน้าเกม หากต้องการเล่นใน Playloom ต้องสร้างเวอร์ชันเว็บแยก

## เปิดเว็บให้คนอื่นเข้า

ใช้ URL ที่โฮสต์ให้ได้เลย ตัวอย่างด้วย GitHub Pages ให้สร้าง public repository แล้วอัปโหลดไฟล์และโฟลเดอร์จากข้างใน Playloom ให้ index.html อยู่รากของ repository ไปที่ Settings > Pages เลือก Deploy from a branch แล้วเลือก main และ /(root) กด Save แล้วแชร์ URL ที่หน้า Pages แสดง

โดเมนของตัวเองเป็นตัวเลือก ถ้าซื้อในภายหลังให้เพิ่ม Custom domain ใน Pages และตั้ง DNS ตามคู่มือ GitHub การเปิดลิงก์เดียวกันทำให้แต่ละคนเปิดเกมได้ ส่วนการเล่นพร้อมกันในห้องเดียวขึ้นกับระบบ multiplayer ของตัวเกม

- https://docs.github.com/en/pages
- https://docs.unity3d.com/Manual/webgl-deploying.html
- https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html
