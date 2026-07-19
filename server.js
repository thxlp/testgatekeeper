require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();

// สำคัญ: ต้องฟัง PORT จาก environment เสมอ — ระบบ deploy จะตั้งค่าให้ (default 8080)
const port = process.env.PORT || 8080;

app.use(express.static(path.join(__dirname, 'public')));

// ส่งค่า config ของ Supabase ให้ฝั่ง browser (anon key เปิดเผยได้ ถูกออกแบบมาให้ใช้ฝั่ง client)
app.get('/config.js', (req, res) => {
  res.type('application/javascript').send(
    `window.SUPABASE_CONFIG = ${JSON.stringify({
      url: process.env.SUPABASE_URL || '',
      anonKey: process.env.SUPABASE_ANON_KEY || '',
    })};`
  );
});

// route สำหรับ healthcheck — ตอบเร็วๆ ไม่ต้องมี logic
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`listening on port ${port}`);
});
