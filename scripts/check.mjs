// Checks every language file against English before anything can merge.
// Run: node scripts/check.mjs
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'content');
const read = (lang, file) => JSON.parse(readFileSync(join(dir, lang, file), 'utf8'));
const en = read('en', 'checklist.json');
const enKeys = Object.keys(en);
const problems = [];

// Things a translation must never add: links, web addresses, markup or script.
const banned = [
  [/https?:\/\//i, 'a web link'],
  [/www\./i, 'a web address'],
  [/[<>]/, 'HTML or markup'],
  [/javascript:/i, 'script'],
  [/\b[\w.+-]+@[\w-]+\.[\w.]+/, 'an email address'],
];

// The emergency numbers must survive translation unchanged.
const mustKeep = ['112', '1930', '1077', '100', '101', '102', '108'];

for (const lang of readdirSync(dir)) {
  const f = join(dir, lang, 'checklist.json');
  if (!existsSync(f)) continue;
  let data;
  try { data = read(lang, 'checklist.json'); } catch (e) { problems.push(`${lang}: not valid JSON (${e.message})`); continue; }
  for (const [k, v] of Object.entries(data)) {
    if (!enKeys.includes(k)) problems.push(`${lang}: "${k}" is not in the English file`);
    if (typeof v !== 'string') { problems.push(`${lang}: "${k}" must be text`); continue; }
    if (lang !== 'en' && v.trim() === '') continue; // untranslated lines are allowed; English shows instead
    for (const [re, what] of banned) if (re.test(v)) problems.push(`${lang}: "${k}" contains ${what}`);
    if (lang !== 'en' && en[k]) {
      for (const n of mustKeep) {
        const inEn = new RegExp(`(^|\\D)${n}(\\D|$)`).test(en[k]);
        const inT = new RegExp(`(^|\\D)${n}(\\D|$)`).test(v);
        if (inEn && !inT) problems.push(`${lang}: "${k}" lost the number ${n}`);
      }
    }
  }
}

if (problems.length) {
  console.error(`Found ${problems.length} problem(s):\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log(`All language files pass (${enKeys.length} lines in English).`);
