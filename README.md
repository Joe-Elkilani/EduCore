# Madrak

منصة لإدارة السناتر والمراكز التعليمية (مدرسون، طلاب، مواد، مجموعات، جداول، حضور، مدفوعات) بأربعة أدوار:
**مدير السنتر · مدرس · طالب · ولي أمر**. مشروع تخرج دبلومة Full Stack.

## هيكل المستودع

```
Madrak/
├── frontend/   Angular 22 + Tailwind CSS 4 + ngx-translate (عربي/English، RTL/LTR)
├── backend/    ASP.NET Core Web API + EF Core + SQL Server   (لسه هنبدأه، شوف backend/README.md)
├── docs/       القرارات، نطاق المشروع، الصلاحيات، الـ Data Model
└── README.md
```

## تشغيل الـ Frontend

المتطلبات: Node.js `^22.22.3` أو `^24.15` (حسب متطلبات Angular 22) و npm.

```bash
cd frontend
npm install
npm start          # http://localhost:4200
```

أوامر مفيدة: `npm run build` · `npm test`

> في وضع التطوير (`npm start`) بيظهر في الـ Navbar اختيار **"الدور (للتجربة)"** عشان تبدّلوا بين الأدوار الأربعة
> من غير Login. بيختفي تلقائياً في الـ production build.

## اقرأوا الأول (docs/)

| الملف | فيه إيه |
|---|---|
| [docs/01-mvp-scope.md](docs/01-mvp-scope.md) | إيه اللي داخل في النسخة الأولى وإيه اللي مؤجل، وخطة المراحل |
| [docs/02-permissions.md](docs/02-permissions.md) | مصفوفة الصلاحيات (**مسودة محتاجة موافقتكم**) |
| [docs/03-data-model.md](docs/03-data-model.md) | الكيانات والعلاقات و Multi-center |
| [docs/04-decisions.md](docs/04-decisions.md) | القرارات التقنية وأسبابها (Angular, Tailwind, i18n…) |
| [docs/05-code-walkthrough.md](docs/05-code-walkthrough.md) | **دليل فهم الكود والتنظيم** (ابدأوا بيه لو الكود مش واضح) |

## طريقة الشغل (Git)

- `main`: النسخة المستقرة. ممنوع الـ push المباشر.
- `develop`: فرع الدمج.
- `feature/<اسم-الميزة>`: كل مهمة في فرع، وبعدها Pull Request على `develop`.
- كل Pull Request يتراجع من عضو تاني قبل الدمج.
- كل عضو يـ commit بحسابه الشخصي (تأكدوا من `git config user.name` و `user.email`).
- قسّموا الشغل **بالـ Feature** (واحد يمسك Teachers، واحد Students…) وكل واحد يمشي الميزة من الـ UI للـ API.

## قواعد أساسية للكود

1. **الـ Components متعرفش الداتا جاية منين.** أي داتا بتيجي من Service. دلوقتي الـ Services بترجع Mock،
   ولما الـ API يجهز بنبدّل جوه الـ Service بس (مثال: `features/dashboard/dashboard.service.ts`).
2. **أي نص ظاهر للمستخدم يتكتب في `frontend/public/i18n/ar.json` و `en.json`** (مفيش نصوص مكتوبة جوه الـ HTML).
3. **استخدموا الـ logical properties في Tailwind** عشان الـ RTL يشتغل لوحده:
   `ms-*` `me-*` `ps-*` `pe-*` `start-*` `end-*` `text-start` بدل `ml/mr/pl/pr/left/right`.
   الأيقونات اللي بتشاور لاتجاه (أسهم) تاخد الكلاس `icon-dir`.
4. **الألوان من الـ tokens في `src/styles.css`** (`bg-brand-600` …) مش hex مكتوب في الكومبوننت.
5. **الـ Guards في الـ Front للـ UX بس.** الأمان الحقيقي في الـ Backend (Authorization + فلترة بالـ `CenterId`).
