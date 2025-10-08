# 🚀 دليل البدء السريع - موقع ALS.Bau

## خطوات التشغيل السريعة

### 1️⃣ تثبيت Node.js
- حمّل من: https://nodejs.org/
- اختر النسخة LTS

### 2️⃣ فتح المشروع
- افتح Visual Studio Code
- File > Open Folder
- اختر مجلد `als-bau`

### 3️⃣ تثبيت المكتبات
افتح Terminal واكتب:
```bash
npm install
```

### 4️⃣ تشغيل الموقع
```bash
npm run dev
```

### 5️⃣ فتح الموقع
افتح المتصفح: http://localhost:5173

---

## 🎨 الدخول للوحة التحكم

1. اضغط زر "لوحة التحكم"
2. كلمة المرور: `admin123`
3. ابدأ التعديل!

---

## 💾 حفظ التغييرات

⚠️ **مهم**: اضغط زر "حفظ التغييرات" بعد كل تعديل!

---

## 🌐 نشر الموقع

### بناء الموقع:
```bash
npm run build
```

### رفع مجلد `dist` على:
- Netlify: https://www.netlify.com/
- Vercel: https://vercel.com/
- أي استضافة أخرى

---

## 📞 مشاكل؟

### الموقع لا يعمل؟
```bash
rm -rf node_modules
npm install
npm run dev
```

### الصور لا تظهر؟
- تأكد أنها في مجلد `src/assets/`

### نسيت كلمة المرور؟
- الافتراضية: `admin123`

---

**بالتوفيق! 🎉**
