# Node.js Starter + Supabase Login

โปรเจค Node.js (Express) พร้อมหน้า login ที่เชื่อมกับ Supabase Auth (สมัครสมาชิก / เข้าสู่ระบบ / ออกจากระบบ)

## ตั้งค่า Supabase

1. สร้างโปรเจคที่ [supabase.com](https://supabase.com) (ฟรี)
2. ไปที่ **Project Settings → API** แล้วคัดลอก **Project URL** และ **anon public key**
3. คัดลอก `.env.example` เป็น `.env` แล้วใส่ค่าทั้งสอง:

```bash
cp .env.example .env
```

```
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

> หมายเหตุ: ค่าเริ่มต้น Supabase เปิด **email confirmation** ไว้ — หลังสมัครสมาชิกต้องกดยืนยันในอีเมลก่อนถึงจะ login ได้ ถ้าต้องการปิด ไปที่ **Authentication → Providers → Email** แล้วปิด "Confirm email"

ตอน deploy ให้ตั้ง environment variables `SUPABASE_URL` และ `SUPABASE_ANON_KEY` ในแดชบอร์ดแทนการใช้ไฟล์ `.env`

## วิธี deploy

1. แก้โค้ดใน `server.js` ตามต้องการ (หรือ deploy ตามนี้เลยเพื่อทดสอบ)
2. ไปที่หน้า **Deploy** ในแดชบอร์ด
3. ลากทั้งโฟลเดอร์นี้มาวาง (หรือ zip โฟลเดอร์แล้วลากไฟล์ .zip มาวาง)
   - **ไม่ต้อง**รวม `node_modules` — ระบบติดตั้ง dependency ให้เองตอน build
4. เลือก runtime **Node.js** แล้วกด Deploy

## เงื่อนไขที่ต้องรักษาไว้

- ต้องมี `scripts.start` ใน `package.json` (หรือมีไฟล์ `server.js` / `index.js`)
- แอปต้องฟัง port จาก `process.env.PORT` (ระบบตั้งให้เป็น 8080) — ห้าม hardcode port
- bind ที่ `0.0.0.0` ไม่ใช่ `localhost`
- ถ้ามี `scripts.build` (เช่น TypeScript, Next.js) ระบบจะรัน build ให้อัตโนมัติก่อน start

## ทดสอบบนเครื่องตัวเอง

```bash
npm install
npm start
# เปิด http://localhost:8080
```
