// בונה את data/snapshot.json מהמסמכים של מסד הנתונים, רשומה בכל שורה: {"id":…,"data":{…}}
//   node snapshot.mjs news=FILE terms=FILE categories=FILE facts=FILE research=FILE
// אוסף ריק: news=-   כל חמשת האוספים חובה, כדי שלא יימחק מידע בטעות.
import { readFileSync, writeFileSync } from "node:fs";
const names = ["news", "terms", "categories", "facts", "research"], files = Object.fromEntries(process.argv.slice(2).map(a => [a.slice(0, a.indexOf("=")), a.slice(a.indexOf("=") + 1)]));
const missing = names.filter(k => !files[k]); if (missing.length) { console.error("חסר: " + missing.join(", ")); process.exit(1); }
const out = {};
for (const k of names) out[k] = files[k] === "-" ? [] : readFileSync(files[k], "utf8").split("\n").filter(l => l.includes('"data"')).map(l => { const d = JSON.parse(l.slice(l.indexOf("{"))); return { ...d.data, id: d.id }; });
const notes = out.research.find(x => x.id === "notes"), plan = out.research.find(x => x.id === "plan");
if (!notes || !plan) { console.error("research חייב להכיל plan ו-notes"); process.exit(1); }
out.research = [{ id: "plan", stages: plan.stages }, { id: "notes", last_run: notes.last_run }]; // רשימות העבודה לא מתפרסמות
out.terms = out.terms.filter(t => !t.id.startsWith("own-"));                                     // מונחים פרטיים שנוספו בטופס לא מתפרסמים
for (const k of names) out[k].sort((a, b) => a.id < b.id ? -1 : 1);
writeFileSync(new URL("data/snapshot.json", import.meta.url), "{\n" + names.map(k => `"${k}": [\n${out[k].map(x => JSON.stringify(x)).join(",\n")}\n]`).join(",\n") + "\n}\n");
console.log(names.map(k => `${k}: ${out[k].length}`).join(", "));
