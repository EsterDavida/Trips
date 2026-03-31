# Trip Planner System - מערכת תכנון טיולים

## תיאור הפרויקט
אפליקציית Angular מתקדמת לניהול וארגון טיולים. המערכת מאפשרת למשתמשים לצפות בטיולים, להירשם אליהם ולנהל את ההזמנות שלהם.

## תכונות עיקריות
- ✅ מערכת התחברות והרשמה
- ✅ צפייה בכל הטיולים הזמינים
- ✅ הרשמה לטיולים
- ✅ ניהול הטיולים האישיים
- ✅ ממשק אדמין להוספה, עריכה ומחיקה של טיולים
- ✅ עיצוב מודרני ויוקרתי
- ✅ תמונות עוצרות נשימה

## התקנה והרצה

### דרישות מקדימות
- Node.js (גרסה 18 ומעלה)
- npm או yarn

### שלב 1: התקנת תלויות
```bash
npm install
```

### שלב 2: התקנת JSON Server
```bash
npm install -g json-server
```

### שלב 3: הרצת השרת (בטרמינל נפרד)
```bash
json-server --watch db.json --port 3000
```

### שלב 4: הרצת האפליקציה
```bash
npm start
```

או:
```bash
ng serve
```

האפליקציה תרוץ על: `http://localhost:4200`

## משתמשים לדוגמה

### אדמין
- שם משתמש: `admin`
- סיסמה: `admin123`

### משתמש רגיל
- שם משתמש: `user1`
- סיסמה: `user123`

## מבנה הפרויקט

```
src/
├── app/
│   ├── components/
│   │   └── navbar/          # תפריט ניווט
│   ├── pages/
│   │   ├── login/           # עמוד כניסה
│   │   ├── register/        # עמוד הרשמה
│   │   ├── home/            # עמוד בית (Layout)
│   │   ├── all-trips/       # כל הטיולים
│   │   ├── my-trips/        # הטיולים שלי
│   │   └── trip-details/    # פרטי טיול
│   ├── services/
│   │   ├── auth.ts          # שירות אימות
│   │   └── trip.ts          # שירות טיולים
│   └── models.ts            # מודלים
└── styles.css               # עיצוב גלובלי
```

## API Endpoints

### Users
- `GET /users` - רשימת משתמשים
- `GET /users/:id` - פרטי משתמש
- `POST /users` - הוספת משתמש

### Trips
- `GET /trips` - רשימת טיולים
- `GET /trips/:id` - פרטי טיול
- `POST /trips` - הוספת טיול (אדמין)
- `PUT /trips/:id` - עדכון טיול (אדמין)
- `DELETE /trips/:id` - מחיקת טיול (אדמין)

### Bookings
- `GET /bookings` - רשימת הזמנות
- `GET /bookings?userId=:id` - הזמנות של משתמש
- `GET /bookings?tripId=:id` - הזמנות לטיול
- `POST /bookings` - יצירת הזמנה
- `DELETE /bookings/:id` - ביטול הזמנה

## טכנולוגיות
- Angular 21
- TypeScript
- RxJS
- JSON Server
- CSS3 (Gradients, Animations)

## מפתחים
Ester & Davida

## רישיון
כל הזכויות שמורות © 2024
