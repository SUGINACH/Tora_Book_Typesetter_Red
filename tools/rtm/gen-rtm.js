#!/usr/bin/env node
// tools/rtm/gen-rtm.js — builds docs/coordination/REQUIREMENTS_TRACEABILITY.md (D-120). Zero dependencies, deterministic.
//   node tools/rtm/gen-rtm.js          write the document
//   node tools/rtm/gen-rtm.js --check  exit 1 if the committed document is not what this generator produces
// Inputs: the requirement table rows of spec/01_MASTER_SPECIFICATION.md; REQ-* citations in red-build/tests/** and tools/**;
// optional manual classifications in docs/coordination/rtm/status.json (see docs/coordination/rtm/README.md).
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', '..');
const SPEC = path.join(ROOT, 'spec', '01_MASTER_SPECIFICATION.md');
const OUT = path.join(ROOT, 'docs', 'coordination', 'REQUIREMENTS_TRACEABILITY.md');
const STATUS = path.join(ROOT, 'docs', 'coordination', 'rtm', 'status.json');
const TEST_ROOTS = ['red-build/tests', 'tools'];
const ID_RE = /REQ-[A-Z]+(?:-[A-Z]+)?-\d+/g;
const ALLOWED = ['VERIFIED', 'IMPLEMENTED-UNVERIFIED', 'PARTIAL', 'MISSING', 'OBSOLETE', 'WAIVED'];

function walk(dir, out) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir).sort()) {
    if (name === 'node_modules' || name === 'artifacts' || name === 'fixtures' || name === '.git') continue;
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (/\.(js|mjs|cjs)$/.test(name)) out.push(full);
  }
}
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');
const cell = (s, n) => String(s || '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim().slice(0, n);
const idNum = (id) => parseInt(id.match(/(\d+)$/)[1], 10);
const cluster = (id) => id.replace(/-\d+$/, '');

// 1) requirements: table rows first, any other mention second
const specText = fs.readFileSync(SPEC, 'utf8');
const defined = new Map();
for (const line of specText.split('\n')) {
  const m = line.match(/^\|\s*(REQ-[A-Z]+(?:-[A-Z]+)?-\d+)\s*\|/);
  if (!m || defined.has(m[1])) continue;
  const cells = line.split(' | ').map((c) => c.replace(/^\||\|$/g, '').trim());
  defined.set(m[1], { text: cells[1] || '', source: cells[2] || '' });
}
const all = new Set(specText.match(ID_RE) || []);
const mentionedOnly = [...all].filter((id) => !defined.has(id));
const ids = [...all].sort((a, b) => (cluster(a) < cluster(b) ? -1 : cluster(a) > cluster(b) ? 1 : idNum(a) - idNum(b)));

// 2) citations in tests and tools
const files = [];
for (const r of TEST_ROOTS) walk(path.join(ROOT, r), files);
const cited = new Map();
for (const f of files.sort()) {
  if (rel(f).startsWith('tools/rtm/')) continue;
  const found = new Set(fs.readFileSync(f, 'utf8').match(ID_RE) || []);
  for (const id of found) { if (!cited.has(id)) cited.set(id, []); cited.get(id).push(rel(f)); }
}

// 3) manual classifications (owners: agent 2 implementation, agent 4 evidence, project owner waivers)
let manual = {};
if (fs.existsSync(STATUS)) manual = JSON.parse(fs.readFileSync(STATUS, 'utf8')).requirements || {};
const bad = Object.entries(manual).filter(([, v]) => !ALLOWED.includes(v.status));
if (bad.length) { console.error('status.json: invalid status for ' + bad.map(([k]) => k).join(', ')); process.exit(2); }
const unknownIds = Object.keys(manual).filter((k) => !all.has(k));
if (unknownIds.length) { console.error('status.json: unknown requirement ids: ' + unknownIds.join(', ')); process.exit(2); }

// 4) document
const statusOf = (id) => (manual[id] ? manual[id].status : cited.has(id) ? 'CITED' : 'UNCITED');
const total = ids.length, citedN = ids.filter((i) => cited.has(i)).length;
const lines = [];
lines.push('# מטריצת עקבות דרישות (RTM)', '');
lines.push('> **קובץ מחולל — אין לערוך ידנית.** מקור הדרישות: `spec/01_MASTER_SPECIFICATION.md` · ציטוטים: `red-build/tests/**`, `tools/**` · סיווגים ידניים: `docs/coordination/rtm/status.json` (אופציונלי). הרצה מחדש: `node tools/rtm/gen-rtm.js`; בדיקה שהמסמך עדכני: `node tools/rtm/gen-rtm.js --check`.');
lines.push('> **"מצוטטת" אינה "מאומתת":** `CITED` פירושו שקובץ בדיקה או כלי מזכיר את הדרישה; `UNCITED` — שאף קובץ אינו מזכיר אותה (אין בכך כדי לומר שאינה ממומשת). סטטוס סופי — `VERIFIED`, `IMPLEMENTED-UNVERIFIED`, `PARTIAL`, `MISSING`, `OBSOLETE`, `WAIVED` — נקבע לפי D-120 בקובץ הסיווג, ולא אוטומטית.', '');
lines.push('## סיכום', '', '| מדד | ערך |', '|---|---|');
lines.push('| דרישות (מזהים ייחודיים במפרט) | ' + total + ' |');
lines.push('| מוגדרות בשורת טבלה / מוזכרות בלבד | ' + defined.size + ' / ' + mentionedOnly.length + ' |');
lines.push('| מצוטטות בקובץ בדיקה או כלי אחד לפחות | ' + citedN + ' |');
lines.push('| ללא ציטוט | ' + (total - citedN) + ' |');
lines.push('| עם סיווג ידני | ' + ids.filter((i) => manual[i]).length + ' |', '');
const byCluster = new Map();
for (const id of ids) { const c = cluster(id); if (!byCluster.has(c)) byCluster.set(c, []); byCluster.get(c).push(id); }
lines.push('### לפי אשכול', '', '| אשכול | דרישות | מצוטטות | ללא ציטוט | עם סיווג ידני |', '|---|---|---|---|---|');
for (const [c, list] of byCluster) {
  const n = list.filter((i) => cited.has(i)).length;
  lines.push('| `' + c + '` | ' + list.length + ' | ' + n + ' | ' + (list.length - n) + ' | ' + list.filter((i) => manual[i]).length + ' |');
}
lines.push('', '## הטבלה המלאה', '', '| מזהה | דרישה (תקציר) | מקור | בדיקות וכלים שמצטטים | סטטוס | הערה |', '|---|---|---|---|---|---|');
for (const id of ids) {
  const d = defined.get(id) || { text: '(מוזכרת בלבד, אין לה שורת טבלה)', source: '' };
  const c = cited.get(id) || [];
  const names = c.slice(0, 3).map((f) => '`' + f.split('/').pop() + '`').join(', ') + (c.length > 3 ? ' +' + (c.length - 3) : '');
  lines.push('| `' + id + '` | ' + cell(d.text, 150) + ' | ' + cell(d.source, 40) + ' | ' + (c.length ? c.length + ': ' + names : '—') + ' | ' + statusOf(id) + ' | ' + cell(manual[id] && manual[id].note, 120) + ' |');
}
lines.push('');
const out = lines.join('\n');
if (process.argv.includes('--check')) {
  const cur = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
  if (cur !== out) { console.error('REQUIREMENTS_TRACEABILITY.md is not up to date: run node tools/rtm/gen-rtm.js'); process.exit(1); }
  console.log('RTM is up to date (' + total + ' requirements, ' + citedN + ' cited)');
} else {
  fs.writeFileSync(OUT, out);
  console.log('wrote ' + rel(OUT) + ': ' + total + ' requirements, ' + citedN + ' cited, ' + (total - citedN) + ' uncited');
}
