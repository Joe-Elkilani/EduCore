# الـ Data Model (مسودة)

> **الحالة: مقترح من الـ Tech Lead.** أسماء الحقول والأنواع قابلة للتعديل، لكن **الفكرة المعمارية** (الـ Membership و`CenterId`) أساسية.
> مش كل حقل هنا متفق عليه من الفريق، راجعوه وقولوا.

## الفكرة الأساسية: حساب واحد + عضويات

الشخص له **حساب عالمي واحد** (`User`)، وعلاقته بكل سنتر بتتسجل في **`CenterMembership`** اللي فيها **الدور** و**الحالة**.

ده بيحل مشاكل كتير مرة واحدة:

- مدرس في سنتر A و B بحساب واحد، وتعطيله في A ما يأثرش على B. *(متفق)*
- نفس الشخص ممكن يبقى مدرس في سنتر وولي أمر في سنتر تاني.
- أي جدول فيه `CenterId` يتفلتر بيه، فمفيش تسريب بيانات بين السناتر (Multi-tenancy).

## المخطط

```mermaid
erDiagram
    Center ||--o{ CenterMembership : has
    User ||--o{ CenterMembership : "joins as"
    User ||--o{ ParentStudent : "parent of"
    User ||--o{ ParentStudent : "child of"
    Center ||--o{ Subject : offers
    Center ||--o{ Group : runs
    Subject ||--o{ Group : "taught in"
    CenterMembership ||--o{ Group : "teaches (teacher)"
    Group ||--o{ GroupEnrollment : has
    CenterMembership ||--o{ GroupEnrollment : "enrolled (student)"
    Group ||--o{ Session : schedules
    Session ||--o{ Attendance : records
    CenterMembership ||--o{ Attendance : "attends (student)"
    CenterMembership ||--o{ Payment : "pays (student)"
    Center ||--o{ AuditLog : logs
    Center ||--o{ Branch : "has branches"
    Branch ||--o{ Room : contains
    Branch ||--o{ Group : hosts
    Room ||--o{ Group : "default room"
    Group ||--o{ GroupScheduleSlot : "weekly slots"
    CenterMembership ||--o{ TeacherUnavailability : "declares busy (teacher)"

    Center { guid Id string Name bool IsActive }
    User { guid Id string FullName string Phone string Email string PasswordHash }
    CenterMembership { guid Id guid CenterId guid UserId string Role string Status }
    ParentStudent { guid ParentUserId guid StudentUserId }
    Subject { guid Id guid CenterId string Name }
    Branch { guid Id guid CenterId string Name string Address bool IsActive }
    Room { guid Id guid BranchId string Name int Capacity }
    GroupScheduleSlot { guid Id guid GroupId int DayOfWeek time StartTime time EndTime }
    TeacherUnavailability { guid Id guid TeacherMembershipId int DayOfWeek time StartTime time EndTime string Note }
    Group { guid Id guid CenterId guid BranchId guid RoomId guid SubjectId guid TeacherMembershipId string Name string Status }
    GroupEnrollment { guid Id guid GroupId guid StudentMembershipId string Status }
    Session { guid Id guid GroupId datetime StartsAt datetime EndsAt string Status }
    Attendance { guid Id guid SessionId guid StudentMembershipId string Status }
    Payment { guid Id guid CenterId guid StudentMembershipId decimal Amount date ForMonth string Method datetime PaidAt guid ReceivedByMembershipId }
    AuditLog { guid Id guid CenterId guid ActorUserId string Action string Entity datetime At }
```

## القيم

| الحقل | القيم |
|---|---|
| `CenterMembership.Role` | `center_owner` · `teacher` · `student` · `parent` |
| `CenterMembership.Status` | `active` · `disabled` |
| `Group.Status` | `active` · `paused` · `ended` (لما المدرس يتعطل، المجموعة ممكن تفضل `active` من غير مدرس مؤقتاً *(متفق)*) |
| `Group.TeacherMembershipId` | **Nullable**: المجموعة ممكن تبقى من غير مدرس، لكن **مفيش حصة بتتعقد** من غير مدرس معتمد *(متفق)* |
| `Attendance.Status` | `present` · `absent` · `late` |
| `Payment.Method` | `cash` في الـ MVP (وبعدين `online`) |

## قواعد مهمة

1. **كل جدول بيخص سنتر لازم فيه `CenterId`** وكل Query بتتفلتر بيه. ده أهم قاعدة أمان في المشروع.
2. **العضوية الواحدة فريدة:** `UNIQUE(CenterId, UserId, Role)`.
3. **مفيش حذف نهائي للأشخاص.** بنعطّل العضوية (`Status = disabled`) عشان الحضور والمدفوعات القديمة تفضل سليمة.
4. **المدفوعات:** المبلغ `decimal(18,2)`، والعملة EGP ثابتة في الـ MVP.
5. **التواريخ:** نخزن الوقت UTC ونعرضه بتوقيت القاهرة في الـ Front.
6. **تعطيل مدرس:** (قاعدة متفق عليها) عرض المجموعات المتأثرة للمدير، وهو يقرر لكل مجموعة تستمر أو تتوقف، ويعتمد بديل نشط في **نفس السنتر**. ده Workflow مش مجرد تغيير حالة، فهو في Phase 3 مش 2.

## إضافات اتفقنا عليها (تعارض المواعيد، الفروع، القاعات)

### 1) المواعيد الأسبوعية بدل الحصة المفردة
- المجموعة ليها **ميعاد أسبوعي ثابت** في `GroupScheduleSlot` (مثلاً السبت 11:00–12:30).
- `Session` هي الحصة الفعلية في يوم معين، وبتتولد من الـ slots.
- **فحص التعارض بيتم على الـ slots** وقت إسناد المدرس أو تعديل الميعاد.

### 2) المدرس بيشتغل في سناتر مش على المنصة: `TeacherUnavailability`
النظام ميعرفش مواعيد السناتر الخارجية، فالحل:
- المدرس بنفسه يسجل **أوقات مش متفرغ فيها** (يوم + وقت + ملاحظة اختيارية).
- بتتفحص مع مواعيد المجموعات **زي أي حصة تانية**.
- **الخصوصية:** مدير السنتر يشوف "المدرس غير متاح في الوقت ده" **بس**، من غير الملاحظة ومن غير تفاصيل السنتر التاني.
- تحذير يظهر في صفحة المدرس والمدير وقت الإسناد.
- بيتفحص كمان عبر سناتر المنصة نفسها (المدرس ما ينفعش يبقى في مكانين).

### 3) الفروع والقاعات
- `Center` ← `Branch` (فرع) ← `Room` (قاعة، فيها `Capacity`).
- المجموعة تتبع فرع، وممكن يكون ليها قاعة افتراضية (`RoomId` اختياري).
- في الـ MVP: **فرع واحد افتراضي بيتعمل أوتوماتيك مع السنتر**، فالمستخدم مش بيحس بالفروع، لكن الجداول جاهزة (إضافة `BranchId` بعدين مؤلمة).
- فحص تعارض القاعة (مجموعتين في نفس القاعة والوقت) مؤجل مع خريطة القاعة.

## مقابله في الـ Frontend

الـ interfaces الأولية في `frontend/src/app/core/models/user.model.ts` (`UserRole`, `CenterSummary`, `CurrentUser`).
كل Feature بيضيف interfaces الخاصة بيه جنب الـ Service بتاعه (زي `features/dashboard/dashboard.models.ts`).
لما نعمل الـ DTOs في الـ API، نطابقهم عليها.

## أسئلة مفتوحة

- الطالب ممكن يبقى في أكتر من سنتر؟ (الـ Model يدعمه، لكن لازم قرار منتج.)
- هل نحتاج `Payment` على مستوى المجموعة (سعر الشهر لكل مجموعة) ولا مبلغ حر؟ (اقتراحي: مبلغ حر في الـ MVP.)
- مدة الاحتفاظ بالـ Audit Log ومين يشوفه.
- الحسابات المكررة للمدرس (نفس الشخص اتضاف بإيميل/رقم مختلف في سنترين): ممكن نمنعها بـ `UNIQUE` على رقم الموبايل ونعمل "ربط بحساب موجود".
