# אטלס מערכת השמש

- `index.html`: האתר. אין בו תוכן, רק תצוגה.
- `data/index.json`: רשימת הנושאים (categories) ורשימת קובצי המונחים (terms).
- `data/terms-*.json`: מונחים, רשומה בכל שורה: `id, he, en, cat, def_he, def_en, see`.
- `data/bodies.json`: כוכבי הלכת. `data/near-earth.json`: סולם הגבהים.

הוספת תחום (למשל כוכבים וגלקסיות): יוצרים `data/terms-stars.json`, מוסיפים את שמו ל-`terms` ואת הנושאים החדשים ל-`categories`, ומריצים `node check.mjs`.
מונחים שנוספו דרך הטופס באתר נשמרים באוסף `terms` במסד הנתונים שלו.
