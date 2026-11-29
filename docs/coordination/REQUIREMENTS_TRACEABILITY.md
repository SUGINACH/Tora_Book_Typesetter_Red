# מטריצת עקבות דרישות (RTM)

> **קובץ מחולל — אין לערוך ידנית.** מקור הדרישות: `spec/01_MASTER_SPECIFICATION.md` · ציטוטים: `red-build/tests/**`, `tools/**` · סיווגים ידניים: `docs/coordination/rtm/status.json` (אופציונלי). הרצה מחדש: `node tools/rtm/gen-rtm.js`; בדיקה שהמסמך עדכני: `node tools/rtm/gen-rtm.js --check`.
> **"מצוטטת" אינה "מאומתת":** `CITED` פירושו שקובץ בדיקה או כלי מזכיר את הדרישה; `UNCITED` — שאף קובץ אינו מזכיר אותה (אין בכך כדי לומר שאינה ממומשת). סטטוס סופי — `VERIFIED`, `IMPLEMENTED-UNVERIFIED`, `PARTIAL`, `MISSING`, `OBSOLETE`, `WAIVED` — נקבע לפי D-120 בקובץ הסיווג, ולא אוטומטית.

## סיכום

| מדד | ערך |
|---|---|
| דרישות (מזהים ייחודיים במפרט) | 75 |
| מוגדרות בשורת טבלה / מוזכרות בלבד | 74 / 1 |
| מצוטטות בקובץ בדיקה או כלי אחד לפחות | 37 |
| ללא ציטוט | 38 |
| עם סיווג ידני | 0 |

### לפי אשכול

| אשכול | דרישות | מצוטטות | ללא ציטוט | עם סיווג ידני |
|---|---|---|---|---|
| `REQ-BAL` | 11 | 1 | 10 | 0 |
| `REQ-EXP` | 4 | 3 | 1 | 0 |
| `REQ-FN` | 8 | 1 | 7 | 0 |
| `REQ-GOV` | 12 | 2 | 10 | 0 |
| `REQ-HDR` | 6 | 4 | 2 | 0 |
| `REQ-LB` | 7 | 6 | 1 | 0 |
| `REQ-ORN` | 8 | 8 | 0 | 0 |
| `REQ-PAR` | 7 | 7 | 0 | 0 |
| `REQ-PAR-ST` | 4 | 0 | 4 | 0 |
| `REQ-UI` | 8 | 5 | 3 | 0 |

## הטבלה המלאה

| מזהה | דרישה (תקציר) | מקור | בדיקות וכלים שמצטטים | סטטוס | הערה |
|---|---|---|---|---|---|
| `REQ-BAL-01` | Candidate search **מודד קיבולת justify לפני/אחרי** (capacityBefore/capacityAfter) ואת השלכת הבלוק הבא (H3/full-width) — לא רק Δ גובה נאיבי; עונש overf | עמוד 376 V23 trace; V4 penalty; Claude § | — | UNCITED |  |
| `REQ-BAL-02` | איזון בסוף פרק + לפני H3: Δ≤5px; פסקאות שלמות > שורות > ריווח > מרווח־בין־פסקאות (סדר העדפויות של Spec §10.2). | Spec §10 `[מ-מ]` | — | UNCITED |  |
| `REQ-BAL-03` | `balance-chapter-end` mode ∈ {balance, stretch, natural} — מנגנון מלא (היה ב־Green; אבד ב־Orange) + פקד + מפתח + בדיקה. | Monster §10.1 "אבד" `[מ-מ]` | — | UNCITED |  |
| `REQ-BAL-04` | `allow-terminal-residual-fallback` — שחזור מלא מ־Green (CSS class קיים ב־Orange בלי מנגנון). | Monster §5.2 `[מ-ק]` | — | UNCITED |  |
| `REQ-BAL-05` | Rebalance2 אחרי cross-paragraph-parens (מ־Gold) — אם עטיפת סוגריים שינתה גובה אחרי איזון → rerun איזון לאותו בלוק. | Gold unique `[מ-ק]` | — | UNCITED |  |
| `REQ-BAL-06` | AutoQuality (מ־Gold, שלם רק בו): compress/stretch word-spacing 0.95–1.05, letter/heading spacing, shared-load, thresholds; **פאנל UI מלא (18 פקדים) +  | Monster §10.1, §6.2 `[מ-ק]` | 1: `s5-s6.test.js` | CITED |  |
| `REQ-BAL-07` | StretchPageToBottom: מניעת overshoot מעל 20px (שלושת containment של ch3p4/ch3p17/ch72p9); re-fit pass אחרי flushFootnotes: אם חורג מ־remPageHeight−res | Z.ai §6.1; Claude §6.2(3) `[מ-מ]` | — | UNCITED |  |
| `REQ-BAL-08` | Unified retreat loop (B11): הגנת סוגריים ↔ widow/orphan ↔ איזון ↔ כותרות — לולאה מאוחדת עם מטריצת הגנות (Claude §2.5.4): כל הזזת חיתוך מחילה מחדש את * | V23 catalog row "הגנת סוגריים ↔ אלמנות"; | — | UNCITED |  |
| `REQ-BAL-09` | Rollback integrity: snapshot-rollback משחזר also footnote positions, side notes, heading state, inserted ornaments/dividers; ornament שהוסר לא נספר בא | Orange headingDividerState `forgetHeadin | — | UNCITED |  |
| `REQ-BAL-10` | Club/widow penalties כחלק מ־DP (לא post-hoc): ≥2 שורות בראש/תחתית טור; heading escort ≥2; H7 לא נבדק. | Spec §3.2(4,10); Z.ai כלל 8 `[מ-מ]` | — | UNCITED |  |
| `REQ-BAL-11` | P2.5 extended: איזון גם לפני H4/H6 (לא רק H3) לפי מפת דרכים V18 — לבדוק סטטוס `implemented/replaced/obsolete` עם ראיה לפני יישום. | Master register §9.3 `[פ]` | — | UNCITED |  |
| `REQ-EXP-01` | PDF: bookmarks, clickable TOC, real text, crop marks toggle, **זהה לחלוטין ל־live DOM** (המשתמש: "אין משמעות לתיקון חלקי… מסמך הייצוא זהה לחלוטין"). | parity test: DOM vs print-CSS rects ≤0.5 | 1: `s12-export.test.js` | CITED |  |
| `REQ-EXP-02` | Standalone HTML: single-file, base64 fonts subset, embedded SVG/CSS vars, dir=rtl, @page rules, paginated. | file opens offline identically | 1: `s12-export.test.js` | CITED |  |
| `REQ-EXP-03` | Export ZIP (packerandconfigurator lesson: regex replacement robustness) + JSON settings export incl. shaar boxes. | unpack roundtrip | — | UNCITED |  |
| `REQ-EXP-04` | Fonts: `ensureBuiltinFontsLoaded()` (Promise.all fonts.load) לפני מדידה ראשונה; `getFontVal()` anti-generic-serif; **self-hosted fonts repo + offline  | network-intercept test: 0 external reque | 1: `s12-export.test.js` | CITED |  |
| `REQ-FN-01` | Footnote space reservation: `getFootnotesReservedHeight()` מחשב **גם** הערות בפסקה הנמדדת כעת (V2/V4 lesson; F-17 formula unification probe≠reserved). | Integration_rec §5; Claude F-17 `[מ-מ]` | — | UNCITED |  |
| `REQ-FN-02` | הערה ארוכה מעמוד: policy פיצול גוף ההערה לעמוד הבא **עם שמירת סמן/סדר/מבנה** (המשתמש ביקש לחקור); fallback: הזזת ההערה כולה + סימון המשך. | V23 handoff §D `[מ-מ]` | 1: `s5-s6.test.js` | CITED |  |
| `REQ-FN-03` | Endnotes: עמודי "הערות/(המשך)" בסוף חלק; חלוקה אוטומטית; מונים נפרדים; כותרת+עיטורי צד; font/align נפרדים (`f-note-body`,`s-note-body`). | Spec §3.1.7; Claude §6.3 `[מ-מ]` | — | UNCITED |  |
| `REQ-FN-04` | Side notes (H7): anchor ל־token; push-down עם minTop לכל הערה; ניקוי `pagePendingNotes` אחרי balanceColumns; צבירת H7 רצופות; reposition אחרי הזזת פסק | Claude §6.2(6); Z.ai `[מ-מ]` | — | UNCITED |  |
| `REQ-FN-05` | h7-conversion audit מדויק: בדיקה ביחס לכל פסקה בנפרד (המשתמש תיקן: "טקסט כותרת הצד קיים גם בגוף הטקסט" → false positive); קישור token-ID. | Z.ai session1; V21 transcript `[מ-מ]` | — | UNCITED |  |
| `REQ-FN-06` | Footnote marker styles: עילי/סוגריים/כוכביות; אות עברית+גרש; reset policies; 1/2 columns; separator rule styles. | Spec §6.4; Mapping §פנייה2 `[מ-מ]` | — | UNCITED |  |
| `REQ-FN-07` | fn-layout-mode ∈ {block, continuous} — continuous מ־V21 ported (כתם בלבד ב־IMUD; מלא בצבע) — להשלים + בדיקות 70-footnotes-continuous של IMUD. | Monster §4.2, §8.2 `[מ-ק]` | — | UNCITED |  |
| `REQ-FN-11` | (מוזכרת בלבד, אין לה שורת טבלה) |  | — | UNCITED |  |
| `REQ-GOV-01` | Step-by-step trace: events+labels+snapshots+deltas per stage; lifecycle states (created/correction-blocked/correction-reverted/became-observable-later | trace schema v2 validation; no-op proof | — | UNCITED |  |
| `REQ-GOV-02` | Canonical run: `very_long_test_text.txt` (sha256 `5e73b913…`) בשתי תצורות (default/ornaments); short fixtures משלימים; chapter isolation (H2) **כבדיקת | CI gates | — | UNCITED |  |
| `REQ-GOV-03` | Determinism: repeat-render hash equality; baseline regression **בין commits** (נפרד מrepeat); fingerprint (Chromium/Playwright/fonts/input) בדוח. | expected_baseline.json update PR flow | — | UNCITED |  |
| `REQ-GOV-04` | **Three-layer contract:** כל הגדרה = פקד(index.html) ↔ מפתח(default_settings.json) ↔ מנגנון(typesetter/app) ↔ בדיקה(settings-effect). CI: dead-control | `test:settings-consistency` fails on any | 3: `s10-ui.test.js`, `s11-extensions.test.js`, `gen-ui-bindings.js` | CITED |  |
| `REQ-GOV-05` | Settings application audit: value → computed style/DOM → measured effect (למשל "רוחב 40%" → רוחב ה־rect בפועל). | settings-verification kind active | — | UNCITED |  |
| `REQ-GOV-06` | Coverage accounting: כל עמוד מסווג evaluated/excluded(reason)/not-evaluated; 17/18 `.page-body-flow` missing **חייבים הסבר**; לא מציגים "כיסוי מלא" בל | coverage gate in report | — | UNCITED |  |
| `REQ-GOV-07` | Causality discipline: predicate לפני/אחרי לכל ממצא חשוב; counterfactual experiment לפני שינוי אלגוריתם; אסור להגדיל timeout עיוור/להשבית אבחון כדי להפ | protocol checklist per fix commit | — | UNCITED |  |
| `REQ-GOV-08` | User workflow prefs: להפעיל CI, למסור קישורים, **לא להמתין** (polling); המשתמש יודיע על סיום; אז בודקים logs/artifacts. | documented in AGENTS/AI_WORKFLOW | — | UNCITED |  |
| `REQ-GOV-09` | Branch policy: אין למזג V23↔V21 ישירות; עבודת המיזוג מתבצעת על ענף `UNIFIED` חדש בלבד עם provenance tracked (Orange model: commit-per-feature + test). | PROVENANCE.md per port | — | UNCITED |  |
| `REQ-GOV-10` | File safety: אין למחוק לפי שם/גודל; references-map קודם (`decorations.js` פעיל!); heritage → archive בלבד. | LAYOUT_DEPENDENCY_MAP maintained | — | UNCITED |  |
| `REQ-GOV-11` | Editing recommendations system (V23 שלב 7): הצעות עריכה טקסטואליות **רק עם הוכחת היתכנות** (dry-run reflow) — לא המלצה ללא אימות. | feasibility-proof test | 1: `s11-extensions.test.js` | CITED |  |
| `REQ-GOV-12` | Security & hygiene: CSP, SVG sanitize, file validation pipeline, reduce globals, XSS regression suite (SECURITY.md open items re-audited). | security tests | — | UNCITED |  |
| `REQ-HDR-01` | Verso/Recto עצמאי מלא: 3×2 עמדות, תוכן/יישור/גופן/רוחב% לכל אחד; ירושה `same_as_odd/same_as_even` עם גידוע מעגליות (Orange c49b79e ✓). | V4 + Orange `[מ-ק]` | 1: `s9-headers.test.js` | CITED |  |
| `REQ-HDR-02` | Sources: book name (auto split לפי מקף first/last), H1 (mode: main/full — `hdr-h1-title-mode`), H2, page#, first-word/last-word of page, custom text;  | V4; Orange extractH1TitleMain; IMUD fill | — | UNCITED |  |
| `REQ-HDR-03` | `page-num-initial-value` (V1 recovery; Orange wired) + start-idx + per-type count/show (shaar/toc). | Integration_rec §5.1; Orange `[מ-מ]` | 1: `s9-headers.test.js` | CITED |  |
| `REQ-HDR-04` | Folio frame: none/circle/square/parenthesis/floral; positioning bottom-center/outer/top/in-header/none. | Mapping פנייה 2 (10) `[מ-מ]` | 1: `s9-headers.test.js` | CITED |  |
| `REQ-HDR-05` | TOC: כללי+מפורט; per-level show/inline/group; clickable PDF bookmarks; leader dots; page labels (עברי/decimal per section). | Spec §3.1.8, §13.1 `[מ-מ]` | 1: `s9-headers.test.js` | CITED |  |
| `REQ-HDR-06` | pg header separator line (none/gray/black) between header and body. | Claude §6.3 `[מ-מ]` | — | UNCITED |  |
| `REQ-LB-01` | Measurement API יחידה `measureLines(text, widthPx, fontSpec, opts)`; **אין `offsetHeight` מפוזר**; מימוש A=DOM, B=Math (HarfBuzz WASM + font metrics)  | Claude §6.5 step1; V23 Chat_07 שלב א/ב ` | 2: `s12-export.test.js`, `typography.test.js` | CITED |  |
| `REQ-LB-02` | שבירת שורות אופטימלית (Knuth-Plass: box/glue/penalty) עם badness/looseness מרובים; **אין מק־סוף־שורה** (no hyphenation בספרות תורנית). | Upgrade_plan §2; Spec §9.2 `[מ-מ]` | 1: `typography.test.js` | CITED |  |
| `REQ-LB-03` | הגנת מילים: צמדי NBSP ל־אות הערה+מילה, גרש/גרשיים, ר"ת, מקור+סוף־משפט מינימלי; זוג קשור שרוחבו > רוחב הטור — **מבטלים את הקשירה** (לא גלישה). | Claude §6.2(5); V23 note-marker-line-bre | 1: `typography.test.js` | CITED |  |
| `REQ-LB-04` | \uE000 אטומי: רווחים בתוך `[...]` מוחלפים בתו מוגן **למדידה בלבד**; ההערה תופסת רוחב סמן במדידה; לעולם אינה נקרעת בין טורים/עמודים. | V3/V4 breakthrough; Integration_rec §2b  | 2: `parser.test.js`, `typography.test.js` | CITED |  |
| `REQ-LB-05` | חלון מילה ראשונה: Drop-word מיושר **קצה־עליון לגוף** (לא baseline); Inline/Bold/None; 1–2 מילים; סף שורות; לא חל על פסקה < סף. | Claude §6.3 "גובה מילה ראשונה" `[מ-מ]` — | 1: `typography.test.js` | CITED |  |
| `REQ-LB-06` | Last-line align: center (default)/right/stretch — `body-last-line-align` קשור לפקד (wiring ב־Orange ✓). | V4 + Orange `[מ-ק]` | — | UNCITED |  |
| `REQ-LB-07` | Runt protection: שורה אחרונה של פסקה חתוכה ≥50% רוחב (ברירת מחדל); p-end לא נבדק; **RTL: rect.right−colRect.left ולא rect.width**; מדידה עם `Range.get | Z.ai כללים 5–7 `[מ-מ]` | 1: `typography.test.js` | CITED |  |
| `REQ-ORN-01` | Ornament fit-to-text (H2 width, H3 side height) — **מדידת DOM/JS** (CSS fit-content נכשל); sync re-fit בלי shift; מקור אחד לשליטה (F-09: אין `!importa | V3/V4; Claude F-09/F-21 `[מ-מ]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-02` | H2 ornament scope (`h2-orn-scope`): סימן בלבד / כותרת בלבד / שניהם; מצבי עיטור עצמאיים (עליון/תחתון לסימן + צדדיים לכותרת — V4). | Gold/Green/Orange `[מ-ק]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-03` | Chapter-end ornament (פירמידת וילנא/רומח/שושנתא/סלסול/תמונה/ללא) + התאמת גובה לתקציב הפנוי; לא חוסם שער גאומטרי. | Spec §6.7; Master §9 `[מ-מ]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-04` | Heading dividers H3–H6 (מ־Gold, משודרג ב־Orange: fits() מדידה מראש **בכל** אתרי ההוספה, בלי עיטור בראש טור/עמוד ריק, rollback-aware) + shaar main/sub  | Orange §4.4(7,8) `[מ-ק]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-05` | Shaar boxes: drag+resize, per-shaar-id persistence (`shaarBoxSavedPositions[type][id]`), embedded `box` בייצוא JSON (V4), ייחודיות id בכלי האריזה (ind | V4; Claude §6.2(8) `[מ-מ]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-06` | Theme sets in picker: שערי JSON מאוחדים לפי מספר ערכה ("1 שער ראשי/משנה/אחורי"), תמונה מהראשי; כפתור "הצג שער משנה"; preview ויזואלי (שם+תמונה, לא רק  | Mapping פנייה 2 (1.1,1.2) + V21 transcri | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-07` | JPG/PNG shaars support (`wrapShaarMedia`) + SVG; manifest-less folder import (V2 webkitdirectory). | V2/V4 `[מ-מ]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-ORN-08` | Backgrounds panel merged into themes panel (3 סוגי עמודים: רגיל/פתיחת הקדמה/פתיחת סימן; color/texture/image+opacity; insets במ"מ). | Mapping פנייה 2 (6) `[מ-מ]` | 1: `s8-decoration.test.js` | CITED |  |
| `REQ-PAR-01` | Header lexer (DFA) מבודד מטא־דאטה **רק בפתיח** (עד שורה ריקה/כותרת ראשונה); שורה כמו `נושא - דין סוכה ישנה` באמצע המסמך **נשארת פסקה**. | Upgrade_plan §1 `[מ-מ]` (המשתמש אישר את  | 4: `negative-controls.test.js`, `source-oracle.js`, `source-families.test.js` +1 | CITED |  |
| `REQ-PAR-02` | Balanced bracket scanner (מחסנית) להערות `[...]` כולל קינון `[א [ב] ג]` וחריגות; זיהוי טווחים חוצי פסקה/טור/עמוד; ספירת עומק לכל מיקום. | V23 Chat_01 פניות 1–7 (המשתמש דרש חקירה  | 1: `parser.test.js` | CITED |  |
| `REQ-PAR-03` | Block tokenizer: H0–H7 (מקף חובה `-`/`–`/`—`; בלי מקף = פסקה **בשקט**), P, endnote (`הערת סיום -`), editorial (`##…##` מוסר לחלוטין), side-note (H7). | Spec §7 `[מ-מ]` | 2: `source-oracle.js`, `parser.test.js` | CITED |  |
| `REQ-PAR-04` | רצף הערות `[א][ב]`: כל זוג הופך להערה נפרדת; נבדק מול מקור הטקסט לפני סיווג כבאג. | V23 handoff §D `[מ-מ]` | 1: `parser.test.js` | CITED |  |
| `REQ-PAR-05` | ניקוי תווים: U+E000 פנימי מוסר לפני render; PUA אחר — checklist מפורט; נרמול גרשים/מרכאות (normalizeText תוקן ב־Z.ai session 2). | Spec §9.5; Z.ai handoff `[מ-מ]` | 1: `parser.test.js` | CITED |  |
| `REQ-PAR-06` | Custom Text Styles (JSON): trigger (linePrefix/inlineMarker/combinator AND/OR), layoutMode ∈ {regular, full-width, side-note, footnote, endnote, new-l | Spec §8 `[מ-מ]` | 1: `s11-extensions.test.js` | CITED |  |
| `REQ-PAR-07` | ייבוא DOCX: Heading1–7 → `כותרת N - …`, footnotes → `[...]`, body → פסקה; פליין־טקסט בעורך. | Spec §12.3 `[מ-מ]` | 1: `s11-extensions.test.js` | CITED |  |
| `REQ-PAR-ST-01` | Global paren pre-pass **לפני** עימוד (לא post-fix): scope map לכל מיקום (open/close depth, owner paragraph, cross-boundary flags). | scope map == manual verification sample | — | UNCITED |  |
| `REQ-PAR-ST-02` | Styling inside parens applied **before measurement** (גופן/סגנון קובעים גובה) — שלב א' בתוכנית המשתמש; אותו מנגנון למדידה ולתצוגה (שלב ב'). | captureParenFontCounterfactual: 0 diverg | — | UNCITED |  |
| `REQ-PAR-ST-03` | Round brackets חוצי פסקה/טור/עמוד: סגנון נמשך עקבי; 3 closing-without-opening — אמת מול מקור לפני תיקון (לא לתקן אוטומטית!). | classification report | — | UNCITED |  |
| `REQ-PAR-ST-04` | Square brackets: המרה להערות עקבית; square-bracket-scope/unmatched kinds; prefix 10→5 normalization + quote-normalization lessons (Z.ai fix list). | conversion conservation | — | UNCITED |  |
| `REQ-UI-01` | 4 tabs: עורך / הגדרות / **בדיקה** / תצוגה; פאנלים מתקפלים (accordion); בוררים ויזואליים עם תמונה+שם. | tab navigation E2E | 1: `s10-ui.test.js` | CITED |  |
| `REQ-UI-02` | Retypeset policy: שינויים קלים (theme/bg/shaar) debounced ~350ms; שינויים כבדים → כפתור ⚡ "עדכן ועמד מחדש" מהבהב; **אין עימוד אוטומטי מכל בקרה** (F-06 | call-graph audit: 0 indirect typesetDocu | 1: `s10-ui.test.js` | CITED |  |
| `REQ-UI-03` | Engine ב־Worker; progress bar "עמוד X/Y"; UI לא תוקע; מסמך 1,000 עמודים תחת 60s (goal) — מדידה לפני אופטימיזציה (F-18). | perf budget test | — | UNCITED |  |
| `REQ-UI-04` | Paste area: plain-text, מוני עמוד (⏎ markers) **לא מיוצאים** (F-01 lesson), ספירת תווים/שורות, ייבוא TXT/DOCX, ניקוי. | editor tests | — | UNCITED |  |
| `REQ-UI-05` | Preview: גלילה אנכית/אופקית, זום (Ctrl+wheel/fit-width), קפיצה بمספר/TOC, סנכרון סמן↔עמוד, לחיצה על עמוד = גלילה אליו. | E2E | 1: `s10-ui.test.js` | CITED |  |
| `REQ-UI-06` | Debug per-page download button (V21 request: כפתור בכל עמוד שמוריד את כל הפרטים) + highlightIssue (כלל 2 Working_rules) + names בעברית (GEOM_KIND_NAME | ui-e2e | 1: `s10-ui.test.js` | CITED |  |
| `REQ-UI-07` | Settings panels: scrollable, searchable (סרגל חיפוש הגדרות), reset-to-default per field, template save/load (HTML מלא + JSON). | tests | 2: `s10-ui.test.js`, `gen-ui-bindings.js` | CITED |  |
| `REQ-UI-08` | No auto-error popups for unsupported files (§9.4); clear Hebrew messages; accessibility pass (ARIA/labels/contrast — ACCESSIBILITY.md open items with  | axe-core scan budget | — | UNCITED |  |
