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
