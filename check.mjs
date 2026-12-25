// בודק את בסיס הידע לפני פרסום:  node check.mjs
import { readFileSync } from "node:fs";
const read = f => JSON.parse(readFileSync(new URL("data/" + f, import.meta.url)));
const index = read("index.json"), bad = [], ids = new Map(), snap = read("snapshot.json"), cats = new Set([...index.categories, ...snap.categories].map(c => c.id));
const base = index.terms.flatMap(f => read(f).map(t => ({ ...t, file: f })));
const newer = new Map(snap.terms.map(t => [t.id, { ...t, file: "snapshot.json" }]));   // מונח מהמחקר היומי מחליף מונח ישן עם אותו מזהה
const terms = [...base.filter(t => !newer.has(t.id)), ...newer.values()];
for (const t of terms) {
  for (const k of ["id", "he", "en", "cat", "def_he", "def_en"]) if (!t[k]?.trim?.()) bad.push(`${t.file}: ${t.id || t.he}: חסר ${k}`);
  if (!/^[a-z0-9-]+$/.test(t.id || "")) bad.push(`${t.id}: מזהה לא תקין`);
  if (ids.has(t.id)) bad.push(`${t.id}: מופיע פעמיים`); ids.set(t.id, t);
  if (!cats.has(t.cat)) bad.push(`${t.id}: קטגוריה לא מוכרת ${t.cat}`);
  if (!/[א-ת]/.test(t.he + t.def_he) || /[א-ת]/.test(t.en + t.def_en)) bad.push(`${t.id}: עברית ואנגלית התחלפו`);
}
for (const t of terms) for (const s of t.see || []) if (!ids.has(s)) bad.push(`${t.id}: קישור למונח שלא קיים: ${s}`);
for (const n of read(index.near)) if (!ids.has(n.term)) bad.push(`near-earth: ${n.term} לא קיים`);
for (const x of snap.news) {
  for (const k of ["title_he", "title_en", "text_he", "text_en", "source"]) if (!x[k]) bad.push(`news ${x.id}: חסר ${k}`);
  if (!/^\d{4}-\d\d-\d\d$/.test(x.date || "")) bad.push(`news ${x.id}: תאריך לא תקין`);
  if (!/^https:\/\//.test(x.url || "")) bad.push(`news ${x.id}: קישור לא תקין`);
  for (const t of x.terms || []) if (!ids.has(t)) bad.push(`news ${x.id}: מונח שלא קיים: ${t}`);
}
for (const t of terms) if (t.source_url && !/^https:\/\//.test(t.source_url)) bad.push(`${t.id}: קישור לא תקין`);
const ran = snap.research.find(x => x.id === "notes")?.last_run, age = (Date.now() - Date.parse(ran + "T00:00:00Z")) / 864e5;
if (process.argv.includes("--fresh") && !(age < 2.5)) bad.push(`המחקר היומי לא עדכן מאז ${ran}`);
console.log(bad.length ? bad.join("\n") : `תקין: ${terms.length} מונחים, ${cats.size} קטגוריות, ${read(index.bodies).length} כוכבי לכת, ${snap.news.length} ידיעות, עדכון אחרון ${ran}`);
process.exit(bad.length ? 1 : 0);
