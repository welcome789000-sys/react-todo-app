# My Tasks — أول مشروع React ليا ✅

تطبيق قائمة مهام (Todo List) مبني بـ **React** كأول خطوة عملية في رحلتي لتعلم الريأكت.
المشروع تعليمي، واتعمل بمساعدة أدوات ذكاء اصطناعي، وأنا فاهم كل جزء في الكود وبقدر أشرحه.

## المميزات

- ➕ إضافة مهمة جديدة
- ✅ تحديد المهمة كمنجزة (تتشطب)
- ✏️ تعديل نص أي مهمة (Enter للحفظ، Escape للإلغاء)
- 🗑️ حذف مهمة
- 🔍 فلترة المهام: الكل / الحالية / المنجزة
- 🧹 زر يمسح كل المهام المنجزة مرة واحدة
- 💾 المهام بتتحفظ في `localStorage` يعني مش بتضيع لما تعمل Refresh
- 📱 تصميم Responsive شغال على الموبايل والكمبيوتر

## التقنيات المستخدمة

- [React 18](https://react.dev) — مكتبة بناء الواجهات
- [Vite](https://vite.dev) — أداة التشغيل والبناء
- JavaScript (ES Modules) + CSS خالص من غير مكتبات تصميم

## طريقة التشغيل على جهازك

**1. ثبّت Node.js** (لو مش عندك): نزّل نسخة LTS من [nodejs.org](https://nodejs.org) وثبّتها عادي.

**2. نزّل المشروع** وافتح Terminal جوه فولدر المشروع.

**3. نزّل المكتبات:**

```bash
npm install
```

**4. شغّل المشروع:**

```bash
npm run dev
```

**5.** افتح المتصفح على: http://localhost:5173

## أوامر مفيدة

| الأمر | بيعمل إيه |
|---|---|
| `npm run dev` | تشغيل المشروع للتطوير (أي تعديل يظهر فورًا) |
| `npm test` | تشغيل اختبارات منطق المهام (9 اختبارات) |
| `npm run build` | بناء نسخة نهائية جاهزة للنشر في `dist/` |
| `npm run preview` | معاينة النسخة النهائية |

## هيكل المشروع

```
react-todo-app/
├── index.html                  الصفحة الرئيسية (فيها <div id="root">)
├── src/
│   ├── main.jsx                نقطة البداية: بيعرض App جوه الصفحة
│   ├── App.jsx                 المكوّن الرئيسي: الحالة (state) وكل المنطق
│   ├── todoLogic.js            دوال نقية للمهام (إضافة/تعديل/حذف/فلترة)
│   ├── App.css                 كل التنسيقات
│   └── components/
│       ├── AddTodoForm.jsx     فورم إضافة مهمة
│       ├── TodoItem.jsx        صف المهمة (تشطيب/تعديل/حذف)
│       └── FilterBar.jsx       أزرار الفلترة
└── test/
    └── todoLogic.test.mjs      اختبارات الدوال النقية
```

## اللي اتعلمته من المشروع ده

- **Components**: قسمت الواجهة لمكوّنات صغيرة قابلة لإعادة الاستخدام.
- **Props**: المكوّن الأب (App) بيمرر بيانات ودوال للمكوّنات الأبناء.
- **useState**: إدارة حالة قائمة المهام، وأي تغيير فيها بيعيد رسم الشاشة.
- **useEffect**: حفظ المهام في `localStorage` بعد كل تغيير.
- **Immutability**: منغيرش الـ state مباشرة، دايمًا برجّع array جديد (`map`, `filter`, spread).
- **Rendering lists**: عرض القوائم بـ `map` مع `key` لكل عنصر.
- **Forms**: التعامل مع `onSubmit` و `preventDefault` والـ controlled inputs.

---

*Built by [Ahmed Thabet](https://github.com/welcome789000-sys) — beginner front-end developer learning React. Feedback is welcome!*
