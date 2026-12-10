# ריפו חדש שזהה לענף הפיתוח

ענף הפיתוח (של הסשן הראשי):
`claude/github-project-editing-bw3mcp`

שם הריפו החדש בדוגמה:
`TheOneMachine-dev`
(אפשר לשנות — אבל אז לשנות גם בטקסט שבחלק 3).

התוצאה: ריפו פרטי חדש שהענף הראשי שלו
(`main`)
מכיל בדיוק את התוכן וההיסטוריה של ענף הפיתוח.

## 1. הקישור

https://github.com/new?owner=Rami5743&name=TheOneMachine-dev&visibility=private

## 2. ההוראות

1. בדף שנפתח, ודא שבשדה "Repository name" שבמרכז הדף כתוב השם הנכון, ושמתחתיו מסומן "Private".
2. **אל** תסמן את "Add a README file", ובתיבות ".gitignore" ו-"license" שמתחתיו השאר "None" — הריפו חייב להיות ריק.
3. לחץ על הכפתור הירוק "Create repository" שבתחתית הדף.
4. במחשב שלך, פתח חלון פקודות
   (Git Bash, או cmd)
   בתיקייה שבה אתה רוצה שהעותק יישב.
5. הדבק את הטקסט שבחלק 3 לחלון הפקודות ולחץ Enter.
6. לבסוף תראה בדף הריפו החדש ב-GitHub (רענן אותו) את קבצי הפרויקט, וליד שם הענף שבפינה השמאלית-עליונה של רשימת הקבצים יופיע "main".

אם רוצים ש-Claude Code יעבוד גם על הריפו החדש: יש לאפשר אותו לאפליקציית Claude ב-GitHub
(https://github.com/apps/claude/installations/select_target).

## 3. הטקסט להדבקה

```
git clone --single-branch --branch claude/github-project-editing-bw3mcp https://github.com/Rami5743/TheOneMachine.git TheOneMachine-dev
cd TheOneMachine-dev
git push https://github.com/Rami5743/TheOneMachine-dev.git HEAD:main
```

---

# התחברות עם Google באתר של הריפו החדש

האתר של הריפו החדש:
https://rami5743.github.io/TheOneMachine-dev/

אם כפתור "התחבר עם Google" באתר החדש מחזיר לאתר הישן, צריך להוסיף את הכתובת החדשה לרשימת הכתובות המותרות ב-Supabase.

## 1. הקישור

https://supabase.com/dashboard/project/oemhzqjfamqbinikmvfd/auth/url-configuration

## 2. ההוראות

1. בדף שנפתח, גלול לחלק "Redirect URLs" שבאמצע הדף.
2. לחץ על הכפתור "Add URL" שבפינה הימנית של החלק הזה.
3. הדבק את הטקסט שבחלק 3 לתיבת הכתובת שבחלון שנפתח.
4. לחץ על הכפתור הירוק "Save URLs" שבתחתית החלון.
5. לבסוף תראה את הכתובת החדשה ברשימה שבחלק "Redirect URLs".

## 3. הטקסט להדבקה

```
https://rami5743.github.io/TheOneMachine-dev/**
```

---

# עדכון אוטומטי של הריפו החדש בכל דחיפה לענף הפיתוח

הקובץ
`.github/workflows/mirror-dev-to-dev-repo.yml`
מעתיק, בכל דחיפה לענף הפיתוח, את הענף לענף הראשי של
`Rami5743/TheOneMachine-dev`
ואז האתר שלו נבנה מחדש מעצמו.

המפתח מורשה לכתוב קבצים, אבל לא קבצי תהליך. לכן כל העתקה היא גרסה אחת חדשה בענף הראשי של הריפו החדש, שהקבצים שלה הם בדיוק קבצי ענף הפיתוח — בלי התיקייה
`.github/workflows`.
האתר זהה; היסטוריית הגרסאות לא.

שני תנאים:
- הקובץ חייב להיות **בתוך ענף הפיתוח עצמו** (הסשן הראשי ממזג אותו מהענף שבו הוא נוצר).
- בריפו המקורי צריך להיות סוד בשם
  `DEV_MIRROR_TOKEN`
  — מפתח גישה שמותר לו לכתוב לריפו החדש. יוצרים אותו בשלב א' ושומרים בשלב ב'.

## שלב א' — יצירת מפתח הגישה

### 1. הקישור

https://github.com/settings/personal-access-tokens/new?name=TheOneMachine-dev%20mirror&description=Push%20dev%20branch%20to%20TheOneMachine-dev&target_name=Rami5743&expires_in=none&contents=write

### 2. ההוראות

1. בדף שנפתח, בדוק שבשדה "Token name" שבראש הדף כבר מופיע שם, ושבשדה "Resource owner" שמתחתיו מופיע Rami5743.
2. בחלק "Repository access" שבאמצע הדף, סמן את "Only select repositories".
3. בתיבה הנפתחת "Select repositories" שמופיעה מתחתיו, בחר את
   TheOneMachine-dev
   (רק אותו).
4. בחלק "Permissions" שמתחתיו, ודא שליד "Contents" כתוב "Read and write". אם לא — פתח את "Repository permissions", ובשורה "Contents" בחר "Read and write" מהתיבה שבצד השורה.
5. לחץ על הכפתור הירוק "Generate token" שבתחתית הדף, ואשר בחלון שנפתח.
6. לבסוף תראה בראש הדף מפתח שמתחיל ב-
   github_pat_
   — לחץ על כפתור ההעתקה שלידו. (הוא מוצג פעם אחת בלבד.)

## שלב ב' — שמירת המפתח כסוד בריפו המקורי

### 1. הקישור

https://github.com/Rami5743/TheOneMachine/settings/secrets/actions/new

### 2. ההוראות

1. הדבק את הטקסט שבחלק 3 לתיבה "Name" שבראש הדף.
2. בתיבה הגדולה "Secret" שמתחתיה, הדבק את המפתח שהעתקת בשלב א'.
3. לחץ על הכפתור הירוק "Add secret" שבתחתית הדף.
4. לבסוף תראה את
   DEV_MIRROR_TOKEN
   ברשימה "Repository secrets" שבדף שנפתח.

### 3. הטקסט להדבקה

```
DEV_MIRROR_TOKEN
```

## איך בודקים

אחרי שהקובץ נמצא בענף הפיתוח והסוד שמור — בכל דחיפה לענף הפיתוח תופיע ריצה בשם
"Mirror dev branch to TheOneMachine-dev"
בלשונית Actions של הריפו המקורי, ודקה-שתיים אחריה האתר מתעדכן.
