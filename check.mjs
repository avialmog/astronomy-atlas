// בודק את בסיס הידע לפני פרסום:  node check.mjs
import { readFileSync } from "node:fs";
const read = f => JSON.parse(readFileSync(new URL("data/" + f, import.meta.url)));
const index = read("index.json"), bad = [], ids = new Map(), cats = new Set(index.categories.map(c => c.id));
const terms = index.terms.flatMap(f => read(f).map(t => ({ ...t, file: f })));
for (const t of terms) {
  for (const k of ["id", "he", "en", "cat", "def_he", "def_en"]) if (!t[k]?.trim?.()) bad.push(`${t.file}: ${t.id || t.he}: חסר ${k}`);
  if (!/^[a-z0-9-]+$/.test(t.id || "")) bad.push(`${t.id}: מזהה לא תקין`);
  if (ids.has(t.id)) bad.push(`${t.id}: מופיע פעמיים`); ids.set(t.id, t);
  if (!cats.has(t.cat)) bad.push(`${t.id}: קטגוריה לא מוכרת ${t.cat}`);
  if (!/[א-ת]/.test(t.he + t.def_he) || /[א-ת]/.test(t.en + t.def_en)) bad.push(`${t.id}: עברית ואנגלית התחלפו`);
}
for (const t of terms) for (const s of t.see || []) if (!ids.has(s)) bad.push(`${t.id}: קישור למונח שלא קיים: ${s}`);
for (const n of read(index.near)) if (!ids.has(n.term)) bad.push(`near-earth: ${n.term} לא קיים`);
console.log(bad.length ? bad.join("\n") : `תקין: ${terms.length} מונחים, ${cats.size} קטגוריות, ${read(index.bodies).length} כוכבי לכת`);
process.exit(bad.length ? 1 : 0);
