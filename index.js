import express from "npm:express";
import fs from "node:fs";

// إعداد التطبيق
const app = express();
const PORT = Deno.env.get("PORT") || 4000;
const VISIT_FILE = "./visits.json";

// قراءة العدد من الملف أو إنشاؤه إن لم يوجد
let visits = 0;

try {
  if (fs.existsSync(VISIT_FILE)) {
    const data = fs.readFileSync(VISIT_FILE, "utf-8");
    visits = JSON.parse(data).count || 0;
  } else {
    fs.writeFileSync(VISIT_FILE, JSON.stringify({ count: 0 }));
  }
} catch (err) {
  console.error("❌ خطأ في قراءة/إنشاء ملف الزيارات:", err);
  visits = 0;
}

// كل زيارة للمسار الرئيسي تزيد العداد +1
app.get("/", (req, res) => {
  visits += 1;

  // حفظ العدد في الملف
  fs.writeFileSync(VISIT_FILE, JSON.stringify({ count: visits }));

  res.send(`
    <h2>🔥 عدد الطلبات/الزيارات: ${visits}</h2>
    <a href="/reset"><button>🔁 إعادة تعيين العداد</button></a>
  `);
});

// زر إعادة تعيين العداد
app.get("/reset", (req, res) => {
  visits = 0;
  fs.writeFileSync(VISIT_FILE, JSON.stringify({ count: 0 }));
  res.send("<h2>✅ تم إعادة تعيين العداد إلى الصفر.</h2><a href='/'>رجوع</a>");
});

// بدء تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`🚀 الخادم يعمل على http://localhost:${PORT}`);
});
