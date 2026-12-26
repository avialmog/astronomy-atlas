<img src="icon.svg" width="96" height="96" alt="">

# אטלס מערכת השמש

- `index.html`: האתר. אין בו תוכן, רק תצוגה.
- `data/index.json`: רשימת הנושאים (categories) ורשימת קובצי המונחים (terms).
- `data/terms-*.json`: מונחים, רשומה בכל שורה: `id, he, en, cat, def_he, def_en, see`.
- `data/bodies.json`, `near-earth.json`, `milky-way.json`, `local-group.json`, `big-bang.json`: התוכן של העמודים.

הוספת תחום (למשל כוכבים וגלקסיות): יוצרים `data/terms-stars.json`, מוסיפים את שמו ל-`terms` ואת הנושאים החדשים ל-`categories`, ומריצים `node check.mjs`.
מסד הנתונים של האתר, שהמחקר היומי כותב אליו: `terms` (מונח עם מזהה קיים מתקן את הקובץ), `categories`, `news`, `facts`, `research/plan`, `research/notes`.

`data/snapshot.json`: העותק היומי של מסד הנתונים, לאתר שרץ מחוץ ל-Claude (GitHub Pages). המחקר היומי בונה אותו עם `node snapshot.mjs` ומעלה אותו. `.github/workflows/daily.yml` בודק כל בוקר שהעדכון הגיע.
