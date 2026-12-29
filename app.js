'use strict';
/* Tambour fan paint tool. Unofficial, offline-first. No accounts, no tracking. */

const DATA_URL = { colours: 'colours.json', products: 'products.json' };
const LS_KEY = 'tambour.v1';
const PAL_KEY = 'tambour.palettes.v1';
const SURFACES = ['walls', 'doorWall', 'door', 'ceiling', 'trim'];
const DATA_DATE = '28 December 2026';

const T = {
  he: {
    appTitle: 'צבעים', appSub: 'מניפת טמבור · כלי לא רשמי',
    searchPh: 'קוד או שם באנגלית…',
    hintInitial: '1,655 צבעים. הקלידו קוד (גם חלקי, למשל 1557) או שם באנגלית.',
    resultsCount: 'תוצאות: {n}',
    noResults: 'לא נמצא צבע מתאים. נסו קוד חלקי או שם באנגלית.',
    noColourData: 'לא פורסם צבע לקוד הזה',
    siblingNote: 'לקוד האח 1606P/T (BREATHLESS) מפורסם צבע #B1AAA7. זהו קוד נפרד, ולא הצבע של 1606P.',
    sharedHex: 'אותו ערך הקס גם אצל: {list}',
    code: 'קוד', nameEn: 'שם באנגלית', nameHe: 'שם בעברית', hex: 'הקס',
    compareA: 'להשוואה א׳', compareB: 'להשוואה ב׳', assignTo: 'שיוך למשטח',
    sourceLink: 'עמוד הצבע בטמבור',
    disclaimerShort: 'הצבעים להמחשה בלבד. ייתכנו הבדלים בין המסך לצבע בפועל. בנקודת המכירה יש להסתמך על המניפה הפיזית.',
    compareHint: 'שני צבעים זה מול זה. הקישו על משבצת כדי לבחור צבע.',
    chooseColour: 'בחירת צבע', pick: 'בחירה', clear: 'ניקוי',
    roomHint: 'תרשים חדר שטוח. הקישו על משטח או על שורה כדי לשייך צבע. זהו תרשים, לא הדמיה.',
    navPhoto: 'תמונה',
    photoHint: 'צלמו חדר או בחרו תמונה, בחרו צבע למשטח, והקישו או גררו על הקיר. הגוון והרוויה מוחלפים והצל נשאר. תצוגה מקדימה בלבד, לא התחייבות להתאמת צבע.',
    photoChoose: 'בחירת תמונה',
    photoShoot: 'צלם',
    photoModeAuto: 'מילוי',
    photoModeBrush: 'מברשת',
    photoModeErase: 'מחק',
    photoModePoly: 'צורה',
    photoBrush: 'גודל מברשת',
    photoOpacity: 'אטימות',
    photoPolyDone: 'סגירת צורה',
    photoPolyCancel: 'ביטול צורה',
    photoPolyNeed: 'צריך שלוש נקודות לפחות.',
    photoPolyHint: 'הקישו נקודות סביב המשטח, ואז סגרו את הצורה.',
    photoBrushHint: 'גררו על התמונה כדי להוסיף למשטח {k}.',
    photoEraseHint: 'גררו כדי להסיר מהמשטח {k}.',
    photoReset: 'איפוס אזורים',
    photoPrivate: 'התמונה נשארת במכשיר: אין העלאה, אין שרת, ועובד גם בלי קשר.',
    photoTol: 'סבילות (נקי ← → מוכתם)',
    photoStrength: 'עוצמת צבע',
    photoClean: 'ניקוי קצוות',
    photoCleanDone: 'הקצוות נוקו.',
    photoUndo: 'ביטול',
    photoRegions: 'אזורים: {n}',
    photoActive: 'משטח פעיל: {k}. הקישו על התמונה כדי להוסיף אזור.',
    photoNeedColour: 'למשטח {k} עדיין אין צבע. בחרו צבע, ואז הקישו על התמונה.',
    photoNoPhoto: 'בחרו תמונה כדי להתחיל.',
    photoLoadErr: 'לא הצלחתי לקרוא את התמונה. נסו תמונה אחרת.',
    photoNote: 'מילוי: הקשה אחת ממלאת את המשטח וסוגרת כתמים וחורים, אך משאירה בחוץ שקע, מתג וחלון. מברשת ומחק מתקנים מה שהמילוי פספס. צורה היא המפלט כשהמילוי לא מצליח.',
    photoScaled: 'התמונה הוקטנה ל-{w}×{h} לצורך מהירות.',
    paletteNamePh: 'שם הפלטה', savePalette: 'שמירת פלטה',
    saved: 'הפלטה נשמרה.', savedEmpty: 'הפלטה נשמרה, אך אין בה צבעים עדיין.',
    palettesHint: 'פלטות שמורות במכשיר. טעינה מחזירה את הצבעים לחדר.',
    noPalettes: 'אין פלטות שמורות עדיין. שייכו צבעים בחדר ואז שמרו פלטה.',
    load: 'טעינה', rename: 'שינוי שם', del: 'מחיקה', cancel: 'ביטול', ok: 'אישור',
    paletteLoaded: 'הפלטה נטענה לחדר.',
    renamePrompt: 'שם חדש לפלטה',
    delConfirm: 'למחוק את הפלטה?',
    walls: 'קירות', doorWall: 'קיר הדלת', door: 'דלת', ceiling: 'תקרה', trim: 'פסי גמר',
    floor: 'רצפה (לא נצבעת)',
    noColour: 'ללא צבע',
    calcRoom: 'מידות החדר', length: 'אורך (מ׳)', width: 'רוחב (מ׳)', height: 'גובה (מ׳)',
    doors: 'דלתות', doorW: 'רוחב דלת (מ׳)', doorH: 'גובה דלת (מ׳)',
    windows: 'חלונות', winW: 'רוחב חלון (מ׳)', winH: 'גובה חלון (מ׳)',
    trimLen: 'אורך פסי גמר (מ׳)', trimH: 'גובה פס גמר (מ׳)', coats: 'שכבות צבע עליון',
    textured: 'משטח מחוספס (טיח/שפריץ), חל על סופרקריל מ.ד',
    incCeil: 'כולל תקרה', incTrim: 'כולל פסי גמר', incDoors: 'כולל דלתות',
    calcPaint: 'צבע ופריימר', topcoat: 'צבע עליון', primer: 'פריימר', variant: 'גוון בסיס',
    covTop: 'כיסוי צבע עליון (מ״ר/ל׳)', covPrime: 'כיסוי פריימר (מ״ר/ל׳)',
    canSizes: 'מידות פחיות (ל׳)',
    areas: 'שטחים', wallGross: 'קירות (ברוטו)', openings: 'פחות פתחים (דלתות וחלונות)',
    wallNet: 'קירות נטו', trimArea: 'פסי גמר', areaTotal: 'שטח לצבע עליון', areaPrimer: 'שטח לפריימר',
    result: 'תוצאה', litres: 'ליטרים', cans: 'פחיות', litresShort: 'ל׳',
    practical: 'מקדם מעשי 0.75 (הדפים מציינים כ-75% מהכיסוי המחושב)',
    covUsed: 'כיסוי בשימוש', perTwoCoats: 'ליטר לשטח, מערכת שתי שכבות',
    perOneCoat: 'ליטר לשטח, שכבה אחת',
    badgeSheet: 'מהדף', badgeUnv: 'לא מאומת', badgeOverride: 'עקיפה',
    canNote: 'מידות הפחיות הן ברירת מחדל לא מאומתת. עדכנו לפי מה שנמכר בחנות.',
    doorNote: 'מידות דלת וחלון הן ברירת מחדל לא מאומתת. עדכנו למידות בפועל.',
    trimNote: 'גובה פס גמר 0.08 מ׳ הוא ברירת מחדל לא מאומתת.',
    texturedApplied: 'הופעל חצי כיסוי בגלל משטח מחוספס (סופרקריל מ.ד).',
    texturedNotApplied: 'למוצר הזה אין נתון חצי כיסוי על משטח מחוספס, ולכן המתג לא משפיע.',
    acrynolNote: 'אקרינול הוא לבן בלבד. הדף מציין שהוא אינו מחסל עובש קיים; יש לנקות קודם בתמיסת פטרייה.',
    primeAreaNote: 'הפריימר מחושב על הקירות (והתקרה אם נבחרה), לא על פסי גמר ודלתות.',
    shopping: 'רשימת קניות', copy: 'העתקה', saveFile: 'שמירה לקובץ', copied: 'הועתק ללוח.',
    shopTitle: 'רשימת קניות לצביעה',
    shopColours: 'צבעים', shopProducts: 'מוצרים', shopNote: 'הצבעים להמחשה בלבד. יש לאמת מול המניפה הפיזית בנקודת המכירה.',
    noColoursAssigned: 'לא שויכו צבעים לחדר.',
    about: 'אודות', navColours: 'צבעים', navCompare: 'השוואה', navRoom: 'חדר', navCalc: 'מחשבון', navPalettes: 'פלטות',
    aboutTitle: 'אודות הכלי',
    aboutWhat: 'כלי אישי לבחירת צבעים ולחישוב כמויות צבע ממניפת טמבור. עובד בלי אינטרנט לאחר הטעינה הראשונה. אין חשבונות, אין מעקב, אין פרסומות.',
    aboutProv: 'מקור הנתונים',
    aboutProvText: 'הצבעים אומתו מול נתוני המניפה של טמבור ב-28 בדצמבר 2026. נתוני הכיסוי נלקחו מהדפים הטכניים של טמבור שנקראו באותו יום. לכל מוצר מקושר הדף הטכני שלו.',
    aboutColours: 'צבעים במאגר: {n}. שמות בעברית מופיעים רק היכן שטמבור מפרסמת אותם.',
    aboutRules: 'כללי החישוב',
    aboutRulesList: [
      'כיסוי של צבע עליון בדף הטכני הוא לליטר עבור מערכת של שתי שכבות, ולא לשכבה אחת. פריימרים בדף הם לשכבה אחת.',
      'מוחל מקדם מעשי של 0.75, כי הדפים מציינים שהכיסוי המעשי הוא כ-75% מהמחושב.',
      'בסופרקריל מ.ד על משטח מחוספס הכיסוי כ-מחצית. אפשר לבחור זאת במחשבון.',
      'אקרינול הוא לבן בלבד ואינו מחסל עובש קיים.'
    ],
    aboutLimits: 'מה הכלי לא עושה',
    aboutLimitsList: [
      'לא מחשב שטחים מפורטים כמו פתחים לא מלבניים, נישות או עמודים.',
      'לא מחליף את הדף הטכני ולא את ייעוץ החנות.',
      'לא מבטיח שהצבע על המסך זהה לצבע בפועל.',
      'במצב תמונה ההחלפה היא תצוגה מקדימה: הגוון והרוויה מוחלפים והבהירות נשמרת, אבל המצלמה כבר שינתה את צבע הקיר, והמילוי עלול לגלוש על קו צל או על רהיט סמוך.'
    ],
    aboutAffil: 'כלי עצמאי ולא רשמי. לא הופק, לא אושר ולא בחסות טמבור. אין באתר לוגו של טמבור ולא נטען קשר כזה.',
    aboutUnverified: 'מספרים שאינם מהדף הטכני מסומנים בממשק כלא מאומתים, ואפשר לעקוף את הכיסוי לכל מוצר.',
    aboutInstall: 'אפשר להוסיף את הכלי למסך הבית מהתפריט של הדפדפן. לאחר הטעינה הראשונה הוא עובד גם בלי קליטה.',
    version: 'גרסה'
  },
  en: {
    appTitle: 'Colours', appSub: 'Tambour fan deck · unofficial tool',
    searchPh: 'Code or English name…',
    hintInitial: '1,655 colours. Type a code (partial is fine, e.g. 1557) or an English name.',
    resultsCount: 'Results: {n}',
    noResults: 'No match. Try a partial code or an English name.',
    noColourData: 'No colour published for this code',
    siblingNote: 'The sibling code 1606P/T (BREATHLESS) publishes #B1AAA7. That is a separate code, not the colour of 1606P.',
    sharedHex: 'Same hex value also on: {list}',
    code: 'Code', nameEn: 'English name', nameHe: 'Hebrew name', hex: 'Hex',
    compareA: 'Compare A', compareB: 'Compare B', assignTo: 'Assign to surface',
    sourceLink: 'Tambour colour page',
    disclaimerShort: 'Colours are for illustration only. The screen may differ from the paint you get. Use the physical fan at the point of sale.',
    compareHint: 'Two colours side by side. Tap a slot to pick a colour.',
    chooseColour: 'Choose a colour', pick: 'Pick', clear: 'Clear',
    roomHint: 'A flat room diagram. Tap a surface or a row to assign a colour. This is a diagram, not a simulation.',
    navPhoto: 'Photo',
    photoHint: 'Photograph a room or pick a photo, choose a colour for a surface, then tap or drag on the wall. Hue and saturation are replaced and the shading stays. A preview, not a promise that the paint will match.',
    photoChoose: 'Choose a photo',
    photoShoot: 'Take a photo',
    photoModeAuto: 'Fill',
    photoModeBrush: 'Brush',
    photoModeErase: 'Eraser',
    photoModePoly: 'Outline',
    photoBrush: 'Brush size',
    photoOpacity: 'Opacity',
    photoPolyDone: 'Close shape',
    photoPolyCancel: 'Clear shape',
    photoPolyNeed: 'Place at least three points.',
    photoPolyHint: 'Tap points around the surface, then close the shape.',
    photoBrushHint: 'Drag on the photo to add to the {k} surface.',
    photoEraseHint: 'Drag to remove from the {k} surface.',
    photoReset: 'Reset regions',
    photoPrivate: 'The photo stays on the device: no upload, no server, and it works with no signal.',
    photoTol: 'Tolerance (clean ← → stained)',
    photoStrength: 'Colour strength',
    photoClean: 'Clean edges',
    photoCleanDone: 'Edges cleaned.',
    photoUndo: 'Undo',
    photoRegions: 'Regions: {n}',
    photoActive: 'Active surface: {k}. Tap the photo to add a region.',
    photoNeedColour: 'The {k} surface has no colour yet. Pick a colour, then tap the photo.',
    photoNoPhoto: 'Choose a photo to start.',
    photoLoadErr: 'I could not read that photo. Try another one.',
    photoNote: 'Fill: one tap fills the surface and closes stains and holes, but leaves a socket, a switch and a window out. Brush and eraser fix what the fill missed. Outline is the escape hatch when the fill will not work.',
    photoScaled: 'The photo was scaled to {w}×{h} for speed.',
    paletteNamePh: 'Palette name', savePalette: 'Save palette',
    saved: 'Palette saved.', savedEmpty: 'Palette saved, but it has no colours yet.',
    palettesHint: 'Palettes are stored on this device. Loading one puts its colours back in the room.',
    noPalettes: 'No saved palettes yet. Assign colours in the room, then save a palette.',
    load: 'Load', rename: 'Rename', del: 'Delete', cancel: 'Cancel', ok: 'OK',
    paletteLoaded: 'Palette loaded into the room.',
    renamePrompt: 'New palette name',
    delConfirm: 'Delete this palette?',
    walls: 'Walls', doorWall: 'Door wall', door: 'Door', ceiling: 'Ceiling', trim: 'Trim',
    floor: 'Floor (not painted)',
    noColour: 'No colour',
    calcRoom: 'Room measurements', length: 'Length (m)', width: 'Width (m)', height: 'Height (m)',
    doors: 'Doors', doorW: 'Door width (m)', doorH: 'Door height (m)',
    windows: 'Windows', winW: 'Window width (m)', winH: 'Window height (m)',
    trimLen: 'Trim length (m)', trimH: 'Trim height (m)', coats: 'Topcoat coats',
    textured: 'Textured surface (render/spritz), applies to Supercryl M.D',
    incCeil: 'Include ceiling', incTrim: 'Include trim', incDoors: 'Include doors',
    calcPaint: 'Paint and primer', topcoat: 'Topcoat', primer: 'Primer', variant: 'Base variant',
    covTop: 'Topcoat coverage (m²/L)', covPrime: 'Primer coverage (m²/L)',
    canSizes: 'Can sizes (L)',
    areas: 'Areas', wallGross: 'Walls (gross)', openings: 'Less openings (doors and windows)',
    wallNet: 'Walls net', trimArea: 'Trim', areaTotal: 'Topcoat area', areaPrimer: 'Primer area',
    result: 'Result', litres: 'Litres', cans: 'Cans', litresShort: 'L',
    practical: 'Practical factor 0.75 (sheets state about 75% of calculated)',
    covUsed: 'Coverage used', perTwoCoats: 'per litre, two-coat system',
    perOneCoat: 'per litre, one coat',
    badgeSheet: 'sheet', badgeUnv: 'unverified', badgeOverride: 'override',
    canNote: 'Can sizes are an unverified default. Adjust to what the shop sells.',
    doorNote: 'Door and window sizes are an unverified default. Adjust to the real measurements.',
    trimNote: 'Trim height of 0.08 m is an unverified default.',
    texturedApplied: 'Half coverage applied for textured surface (Supercryl M.D).',
    texturedNotApplied: 'This product has no half-coverage figure for textured surfaces, so the toggle does nothing.',
    acrynolNote: 'Acrynol is white only. The sheet states it does not destroy existing mould; clean with a fungicide solution first.',
    primeAreaNote: 'Primer is calculated on the walls (and ceiling if included), not on trim or doors.',
    shopping: 'Shopping list', copy: 'Copy', saveFile: 'Save file', copied: 'Copied to clipboard.',
    shopTitle: 'Paint shopping list',
    shopColours: 'Colours', shopProducts: 'Products', shopNote: 'Colours are for illustration only. Check the physical fan at the point of sale.',
    noColoursAssigned: 'No colours assigned to the room.',
    about: 'About', navColours: 'Colours', navCompare: 'Compare', navRoom: 'Room', navCalc: 'Calculator', navPalettes: 'Palettes',
    aboutTitle: 'About this tool',
    aboutWhat: 'A personal tool for picking colours from a Tambour fan deck and working out how much paint to buy. It runs offline after the first load. No accounts, no tracking, no ads.',
    aboutProv: 'Where the data comes from',
    aboutProvText: 'The colours were verified against Tambour fan data on 28 December 2026. The coverage figures come from Tambour technical sheets read the same day. Each product links to its own sheet.',
    aboutColours: 'Colours in the dataset: {n}. Hebrew names appear only where Tambour publishes one.',
    aboutRules: 'How the numbers work',
    aboutRulesList: [
      'A topcoat coverage figure on the sheet is per litre for the two-coat system, not per coat. Primer figures are per single coat.',
      'A practical factor of 0.75 is applied, because the sheets state practical coverage is about 75% of calculated.',
      'Supercryl M.D on a textured surface covers about half. The calculator lets you switch that on.',
      'Acrynol is white only and does not kill existing mould.'
    ],
    aboutLimits: 'What it does not do',
    aboutLimitsList: [
      'It does not model irregular openings, alcoves or pillars.',
      'It does not replace the technical sheet or the advice at the shop.',
      'It does not promise that a screen colour matches the paint.',
      'In photo mode the swap is a preview: hue and saturation are replaced and lightness is kept, but the camera has already changed the wall colour, and the fill can bleed across a shadow line or nearby furniture.'
    ],
    aboutAffil: 'An independent, unofficial tool. Not made, approved or endorsed by Tambour. It carries no Tambour logo and claims no connection.',
    aboutUnverified: 'Any figure that does not come from a technical sheet is marked unverified in the interface, and coverage can be overridden per product.',
    aboutInstall: 'Add it to your home screen from the browser menu. After the first load it works with no signal.',
    version: 'Version'
  }
};

/* ---------------- state ---------------- */
const DATA = { colours: [], products: [], byCode: new Map() };
const DEFAULT_CALC = {
  L: 4, W: 3, H: 2.7,
  doors: 1, doorW: 0.9, doorH: 2.1,
  wins: 1, winW: 1.2, winH: 1.35,
  trimLen: '', trimH: 0.08,
  coats: 2, textured: false,
  incCeil: true, incTrim: true, incDoors: false,
  top: 'supercryl-matte-plus', topVar: 0,
  prime: 'bonderol-super', primeVar: 0,
  covTop: '', covPrime: '', canSizes: '18,4,1'
};
let S = {
  lang: 'he',
  view: 'colours',
  compare: { a: '', b: '' },
  room: { walls: '', doorWall: '', door: '', ceiling: '', trim: '' },
  photo: { active: 'walls', colours: { walls: '', doorWall: '', door: '', ceiling: '', trim: '' }, opacity: {} },
  calc: Object.assign({}, DEFAULT_CALC)
};
let palettes = [];
let pickerTarget = null;

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

function t(key, vars) {
  const dict = T[S.lang] || T.en;
  let s = dict[key];
  if (s === undefined) s = T.en[key];
  if (s === undefined) s = key;
  if (vars) for (const k in vars) s = String(s).split('{' + k + '}').join(vars[k]);
  return s;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function byCode(code) { return DATA.byCode.get(String(code).toUpperCase()) || null; }

function loadState() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return;
    const o = JSON.parse(raw);
    if (o && typeof o === 'object') {
      if (o.lang === 'he' || o.lang === 'en') S.lang = o.lang;
      if (o.compare && typeof o.compare === 'object') S.compare = { a: o.compare.a || '', b: o.compare.b || '' };
      if (o.room && typeof o.room === 'object') SURFACES.forEach(k => { S.room[k] = o.room[k] || ''; });
      if (o.photo && typeof o.photo === 'object') {
        if (SURFACES.indexOf(o.photo.active) >= 0) S.photo.active = o.photo.active;
        if (o.photo.colours && typeof o.photo.colours === 'object') SURFACES.forEach(k => { S.photo.colours[k] = o.photo.colours[k] || ''; });
        if (o.photo.opacity && typeof o.photo.opacity === 'object') SURFACES.forEach(k => { const v = o.photo.opacity[k]; if (typeof v === 'number') S.photo.opacity[k] = v; });
      }
      if (o.calc && typeof o.calc === 'object') S.calc = Object.assign({}, DEFAULT_CALC, o.calc);
    }
  } catch (e) { /* ignore corrupt state */ }
}
function saveState() {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ lang: S.lang, compare: S.compare, room: S.room, photo: S.photo, calc: S.calc })); }
  catch (e) { /* storage full or blocked */ }
}
function loadPalettes() {
  try {
    const raw = localStorage.getItem(PAL_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    palettes = Array.isArray(arr) ? arr : [];
  } catch (e) { palettes = []; }
}
function savePalettes() {
  try { localStorage.setItem(PAL_KEY, JSON.stringify(palettes)); } catch (e) { /* ignore */ }
}

/* ---------------- language and navigation ---------------- */
function applyLang() {
  const he = S.lang === 'he';
  document.documentElement.lang = he ? 'he' : 'en';
  document.documentElement.dir = he ? 'rtl' : 'ltr';
  $('#langBtn').textContent = he ? 'EN' : 'עב';
  $('#langBtn').setAttribute('aria-label', he ? 'Switch to English' : 'מעבר לעברית');
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.title = he ? 'צבעים · מניפת טמבור (לא רשמי)' : 'Colours · Tambour fan (unofficial)';
  renderAll();
}

function setView(name) {
  S.view = name;
  $$('.view').forEach(v => { v.hidden = v.dataset.view !== name; });
  $$('#tabbar .tab').forEach(b => {
    if (b.dataset.nav === name) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
  if (name === 'room') renderRoom();
  if (name === 'photo') renderPhoto();
  if (name === 'compare') renderCompare();
  if (name === 'palettes') renderPalettes();
  if (name === 'calc') renderCalc();
  if (name === 'about') renderAbout();
}

function renderAll() {
  if (S.view === 'colours') renderResults($('#q').value);
  if (S.view === 'compare') renderCompare();
  if (S.view === 'room') renderRoom();
  if (S.view === 'photo') renderPhoto();
  if (S.view === 'calc') renderCalc();
  if (S.view === 'palettes') renderPalettes();
  if (S.view === 'about') renderAbout();
}

/* ---------------- modal ---------------- */
function openModal(title, bodyHtml) {
  $('#modalTitle').textContent = title;
  $('#modalBody').innerHTML = bodyHtml;
  $('#modal').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  $('#modal').hidden = true;
  $('#modalBody').innerHTML = '';
  document.body.style.overflow = '';
  pickerTarget = null;
}

/* ---------------- search ---------------- */
function normCode(s) { return String(s).toUpperCase().replace(/[\s\-_.]/g, ''); }

function searchColours(query) {
  const raw = String(query || '').trim();
  if (!raw) return [];
  const nq = normCode(raw);
  const lq = raw.toLowerCase();
  const out = [];
  for (const c of DATA.colours) {
    const nc = normCode(c.c);
    let score = 0;
    if (nc === nq) score = 100;
    else if (nc.indexOf(nq) === 0) score = 80 - Math.min(15, nc.length - nq.length);
    else if (nc.indexOf(nq) > 0) score = 55;
    const en = (c.en || '').toLowerCase();
    if (en === lq) score = Math.max(score, 95);
    else if (en.indexOf(lq) === 0) score = Math.max(score, 70);
    else if (en.indexOf(lq) > 0) score = Math.max(score, 45);
    if (c.he && c.he.indexOf(raw) >= 0) score = Math.max(score, 65);
    if (score > 0) out.push([score, c]);
  }
  out.sort((a, b) => (b[0] - a[0]) || String(a[1].c).localeCompare(String(b[1].c)));
  return out.slice(0, 80).map(x => x[1]);
}

function swatchHtml(colour, cls) {
  if (!colour.hx) return '<div class="' + cls + '" data-nocolour="1"><span class="ncross">' + esc(t('noColourData')) + '</span></div>';
  return '<div class="' + cls + '" style="background:' + colour.hx + '"></div>';
}

function renderResults(query) {
  const box = $('#results');
  const hint = $('#hint');
  const q = String(query || '').trim();
  if (!q) {
    hint.textContent = t('hintInitial');
    box.innerHTML = '';
    return;
  }
  const found = searchColours(q);
  hint.textContent = t('resultsCount', { n: found.length });
  if (!found.length) {
    box.innerHTML = '<p class="empty">' + esc(t('noResults')) + '</p>';
    return;
  }
  box.innerHTML = found.map(c => {
    const sub = [c.hx ? esc(c.hx) : esc(t('noColourData'))];
    return '<button class="res" type="button" data-code="' + esc(c.c) + '">' +
      (c.hx ? '<span class="sw" style="background:' + c.hx + '"></span>' : '<span class="sw"><span style="font-size:10px;color:#8a8f98;padding:2px;text-align:center">' + esc(t('noColour')) + '</span></span>') +
      '<span class="res-meta"><span class="res-code">' + esc(c.c) + '</span>' +
      '<span class="res-name">' + esc(c.en) + '</span>' +
      (c.he ? '<span class="res-he">' + esc(c.he) + '</span>' : '') +
      '<span class="res-hex">' + sub.join('') + '</span></span>' +
      '</button>';
  }).join('');
  $$('.res', box).forEach(el => el.addEventListener('click', () => openDetail(el.dataset.code)));
}

function openDetail(code) {
  const c = byCode(code);
  if (!c) return;
  const sameHex = c.hx ? DATA.colours.filter(x => x.hx === c.hx && x.c !== c.c).map(x => x.c) : [];
  const rows = [];
  rows.push('<dt>' + esc(t('code')) + '</dt><dd class="mono">' + esc(c.c) + '</dd>');
  rows.push('<dt>' + esc(t('nameEn')) + '</dt><dd>' + esc(c.en) + '</dd>');
  if (c.he) rows.push('<dt>' + esc(t('nameHe')) + '</dt><dd lang="he">' + esc(c.he) + '</dd>');
  rows.push('<dt>' + esc(t('hex')) + '</dt><dd class="mono">' + (c.hx ? esc(c.hx) : '—') + '</dd>');

  let html = '';
  if (c.hx) {
    html += '<div class="detail-swatch" style="background:' + c.hx + '"></div>';
  } else {
    html += '<div class="detail-swatch" style="background:repeating-linear-gradient(45deg,#f2efe9,#f2efe9 8px,#e6e1d8 8px,#e6e1d8 16px)">' +
      '<span style="font-size:13px;color:#6b7480;text-align:center;padding:10px">' + esc(t('noColourData')) + '</span></div>';
  }
  html += '<dl class="detail-rows">' + rows.join('') + '</dl>';

  if (!c.hx) {
    const sib = byCode('1606P/T');
    if (c.c.toUpperCase() === '1606P' && sib && sib.hx) {
      html += '<p class="note">' + esc(t('siblingNote')) + '</p>';
    }
  }
  if (sameHex.length) {
    html += '<p class="micro" style="margin-top:8px">' + esc(t('sharedHex', { list: sameHex.join(', ') })) + '</p>';
  }
  html += '<div class="actions">' +
    '<button class="btn small" type="button" id="dA">' + esc(t('compareA')) + '</button>' +
    '<button class="btn small" type="button" id="dB">' + esc(t('compareB')) + '</button>' +
    '<button class="btn small" type="button" id="dSurf">' + esc(t('assignTo')) + '</button>' +
    '</div>';
  if (c.src) {
    html += '<p class="micro" style="margin-top:10px"><a href="' + esc(c.src) + '" target="_blank" rel="noopener">' + esc(t('sourceLink')) + '</a></p>';
  }
  html += '<p class="disclaim">' + esc(t('disclaimerShort')) + '</p>';
  openModal(c.c + ' · ' + c.en, html);

  $('#dA').addEventListener('click', () => { S.compare.a = c.c; saveState(); closeModal(); setView('compare'); });
  $('#dB').addEventListener('click', () => { S.compare.b = c.c; saveState(); closeModal(); setView('compare'); });
  $('#dSurf').addEventListener('click', () => {
    openModal(t('assignTo'), SURFACES.map(k =>
      '<button class="res" type="button" data-surface="' + k + '">' +
      '<span class="snum">' + (SURFACES.indexOf(k) + 1) + '</span>' +
      '<span class="res-meta"><span class="res-name">' + esc(t(k)) + '</span></span></button>'
    ).join(''));
    $$('[data-surface]', $('#modalBody')).forEach(b => b.addEventListener('click', () => {
      S.room[b.dataset.surface] = c.c; saveState(); closeModal(); renderRoom(); setView('room');
    }));
  });
}

/* ---------------- compare ---------------- */
function slotHtml(slot) {
  const code = S.compare[slot];
  const c = code ? byCode(code) : null;
  if (!c) {
    return '<div class="cmp-swatch" style="background:#f6f3ee;border-style:dashed">' + esc(t('chooseColour')) + '</div>' +
      '<div class="cmp-code">—</div>' +
      '<div class="cmp-actions"><button class="btn small" type="button" data-pick="' + slot + '">' + esc(t('chooseColour')) + '</button></div>';
  }
  const sw = c.hx
    ? '<div class="cmp-swatch" style="background:' + c.hx + '"></div>'
    : '<div class="cmp-swatch" style="background:repeating-linear-gradient(45deg,#f2efe9,#f2efe9 8px,#e6e1d8 8px,#e6e1d8 16px)">' + esc(t('noColourData')) + '</div>';
  return sw +
    '<div class="cmp-code">' + esc(c.c) + '</div>' +
    '<div class="cmp-name">' + esc(c.en) + '</div>' +
    (c.he ? '<div class="cmp-name" lang="he">' + esc(c.he) + '</div>' : '') +
    '<div class="cmp-hex">' + (c.hx ? esc(c.hx) : '—') + '</div>' +
    '<div class="cmp-actions">' +
    '<button class="btn small" type="button" data-pick="' + slot + '">' + esc(t('chooseColour')) + '</button>' +
    '<button class="btn small" type="button" data-clear="' + slot + '">' + esc(t('clear')) + '</button>' +
    '</div>';
}

function renderCompare() {
  ['a', 'b'].forEach(slot => {
    const el = $('.cmp-slot[data-slot="' + slot + '"]');
    if (!el) return;
    el.innerHTML = slotHtml(slot);
  });
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    openPicker(t('chooseColour'), code => {
      S.compare[b.dataset.pick] = code; saveState(); closeModal(); renderCompare();
    });
  }));
  $$('[data-clear]').forEach(b => b.addEventListener('click', () => {
    S.compare[b.dataset.clear] = ''; saveState(); renderCompare();
  }));
}

/* ---------------- picker ---------------- */
function openPicker(title, onPick) {
  openModal(title,
    '<div class="searchwrap"><input id="pq" class="search" type="search" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' + esc(t('searchPh')) + '"></div>' +
    '<div id="pres" class="results" style="margin-top:10px"></div>');
  const input = $('#pq');
  const list = $('#pres');
  const draw = () => {
    const found = searchColours(input.value);
    if (!String(input.value).trim()) {
      list.innerHTML = '<p class="hint">' + esc(t('hintInitial')) + '</p>';
      return;
    }
    if (!found.length) { list.innerHTML = '<p class="empty">' + esc(t('noResults')) + '</p>'; return; }
    list.innerHTML = found.map(c =>
      '<button class="res" type="button" data-code="' + esc(c.c) + '">' +
      (c.hx ? '<span class="sw" style="background:' + c.hx + '"></span>' : '<span class="sw"></span>') +
      '<span class="res-meta"><span class="res-code">' + esc(c.c) + '</span>' +
      '<span class="res-name">' + esc(c.en) + '</span>' +
      (c.he ? '<span class="res-he">' + esc(c.he) + '</span>' : '') +
      '</span></button>').join('');
    $$('.res', list).forEach(el => el.addEventListener('click', () => onPick(el.dataset.code)));
  };
  input.addEventListener('input', draw);
  draw();
  setTimeout(() => { try { input.focus(); } catch (e) {} }, 60);
}

/* ---------------- room ---------------- */
const ROOM_TAGS = {
  walls: [71, 170],
  doorWall: [135, 105],
  door: [326, 205],
  ceiling: [215, 52],
  trim: [170, 263]
};

function surfaceFill(key) {
  const code = S.room[key];
  if (!code) return 'url(#hatch)';
  const c = byCode(code);
  if (!c || !c.hx) return 'url(#hatch)';
  return c.hx;
}

function renderRoom() {
  const stage = $('#roomStage');
  if (!stage) return;
  const tag = k => {
    const p = ROOM_TAGS[k];
    return '<circle class="tag" cx="' + p[0] + '" cy="' + p[1] + '" r="9"></circle>' +
      '<text class="tag-text" x="' + p[0] + '" y="' + p[1] + '">' + (SURFACES.indexOf(k) + 1) + '</text>';
  };
  stage.innerHTML =
    '<svg viewBox="0 0 420 320" role="img" aria-label="' + esc(t('roomHint')) + '">' +
    '<defs><pattern id="hatch" width="9" height="9" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">' +
    '<rect width="9" height="9" fill="#f6f3ee"></rect><line x1="0" y1="0" x2="0" y2="9" stroke="#ddd6c9" stroke-width="2.2"></line>' +
    '</pattern></defs>' +
    '<polygon class="surf" data-surface="ceiling" points="46,36 96,72 384,72 334,36" fill="' + surfaceFill('ceiling') + '"></polygon>' +
    '<polygon class="surf" data-surface="walls" points="46,36 96,72 96,268 46,304" fill="' + surfaceFill('walls') + '"></polygon>' +
    '<rect class="surf" data-surface="doorWall" x="96" y="72" width="288" height="196" fill="' + surfaceFill('doorWall') + '"></rect>' +
    '<polygon points="46,304 96,268 384,268 334,304" fill="#efece5" stroke="#2a3441" stroke-width="1.2"></polygon>' +
    '<rect class="surf" data-surface="trim" x="96" y="258" width="194" height="10" fill="' + surfaceFill('trim') + '"></rect>' +
    '<rect class="surf" data-surface="trim" x="362" y="258" width="22" height="10" fill="' + surfaceFill('trim') + '"></rect>' +
    '<polygon class="surf" data-surface="trim" points="46,294 96,258 96,268 46,304" fill="' + surfaceFill('trim') + '"></polygon>' +
    '<rect class="surf" data-surface="door" x="290" y="152" width="72" height="116" fill="' + surfaceFill('door') + '"></rect>' +
    '<circle cx="352" cy="212" r="2.6" fill="#2a3441"></circle>' +
    '<line x1="96" y1="72" x2="96" y2="268" stroke="#2a3441" stroke-width="1.6"></line>' +
    '<line x1="384" y1="72" x2="384" y2="268" stroke="#2a3441" stroke-width="1.6"></line>' +
    '<line x1="46" y1="36" x2="96" y2="72" stroke="#2a3441" stroke-width="1.6"></line>' +
    '<line x1="46" y1="36" x2="46" y2="304" stroke="#2a3441" stroke-width="1.6"></line>' +
    SURFACES.map(tag).join('') +
    '</svg>';

  $$('.surf', stage).forEach(el => el.addEventListener('click', () => pickSurface(el.dataset.surface)));

  const list = $('#surfaceList');
  list.innerHTML = SURFACES.map((k, i) => {
    const code = S.room[k];
    const c = code ? byCode(code) : null;
    const sw = c && c.hx ? 'style="background:' + c.hx + '"' : 'style="background:repeating-linear-gradient(45deg,#f2efe9,#f2efe9 6px,#e6e1d8 6px,#e6e1d8 12px)"';
    const l1 = '<span class="l1">' + esc(t(k)) + (c ? '<span class="code">' + esc(c.c) + '</span>' : '') + '</span>';
    const l2 = c
      ? '<span class="l2" dir="ltr">' + esc(c.en) + (c.hx ? '' : ' · ' + esc(t('noColourData'))) + '</span>'
      : '<span class="l2 none">' + esc(t('noColour')) + '</span>';
    return '<div class="srow">' +
      '<span class="snum">' + (i + 1) + '</span>' +
      '<span class="ssw" ' + sw + '></span>' +
      '<span class="smeta">' + l1 + l2 + '</span>' +
      '<span class="sbtns"><button class="btn small" type="button" data-surface-btn="' + k + '">' + esc(t('pick')) + '</button>' +
      (c ? '<button class="btn small" type="button" data-surface-clear="' + k + '" aria-label="' + esc(t('clear')) + '">✕</button>' : '') +
      '</span></div>';
  }).join('');

  $$('[data-surface-btn]').forEach(b => b.addEventListener('click', () => pickSurface(b.dataset.surfaceBtn)));
  $$('[data-surface-clear]').forEach(b => b.addEventListener('click', () => {
    S.room[b.dataset.surfaceClear] = ''; saveState(); renderRoom();
  }));
}

function pickSurface(key) {
  openPicker(t(key), code => {
    S.room[key] = code; saveState(); closeModal(); renderRoom();
  });
}

/* ---------------- photo recolour ---------------- */
const PHOTO_MAX = 1100;                 // working resolution, longest side
const PH = {
  W: 0, H: 0, ready: false,
  base: null, out: null, idx: null, ac: null,
  grid: null, low: null, surf: {}, stack: null,
  mode: 'auto', brush: 26, tol: 65, strength: 100, undo: [], drag: null, poly: null, tolT: null
};

function hexRgb(hx) {
  const s = String(hx || '').replace('#', '');
  if (s.length !== 6) return null;
  const n = parseInt(s, 16);
  if (!isFinite(n)) return null;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHueSat(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d) {
    if (mx === r) h = ((g - b) / d) % 6;
    else if (mx === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  const l = (mx + mn) / 2;
  const den = 1 - Math.abs(2 * l - 1);
  const s = d && den > 0.0001 ? Math.min(1, d / den) : 0;
  return [h, s];
}

function hueSatToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = (((h % 360) + 360) % 360) / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r = 0, g = 0, b = 0;
  if (hp < 1) { r = c; g = x; }
  else if (hp < 2) { r = x; g = c; }
  else if (hp < 3) { g = c; b = x; }
  else if (hp < 4) { g = x; b = c; }
  else if (hp < 5) { r = x; b = c; }
  else { r = c; b = x; }
  const m = l - c / 2;
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

/* Gradient magnitude and luma for any grid, so the fill can refuse a pixel
   that sits on a real edge. */
function gridMaps(grid) {
  const W = grid.W, H = grid.H, N = W * H, b = grid.base;
  const lum = new Uint8Array(N);
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    lum[p] = (b[i] * 77 + b[i + 1] * 150 + b[i + 2] * 29) >> 8;
  }
  const edge = new Uint8Array(N);
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let x = 0; x < W; x++) {
      const p = row + x;
      const xl = x > 0 ? lum[p - 1] : lum[p], xr = x < W - 1 ? lum[p + 1] : lum[p];
      const yu = y > 0 ? lum[p - W] : lum[p], yd = y < H - 1 ? lum[p + W] : lum[p];
      const g = Math.abs(xr - xl) + Math.abs(yd - yu);
      edge[p] = g > 255 ? 255 : g;
    }
  }
  /* Colour edge: how much the chromaticity changes, which ignores a change in
     brightness alone. A sunlit patch has almost none; a socket, a cable, a
     cabinet or a pane of glass has plenty. */
  const cr = new Int16Array(N), cg = new Int16Array(N);
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    const sum = b[i] + b[i + 1] + b[i + 2] + 1;
    cr[p] = (255 * b[i]) / sum;
    cg[p] = (255 * b[i + 1]) / sum;
  }
  const cedge = new Uint8Array(N);
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let x = 0; x < W; x++) {
      const p = row + x;
      const xl = x > 0 ? p - 1 : p, xr = x < W - 1 ? p + 1 : p;
      const yu = y > 0 ? p - W : p, yd = y < H - 1 ? p + W : p;
      const g = Math.abs(cr[xr] - cr[xl]) + Math.abs(cg[xr] - cg[xl]) +
                Math.abs(cr[yd] - cr[yu]) + Math.abs(cg[yd] - cg[yu]);
      cedge[p] = g > 255 ? 255 : g;
    }
  }
  grid.lum = lum;
  grid.edge = edge;
  grid.cedge = cedge;
}

/* A separable box blur over an 8-bit map. */
function boxBlur8(src, W, H, r) {
  const tmp = new Uint16Array(W * H), out = new Uint8Array(W * H), span = 2 * r + 1;
  for (let y = 0; y < H; y++) {
    const row = y * W;
    let sum = 0;
    for (let k = -r; k <= r; k++) sum += src[row + Math.min(W - 1, Math.max(0, k))];
    for (let x = 0; x < W; x++) {
      tmp[row + x] = (sum / span) | 0;
      sum += src[row + Math.min(W - 1, x + r + 1)] - src[row + Math.max(0, x - r)];
    }
  }
  for (let x = 0; x < W; x++) {
    let sum = 0;
    for (let k = -r; k <= r; k++) sum += tmp[Math.min(H - 1, Math.max(0, k)) * W + x];
    for (let y = 0; y < H; y++) {
      out[y * W + x] = (sum / span) | 0;
      sum += tmp[Math.min(H - 1, y + r + 1) * W + x] - tmp[Math.max(0, y - r) * W + x];
    }
  }
  return out;
}

/* Busy areas: a patch of wall with real structure in it, like a socket, a
   switch or a cable. Smooth plaster, a stain and a shadow are not busy. */
function busyMask(grid) {
  const W = grid.W, H = grid.H, N = W * H;
  const blurred = boxBlur8(grid.edge, W, H, 2);
  const busy = new Uint8Array(N);
  for (let p = 0; p < N; p++) if (blurred[p] > 5) busy[p] = 1;
  /* A single stain speck is busy too, but it is not an object: only busy areas
     big enough to be a socket, a switch or a cable are kept. */
  const seen = new Uint8Array(N), stack = new Int32Array(N);
  const minObj = Math.max(180, Math.round(N * 0.0004));
  for (let p0 = 0; p0 < N; p0++) {
    if (!busy[p0] || seen[p0]) continue;
    let sp = 0;
    const members = [];
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      const x = p % W;
      if (x > 0 && busy[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && busy[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && busy[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && busy[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (members.length < minObj) { for (let i = 0; i < members.length; i++) busy[members[i]] = 0; continue; }
    /* An object has a hard outline; a patch of bare plaster is busy but soft.
       Only the hard ones stay protected, so a plaster patch tints as wall. */
    let hard = 0;
    for (let i = 0; i < members.length; i++) if (grid.edge[members[i]] > 26) hard++;
    if (hard / members.length < 0.035) { for (let i = 0; i < members.length; i++) busy[members[i]] = 0; continue; }
    /* A long thin band is not an object either: it is where a sunlit patch meets
       the shaded wall. Left in, it carved a pale line along that boundary. */
    let bx0 = W, bx1 = 0, by0 = H, by1 = 0;
    for (let i = 0; i < members.length; i++) {
      const q = members[i], qx = q % W, qy = (q - qx) / W;
      if (qx < bx0) bx0 = qx; if (qx > bx1) bx1 = qx;
      if (qy < by0) by0 = qy; if (qy > by1) by1 = qy;
    }
    const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1;
    if (Math.min(bw, bh) < 12) for (let i = 0; i < members.length; i++) busy[members[i]] = 0;
  }
  /* A boundary between sun and shade is a band a few pixels wide, and a band
     survives every test above when it touches a real object. Opening the mask
     (shrink then grow) removes anything thinner than the window it is opened
     with, so only things with real body stay protected. */
  const sweep = (m, r, takeMin) => {
    const tmp = new Uint8Array(N), out = new Uint8Array(N);
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        let v = takeMin ? 1 : 0;
        for (let k = -r; k <= r; k++) {
          const xx = Math.min(W - 1, Math.max(0, x + k));
          const t = m[row + xx];
          if (takeMin) { if (!t) { v = 0; break; } } else if (t) { v = 1; break; }
        }
        tmp[row + x] = v;
      }
    }
    for (let x = 0; x < W; x++) {
      for (let y = 0; y < H; y++) {
        let v = takeMin ? 1 : 0;
        for (let k = -r; k <= r; k++) {
          const yy = Math.min(H - 1, Math.max(0, y + k));
          const t = tmp[yy * W + x];
          if (takeMin) { if (!t) { v = 0; break; } } else if (t) { v = 1; break; }
        }
        out[y * W + x] = v;
      }
    }
    return out;
  };
  const opened = sweep(sweep(busy, 3, true), 3, false);
  for (let p = 0; p < N; p++) if (!opened[p] && busy[p]) busy[p] = 0;
  /* A white socket plate on a grey wall has almost no colour edge, and a bright
     sunlit patch is not an object either. What separates them is size and
     position: a socket is a small bright island inside the wall, a sunlit patch
     is huge or runs off the edge of the photo. */
  const b = grid.base;
  const bright = new Uint8Array(N);
  for (let p = 0, i = 0; p < N; p++, i += 4) if (((b[i] * 77 + b[i + 1] * 150 + b[i + 2] * 29) >> 8) > 150) bright[p] = 1;
  const seen2 = new Uint8Array(N);
  for (let p0 = 0; p0 < N; p0++) {
    if (!bright[p0] || seen2[p0] || busy[p0]) continue;
    let sp = 0, size = 0, x0 = W, x1 = 0, y0 = H, y1 = 0, edge = 0;
    stack[sp++] = p0; seen2[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      size++;
      const x = p % W, y = (p - x) / W;
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x === 0 || y === 0 || x === W - 1 || y === H - 1) edge = 1;
      if (x > 0 && bright[p - 1] && !seen2[p - 1]) { seen2[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && bright[p + 1] && !seen2[p + 1]) { seen2[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && bright[p - W] && !seen2[p - W]) { seen2[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && bright[p + W] && !seen2[p + W]) { seen2[p + W] = 1; stack[sp++] = p + W; }
    }
    if (edge || size < 250) continue;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (Math.min(bw, bh) < 14 || bw * bh > N * 0.025) continue;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const p = y * W + x;
      if (bright[p]) busy[p] = 1;
    }
  }
  return busy;
}

/* The strong-line barrier: every pixel within two of a strong gradient. A
   window frame, a door frame, a ceiling line and the outline of a socket all
   become continuous walls the fill cannot cross. */
/* Window panes: bright and bluer than they are red, which is what glass looks
   like from indoors even when the sky is white. A pane big enough to be a
   window protects its own outline with a margin, so the frame and the reveal
   are left alone too. */
function photoWindowMask() {
  const W = PH.W, H = PH.H, N = W * H, base = PH.base;
  const raw = new Uint8Array(N);
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    const r = base[i], g = base[i + 1], b = base[i + 2];
    const lum = (r * 77 + g * 150 + b * 29) >> 8;
    if (b - r > 6 && b >= g && lum > 105) raw[p] = 1;
  }
  const out = new Uint8Array(N);
  const seen = new Uint8Array(N), stack = new Int32Array(N);
  const minPane = Math.max(400, Math.round(N * 0.0015));
  const pad = Math.max(6, Math.round(Math.min(W, H) * 0.035));
  for (let p0 = 0; p0 < N; p0++) {
    if (!raw[p0] || seen[p0]) continue;
    let sp = 0, size = 0, x0 = W, x1 = 0, y0 = H, y1 = 0;
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      size++;
      const x = p % W, y = (p - x) / W;
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x > 0 && raw[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && raw[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && raw[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && raw[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (size < minPane) continue;
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    if (bw * bh > N * 0.45) continue;
    const ax0 = Math.max(0, x0 - pad), ax1 = Math.min(W - 1, x1 + pad);
    const ay0 = Math.max(0, y0 - pad), ay1 = Math.min(H - 1, y1 + pad);
    for (let y = ay0; y <= ay1; y++) for (let x = ax0; x <= ax1; x++) out[y * W + x] = 1;
  }
  return out;
}

function barrierMask(grid) {
  const N = grid.W * grid.H, edge = grid.edge, strong = 44;
  const raw = new Uint8Array(N);
  for (let p = 0; p < N; p++) if (edge[p] > strong) raw[p] = 1;
  return dilateMask(raw, grid.W, grid.H, 2);
}

function photoHalfGrid() {
  const src = PH.norm || PH.base;
  const W = PH.W, H = PH.H, lw = Math.max(1, Math.round(W / 2)), lh = Math.max(1, Math.round(H / 2));
  const base = new Uint8ClampedArray(lw * lh * 4);
  for (let y = 0; y < lh; y++) {
    for (let x = 0; x < lw; x++) {
      let r = 0, g = 0, b = 0, n = 0;
      for (let dy = 0; dy < 2; dy++) {
        const sy = Math.min(H - 1, y * 2 + dy);
        for (let dx = 0; dx < 2; dx++) {
          const sx = Math.min(W - 1, x * 2 + dx);
          const i = (sy * W + sx) * 4;
          r += src[i]; g += src[i + 1]; b += src[i + 2]; n++;
        }
      }
      const j = (y * lw + x) * 4;
      base[j] = r / n; base[j + 1] = g / n; base[j + 2] = b / n; base[j + 3] = 255;
    }
  }
  const grid = { W: lw, H: lh, base: base };
  gridMaps(grid);
  const fe = PH.ngrid.edge, W0 = PH.W, H0 = PH.H;
  for (let y = 0; y < lh; y++) {
    for (let x = 0; x < lw; x++) {
      let mx = 0;
      for (let dy = 0; dy < 2; dy++) {
        const sy = Math.min(H0 - 1, y * 2 + dy);
        for (let dx = 0; dx < 2; dx++) {
          const v = fe[sy * W0 + Math.min(W0 - 1, x * 2 + dx)];
          if (v > mx) mx = v;
        }
      }
      grid.edge[y * lw + x] = mx;
    }
  }
  return grid;
}

function photoAllocate() {
  const N = PH.W * PH.H;
  PH.idx = new Uint8Array(N);
  PH.ac = new Uint8Array(N);
  PH.stack = new Int32Array(N);
  PH.gapA = new Int32Array(N); PH.gapB = new Int32Array(N);
  PH.gapC = new Int32Array(N); PH.gapD = new Int32Array(N);
  PH.out = new ImageData(PH.W, PH.H);
  PH.grid = { W: PH.W, H: PH.H, base: PH.base };
  gridMaps(PH.grid);
  /* Lighting normalisation. A wall that runs from lit to shaded is one wall, so
     the similarity tests run on the photo divided by a heavily blurred copy of
     its own brightness: the slope across a wall flattens while real edges stay.
     The recolour still uses the original pixels, so the picture keeps its real
     light and shade. */
  {
    /* Two passes, because one box blur leaves a visible halo at the edge of a
       big shadow and the wall would stop there again. The radius has to be wide
       enough to flatten a sunlit patch that runs across half the photo, which is
       what made the tint stop in a curve halfway down the wall. */
    const R1 = Math.max(8, Math.round(Math.min(PH.W, PH.H) * 0.10));
    const R2 = Math.max(24, Math.round(Math.min(PH.W, PH.H) * 0.32));
    let blur = boxBlur8(PH.grid.lum, PH.W, PH.H, R1);
    blur = boxBlur8(blur, PH.W, PH.H, R2);
    let sum = 0;
    for (let p = 0; p < N; p++) sum += blur[p];
    const mean = sum / N;
    const norm = new Uint8ClampedArray(N * 4);
    const hardEdge = PH.grid.edge;
    for (let p = 0, i = 0; p < N; p++, i += 4) {
      let f = mean / Math.max(8, blur[p]);
      if (f > 2.2) f = 2.2; else if (f < 0.50) f = 0.50;
      /* Dividing right next to a window or a ceiling line would ring that line
         with a halo, because the blur on one side of it is not the blur on the
         other. At a hard edge the original pixels are kept as they are. */
      const hw = hardEdge[p] > 24 ? Math.min(1, (hardEdge[p] - 24) / 24) : 0;
      if (hw) f = f * (1 - hw) + hw;
      norm[i] = PH.base[i] * f;
      norm[i + 1] = PH.base[i + 1] * f;
      norm[i + 2] = PH.base[i + 2] * f;
      norm[i + 3] = 255;
    }
    PH.norm = norm;
    PH.ngrid = { W: PH.W, H: PH.H, base: norm };
    gridMaps(PH.ngrid);
  }
  /* A gently smoothed copy of the wall's lightness, in the same measure the
     tint is built in. The tint takes its depth from this rather than the raw
     pixel, so a stain or a scuff reads as shading instead of a blotch of a
     different colour. */
  const lh = new Uint8Array(N);
  for (let p = 0, i = 0; p < N; p++, i += 4) {
    const r = PH.base[i], g = PH.base[i + 1], b = PH.base[i + 2];
    lh[p] = (Math.max(r, g, b) + Math.min(r, g, b)) >> 1;
  }
  PH.lumS = boxBlur8(lh, PH.W, PH.H, 8);
  PH.barrier = barrierMask(PH.ngrid);
  PH.busy = busyMask(PH.ngrid);
  PH.protect = dilateMask(PH.busy, PH.W, PH.H, 4);
  PH.low = photoHalfGrid();
  PH.low.barrier = barrierMask(PH.low);
  /* A window is the one object the tint must never touch: the glass reads as a
     colour change but the white frame around it does not, and a sunlit frame
     matches a sunlit wall. So the panes are found first, and the whole window
     with its frame is protected. */
  PH.window = photoWindowMask();
  for (let p = 0; p < N; p++) if (PH.window[p]) PH.barrier[p] = 1;
  {
    const lw = PH.low.W, lh = PH.low.H;
    for (let y = 0; y < lh; y++) {
      for (let x = 0; x < lw; x++) {
        const sy = Math.min(PH.H - 1, y * 2), sx = Math.min(PH.W - 1, x * 2);
        if (PH.window[sy * PH.W + sx] || PH.window[Math.min(PH.H - 1, sy + 1) * PH.W + Math.min(PH.W - 1, sx + 1)]) PH.low.barrier[y * lw + x] = 1;
      }
    }
  }
  PH.surf = {};
  const lN = PH.low.W * PH.low.H;
  SURFACES.forEach(k => {
    PH.surf[k] = {
      seeds: [], strokes: [], polys: [], skirtRow: 0, ceilRow: 0,
      lmask: new Uint8Array(lN), lstack: new Int32Array(lN),
      mask: new Uint8Array(N), autoMask: new Uint8Array(N), alpha: new Uint8Array(N),
      tmp: new Uint8Array(N), tmp2: new Uint8Array(N), gapMark: new Uint8Array(N),
      opacity: (S.photo.opacity && S.photo.opacity[k] != null) ? S.photo.opacity[k] : 100
    };
  });
}

/* Grow a 0/1 mask by a few pixels. Used to close the small gaps in a strong
   outline, so a socket or a window frame becomes a continuous barrier. */
function dilateMask(src, W, H, passes) {
  let cur = src;
  for (let i = 0; i < passes; i++) {
    const next = new Uint8Array(W * H);
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const p = row + x;
        if (cur[p]) { next[p] = 1; continue; }
        const up = y > 0 && cur[p - W], dn = y < H - 1 && cur[p + W];
        const lf = x > 0 && cur[p - 1], rt = x < W - 1 && cur[p + 1];
        if (up || dn || lf || rt) next[p] = 1;
        else if ((up && lf) || (up && rt) || (dn && lf) || (dn && rt)) next[p] = 1;
      }
    }
    cur = next;
  }
  return cur;
}

/* Generous region grow on the half grid. The edge barrier keeps it off a
   frame; the tolerance is wide enough that stains and shading stay inside. */
function photoFillLow(k, seed) {
  const s = PH.surf[k];
  if (!s) return;
  const low = PH.low, W = low.W, H = low.H, base = low.base, lum = low.lum, edge = low.edge;
  const mask = s.lmask, stack = s.lstack;
  const sx = Math.min(W - 1, Math.max(0, Math.floor(seed.x / 2)));
  const sy = Math.min(H - 1, Math.max(0, Math.floor(seed.y / 2)));
  const start = sy * W + sx;
  if (mask[start]) return;
  /* The seed bound is looser than the neighbour bound: the wall drifts in tone
     across a room, but each step is small. */
  const tol = PH.tol, cap = tol * 2.6, cap2 = cap * cap;
  const step = Math.max(12, Math.min(30, Math.round(tol * 0.5))), step2 = step * step;
  const lumCap = PH.tol * 1.9, edgeMax = 44;
  /* A darker band above the skirting is still wall, so the fill may cross a soft
     tone change. The skirting itself is the stop: for every column, the
     strongest horizontal edge below the seed is where the fill may not pass. */
  const rowSum = y => {
    const row = y * W;
    let sum = 0;
    for (let x = 0; x < W; x++) sum += Math.abs(lum[row + W + x] - lum[row - W + x]);
    return sum;
  };
  /* The bottom stop is the skirting board: the strongest horizontal line below
     the seed, but only when it really is down by the floor. A worktop, a
     counter or the top of a fridge also draws a hard line, and stopping there
     left the wall above the kitchen units bare. Below such a line the wall keeps
     going, and the objects themselves are what the fill goes around. */
  s.skirtRow = 0;
  let skirtRow = H, skirtSum = 0;
  for (let y = Math.max(1, sy + Math.round(H * 0.25)); y < H - 1; y++) {
    const sum = rowSum(y);
    if (sum > skirtSum) { skirtSum = sum; skirtRow = y; }
  }
  const stopBottom = (skirtSum > 0 && skirtRow > H * 0.88) ? skirtRow : H;
  if (stopBottom < H) s.skirtRow = stopBottom * 2;
  /* The ceiling line is the same test above the seed: the strongest horizontal
     line up there is where the wall stops at the top, so the fill may run all
     the way to it instead of stopping short and leaving a bare strip. */
  s.ceilRow = 0;
  let ceilRow = 0, ceilSum = 0;
  const cEnd = Math.max(3, sy - Math.round(H * 0.12));
  for (let y = 1; y < cEnd; y++) {
    const sum = rowSum(y);
    if (sum > ceilSum) { ceilSum = sum; ceilRow = y; }
  }
  /* A wall with no ceiling in frame has no line up there; the strongest row is
     then just texture, and stopping on it left a bare strip across the top. */
  const stopTop = (ceilSum > 6000 && ceilRow > 1) ? ceilRow : 0;
  if (stopTop) s.ceilRow = Math.max(2, stopTop * 2);
  /* Two walls meeting at a corner are two surfaces. The crease is a soft step,
     not a hard edge, so the edge test never stops there; a column that changes
     tone down most of the wall's height is a crease, and the fill may not cross
     it. One tap then paints the wall it landed on, not both. */
  s.stopCol = 0;
  {
    const y0 = stopTop + 2, y1 = stopBottom - 2;
    const rows = Math.max(1, y1 - y0);
    let bestX = 0, bestFrac = 0;
    for (let x = Math.floor(W * 0.2); x < Math.floor(W * 0.8); x++) {
      let hits = 0;
      for (let y = y0; y < y1; y++) {
        const a = lum[y * W + x], b = lum[y * W + x + 1];
        if (Math.abs(b - a) > 5) hits++;
      }
      const frac = hits / rows;
      if (frac > bestFrac) { bestFrac = frac; bestX = x; }
    }
    if (bestFrac > 0.45) s.stopCol = bestX + 1;
  }
  const si = start * 4;
  const sr = base[si], sg = base[si + 1], sb = base[si + 2], lumSeed = lum[start];
  /* Slow walking: each step is small, so a long chain of them can cross a real
     boundary. The drift is the total colour distance travelled from the seed,
     and it is capped, so a gradient is crossed but a different surface is not. */
  const drift = new Uint16Array(W * H);
  const driftMax = 24;
  const seedLeft = !s.stopCol || start % W < s.stopCol;
  let sp = 0;
  mask[start] = 255; stack[sp++] = start;
  while (sp) {
    const p = stack[--sp], pi = p * 4;
    const r = base[pi], g = base[pi + 1], b = base[pi + 2];
    const x = p % W;
    for (let n = 0; n < 4; n++) {
      let q;
      if (n === 0) { if (x === 0) continue; q = p - 1; }
      else if (n === 1) { if (x === W - 1) continue; q = p + 1; }
      else if (n === 2) { if (p < W) continue; q = p - W; }
      else { if (p >= W * (H - 1)) continue; q = p + W; }
      if (mask[q]) continue;
      const qx = q % W, qy = (q - qx) / W;
      if (qy >= stopBottom || qy <= stopTop) continue;
      if (s.stopCol && seedLeft !== (qx < s.stopCol)) continue;
      const qi = q * 4;
      const qr = base[qi], qg = base[qi + 1], qb = base[qi + 2];
      const qs = qr + qg + qb + 1, ps = r + g + b + 1;
      const d1 = qr - r, d2 = qg - g, d3 = qb - b;
      /* Colour distance between the two pixels, on the 0-255 chroma scale, so a
         change in brightness alone counts for nothing. */
      const acr = 255 * qr / qs - 255 * r / ps, acg = 255 * qg / qs - 255 * g / ps;
      const chromaStep = Math.sqrt(acr * acr + acg * acg);
      if (d1 * d1 + d2 * d2 + d3 * d3 > step2) {
        /* A patch of sunlight on the same wall is a big jump in brightness with
           no change in colour at all. That step is not an edge of anything, so a
           pure light step is allowed through; a change in colour is not. */
        if (chromaStep * chromaStep > 16) continue;
        const lr = qs / ps;
        if (lr > 1.95 || lr < 0.51) continue;
      }
      if (edge[q] > edgeMax || low.barrier[q]) continue;
      const dl = lum[q] - lumSeed;
      if (dl > lumCap || dl < -lumCap) continue;
      const e1 = qr - sr, e2 = qg - sg, e3 = qb - sb;
      if (e1 * e1 + e2 * e2 + e3 * e3 > cap2) {
        const sk = sr + sg + sb + 1;
        const bcr = 255 * qr / qs - 255 * sr / sk, bcg = 255 * qg / qs - 255 * sg / sk;
        if (bcr * bcr + bcg * bcg > 36) continue;
      }
      const dr = drift[p] + chromaStep;
      if (dr > driftMax) continue;
      drift[q] = dr;
      mask[q] = 255; stack[sp++] = q;
    }
  }
}

/* Lift the half-grid outline to full resolution. A full-resolution edge still
   wins, so a window bar or a frame line keeps its boundary. */
function photoUpsample(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, m = s.mask, lm = s.lmask, edge = PH.ngrid.edge, edgeMax = 16;
  const lw = PH.low.W, lh = PH.low.H;
  m.fill(0);
  for (let ly = 0; ly < lh; ly++) {
    const row = ly * lw;
    for (let lx = 0; lx < lw; lx++) {
      if (!lm[row + lx]) continue;
      const x0 = lx * 2, y0 = ly * 2;
      for (let dy = 0; dy < 2; dy++) {
        const y = y0 + dy;
        if (y >= H) break;
        const frow = y * W;
        for (let dx = 0; dx < 2; dx++) {
          const x = x0 + dx;
          if (x >= W) break;
          const p = frow + x;
          if (edge[p] > edgeMax || PH.barrier[p]) continue;
          m[p] = 255;
        }
      }
    }
  }
}

/* Keep only the largest connected blob, so a stray patch the grow leaked into
   is dropped rather than painted. */
function photoLargest(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, seen = s.tmp2, stack = PH.stack;
  seen.fill(0);
  let bestId = -1, bestSize = 0;
  const comp = new Int32Array(0);
  let label = 0;
  const sizes = [];
  const ids = [];
  for (let p0 = 0; p0 < N; p0++) {
    if (!m[p0] || seen[p0]) continue;
    let sp = 0, size = 0;
    stack[sp++] = p0; seen[p0] = 1;
    label++;
    while (sp) {
      const p = stack[--sp];
      size++;
      const x = p % W;
      if (x > 0 && m[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && m[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && m[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && m[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    ids.push(label); sizes.push(size);
    if (size > bestSize) { bestSize = size; bestId = label; }
  }
  if (bestId < 0) return;
  /* Several taps on the same wall can grow two regions that only meet later, and
     one tap near a crease can leave a sliver. Keep every region that is a real
     piece of wall, drop only specks. */
  const keepMin = Math.max(600, Math.round(bestSize * 0.06));
  // second pass: clear every pixel not in the winning component
  seen.fill(0);
  let sp = 0;
  const seedIdx = [];
  for (let p = 0; p < N; p++) if (m[p]) { seedIdx.push(p); break; }
  // relabel the winning component by growing from a pixel that belongs to it
  // (walk components again, but only keep the largest)
  let current = 0, keep = new Uint8Array(N);
  seen.fill(0);
  for (let p0 = 0; p0 < N; p0++) {
    if (!m[p0] || seen[p0]) continue;
    current++;
    sp = 0;
    const members = [];
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      const x = p % W;
      if (x > 0 && m[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && m[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && m[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && m[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (members.length >= keepMin) { for (let i = 0; i < members.length; i++) keep[members[i]] = 1; }
  }
  for (let p = 0; p < N; p++) if (m[p] && !keep[p]) m[p] = 0;
}

/* Close the areas the region encloses, and only those that are a stain, a patch
   of plaster or a shadow. Strong lines count as walls here, so a socket ringed
   by its own outline and the cable is enclosed too: it is an object and stays
   out, at any tolerance. */
function photoHoles(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, edge = PH.ngrid.edge, bar = PH.barrier;
  const outside = s.tmp2;
  outside.fill(0);
  const stack = PH.stack;
  let sp = 0;
  const open = p => !m[p] && !bar[p] && !outside[p];
  const push = p => { if (open(p)) { outside[p] = 1; stack[sp++] = p; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (sp) {
    const p = stack[--sp];
    const x = p % W;
    if (x > 0) push(p - 1);
    if (x < W - 1) push(p + 1);
    if (p >= W) push(p - W);
    if (p < N - W) push(p + W);
  }
  const seen = new Uint8Array(N);
  const maxHole = N * 0.12;
  const hardEdge = 42;
  for (let p0 = 0; p0 < N; p0++) {
    if (m[p0] || bar[p0] || outside[p0] || seen[p0]) continue;
    sp = 0;
    const members = [];
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      const x = p % W;
      if (x > 0 && open(p - 1) && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && open(p + 1) && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && open(p - W) && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && open(p + W) && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (members.length > maxHole) continue;
    let inner = 0, hard = 0, rimM = 0, rimB = 0;
    for (let i = 0; i < members.length; i++) {
      const p = members[i], x = p % W, y = (p - x) / W;
      if (x > 0) { if (m[p - 1]) rimM++; else if (bar[p - 1]) rimB++; }
      if (x < W - 1) { if (m[p + 1]) rimM++; else if (bar[p + 1]) rimB++; }
      if (p >= W) { if (m[p - W]) rimM++; else if (bar[p - W]) rimB++; }
      if (p < N - W) { if (m[p + W]) rimM++; else if (bar[p + W]) rimB++; }
      if (x < 2 || y < 2 || x > W - 3 || y > H - 3) continue;
      if (!open(p - 1) || !open(p + 1) || !open(p - W) || !open(p + W) ||
          !open(p - W - 1) || !open(p - W + 1) || !open(p + W - 1) || !open(p + W + 1)) continue;
      inner++;
      if (edge[p] > hardEdge) hard++;
    }
    if (inner < 4) continue;
    if (rimB > 0.5 * (rimM + rimB)) continue;    // ringed by strong lines: an object
    if (hard / inner > 0.03) continue;
    for (let i = 0; i < members.length; i++) { m[members[i]] = 255; s.gapMark[members[i]] = 1; }
  }
}

/* Grow the finished region back by a pixel or two, but never onto a strong line
   or a busy patch: that closes the gap around a socket and the notches along a
   skirting without letting the tint onto the frame. */
function photoGrow(k, passes) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, m = s.mask, t = s.tmp2, bar = PH.barrier, busy = PH.busy;
  for (let i = 0; i < passes; i++) {
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const p = row + x;
        if (m[p]) { t[p] = 255; continue; }
        if (bar[p] || busy[p]) { t[p] = 0; continue; }
        const up = y > 0 && m[p - W], dn = y < H - 1 && m[p + W];
        const lf = x > 0 && m[p - 1], rt = x < W - 1 && m[p + 1];
        t[p] = (up || dn || lf || rt) ? 255 : 0;
      }
    }
    m.set(t);
  }
}

/* Take the busy patches out of the region: that is what keeps a socket, a
   switch and a cable out of the tint. The hole pass then re-checks each one and
   leaves it alone because its outline is a hard edge. */
function photoCarveBusy(k) {
  const s = PH.surf[k];
  if (!s) return;
  const N = PH.W * PH.H, m = s.mask, prot = PH.protect;
  for (let p = 0; p < N; p++) if (m[p] && prot[p]) m[p] = 0;
}

/* Close the tiny pinholes a stain leaves behind, whatever their outline looks
   like. The size cap is what keeps a socket out: it is far bigger than a speck. */
function photoFillSpecks(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, base = PH.base;
  const outside = s.tmp2, stack = PH.stack;
  outside.fill(0);
  let sp = 0;
  const push = p => { if (!m[p] && !outside[p]) { outside[p] = 1; stack[sp++] = p; } };
  for (let x = 0; x < W; x++) { push(x); push((H - 1) * W + x); }
  for (let y = 0; y < H; y++) { push(y * W); push(y * W + W - 1); }
  while (sp) {
    const p = stack[--sp];
    const x = p % W;
    if (x > 0) push(p - 1);
    if (x < W - 1) push(p + 1);
    if (p >= W) push(p - W);
    if (p < N - W) push(p + W);
  }
  const seen = new Uint8Array(N);
  const maxArea = Infinity;
  for (let p0 = 0; p0 < N; p0++) {
    if (m[p0] || outside[p0] || seen[p0]) continue;
    sp = 0;
    const members = [];
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      if (members.length > maxArea) break;
      const x = p % W;
      if (x > 0 && !m[p - 1] && !outside[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && !m[p + 1] && !outside[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && !m[p - W] && !outside[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && !m[p + W] && !outside[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    let guarded = false, hard = 0, mr = 0, mg = 0, mb = 0;
    for (let i = 0; i < members.length; i++) {
      const q = members[i], qi = q * 4;
      if (PH.protect[q]) guarded = true;
      if (PH.ngrid.edge[q] > 42) hard++;
      mr += base[qi]; mg += base[qi + 1]; mb += base[qi + 2];
    }
    const n = members.length;
    mr /= n; mg /= n; mb /= n;
    /* The tone just outside the hole, taken from the wall itself. A patch of
       missing plaster is close to it; a socket, a cable or a window is not. */
    let rr = 0, rg = 0, rb = 0, rn = 0;
    for (let i = 0; i < n; i++) {
      const q = members[i], x = q % W, y = (q - x) / W;
      for (let dy = -4; dy <= 4; dy++) {
        const yy = y + dy;
        if (yy < 0 || yy >= H) continue;
        for (let dx = -4; dx <= 4; dx++) {
          const xx = x + dx;
          if (xx < 0 || xx >= W) continue;
          const t = yy * W + xx;
          if (!m[t]) continue;
          const ti = t * 4;
          rr += base[ti]; rg += base[ti + 1]; rb += base[ti + 2]; rn++;
        }
      }
    }
    let tone = 0;
    if (rn) { rr /= rn; rg /= rn; rb /= rn; tone = Math.abs(mr - rr) + Math.abs(mg - rg) + Math.abs(mb - rb); }
    /* A mark close in tone to the wall is plaster and gets painted over, hard
       outline or not; anything holding its own tone stays out. */
    const soft = tone < 30 || (!guarded && tone < 60);
    if (soft && members.length <= maxArea) {
      for (let i = 0; i < members.length; i++) { m[members[i]] = 255; s.gapMark[members[i]] = 1; }
    }
  }
}

/* A hole in the paint, or a patch of missing plaster, sits inside the wall with
   wall within a short reach on every side. A socket, a cable or a window is
   longer than that reach, or simply too big to be a gap in the paint. So a patch
   is closed when every pixel of it is near the wall in all four directions and
   the patch is small; anything else is an object and stays out. */
function photoFillGaps(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask;
  const R = Math.min(48, Math.max(10, Math.round(Math.min(W, H) * 0.05)));
  const maxPatch = Math.round(N * 0.0028);
  const lf = PH.gapA, rt = PH.gapB, up = PH.gapC, dn = PH.gapD;
  const far = 1 << 28;
  for (let y = 0; y < H; y++) {
    const row = y * W;
    let d = far;
    for (let x = 0; x < W; x++) { const p = row + x; if (m[p]) d = 0; else if (d < far) d++; lf[p] = d; }
    d = far;
    for (let x = W - 1; x >= 0; x--) { const p = row + x; if (m[p]) d = 0; else if (d < far) d++; rt[p] = d; }
  }
  for (let x = 0; x < W; x++) {
    let d = far;
    for (let y = 0; y < H; y++) { const p = y * W + x; if (m[p]) d = 0; else if (d < far) d++; up[p] = d; }
    d = far;
    for (let y = H - 1; y >= 0; y--) { const p = y * W + x; if (m[p]) d = 0; else if (d < far) d++; dn[p] = d; }
  }
  const seen = s.tmp2, stack = PH.stack, mark = s.gapMark;
  seen.fill(0);
  PH.gapStats = { R: R, max: maxPatch, tried: 0, filled: 0, skip: {} };
  for (let p0 = 0; p0 < N; p0++) {
    if (m[p0] || seen[p0]) continue;
    let sp = 0;
    const members = [];
    stack[sp++] = p0; seen[p0] = 1;
    let x0 = W, x1 = -1, y0 = H, y1 = -1, over = false;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      if (members.length > maxPatch) { over = true; break; }
      const x = p % W, yy = (p - x) / W;
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
      if (x > 0 && !m[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && !m[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && !m[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && !m[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (over || members.length < 8) continue;
    PH.gapStats.tried++;
    /* A gap is small in both directions; an object is not. */
    if (x1 - x0 + 1 > 2 * R || y1 - y0 + 1 > 2 * R) { PH.gapStats.skip.big = (PH.gapStats.skip.big||0)+1; continue; }
    if (x0 < 2 || y0 < 2 || x1 > W - 3 || y1 > H - 3) continue;
    /* and the wall really does surround it. */
    const cx = (x0 + x1) >> 1, cy = (y0 + y1) >> 1, cp = cy * W + cx;
    if (lf[cp] > R || rt[cp] > R || up[cp] > R || dn[cp] > R) { PH.gapStats.skip.far = (PH.gapStats.skip.far||0)+1; continue; }
    PH.gapStats.filled++;
    for (let i = 0; i < members.length; i++) { m[members[i]] = 255; mark[members[i]] = 1; }
  }
}

/* Leave a one-pixel gap along the strongest lines: a window frame, a door
   frame, a ceiling line. */
function photoEdgeTrim(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, edge = PH.ngrid.edge, mark = s.tmp2;
  mark.fill(0);
  const strong = 44;
  for (let p = 0; p < N; p++) if (m[p] && edge[p] > strong) mark[p] = 1;
  for (let y = 1; y < H - 1; y++) {
    const row = y * W;
    for (let x = 1; x < W - 1; x++) {
      const p = row + x;
      if (!m[p]) continue;
      if (mark[p] || mark[p - 1] || mark[p + 1] || mark[p - W] || mark[p + W]) m[p] = 0;
    }
  }
}

function photoStrokeApply(k, stroke) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, m = s.mask;
  const r = Math.max(2, Math.round(stroke.size / 2));
  const val = stroke.mode === 'erase' ? 0 : 255;
  const stamp = (cx, cy) => {
    const x0 = Math.max(0, Math.round(cx) - r), x1 = Math.min(W - 1, Math.round(cx) + r);
    const y0 = Math.max(0, Math.round(cy) - r), y1 = Math.min(H - 1, Math.round(cy) + r);
    const r2 = r * r;
    for (let y = y0; y <= y1; y++) {
      const dy = y - cy, row = y * W;
      for (let x = x0; x <= x1; x++) {
        const dx = x - cx;
        if (dx * dx + dy * dy <= r2) m[row + x] = val;
      }
    }
  };
  const pts = stroke.pts;
  if (!pts.length) return;
  if (pts.length === 1) { stamp(pts[0].x, pts[0].y); return; }
  const step = Math.max(1, r / 2);
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i];
    const dx = b.x - a.x, dy = b.y - a.y;
    const dist = Math.hypot(dx, dy);
    const n = Math.max(1, Math.ceil(dist / step));
    for (let j = 0; j <= n; j++) stamp(a.x + dx * (j / n), a.y + dy * (j / n));
  }
}

/* Where a sunlit patch meets the shaded wall the fill legitimately stops for a
   few pixels, which left a pale seam across the wall. A pixel that is wall on
   both sides of it and sits between them in brightness is a blend pixel, not an
   object, so it joins. Repeated until the seam is closed. */
/* A socket plate is the same colour as the wall, so no tone test finds it. What
   it is, though, is a small pocket closed off by its own outline. Anything shut
   in by hard edges that the fill did not start in is an object, so it is taken
   back out of the mask. */
function photoCarveEnclosed(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, bar = PH.barrier;
  const seen = new Uint8Array(N), stack = new Int32Array(N);
  const seedAt = new Uint8Array(N);
  for (let i = 0; i < s.seeds.length; i++) {
    const x = Math.floor(s.seeds[i].x), y = Math.floor(s.seeds[i].y);
    for (let dy = -2; dy <= 2; dy++) {
      const yy = y + dy;
      if (yy < 0 || yy >= H) continue;
      for (let dx = -2; dx <= 2; dx++) {
        const xx = x + dx;
        if (xx < 0 || xx >= W) continue;
        seedAt[yy * W + xx] = 1;
      }
    }
  }
  const members = [];
  for (let p0 = 0; p0 < N; p0++) {
    if (bar[p0] || seen[p0]) continue;
    let sp = 0, touch = 0, hasSeed = 0;
    members.length = 0;
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      const x = p % W, y = (p - x) / W;
      if (x === 0 || y === 0 || x === W - 1 || y === H - 1) touch = 1;
      if (seedAt[p]) hasSeed = 1;
      if (x > 0 && !bar[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && !bar[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && !bar[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && !bar[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (touch || hasSeed || members.length > N * 0.08) continue;
    for (let i = 0; i < members.length; i++) { const p = members[i]; PH.protect[p] = 1; if (m[p]) m[p] = 0; }
  }
}

function photoSealSeams(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, base = PH.base;
  const add = new Uint8Array(N);
  const lumAt = p => (base[p * 4] * 77 + base[p * 4 + 1] * 150 + base[p * 4 + 2] * 29) >> 8;
  for (let iter = 0; iter < 5; iter++) {
    add.fill(0);
    let added = 0;
    for (let y = 1; y < H - 1; y++) {
      const row = y * W;
      for (let x = 1; x < W - 1; x++) {
        const p = row + x;
        if (m[p] || PH.window[p]) continue;
        const L = m[p - 1], R = m[p + 1], U = m[p - W], D = m[p + W];
        const n = (L ? 1 : 0) + (R ? 1 : 0) + (U ? 1 : 0) + (D ? 1 : 0);
        if (n < 2) continue;
        /* Only a gap between two filled sides counts. A corner would let the
           mask creep outwards into the ceiling or the window reveal. */
        if (n === 2 && !((L && R) || (U && D))) continue;
        let mn = 255, mx = 0;
        if (L) { const l = lumAt(p - 1); if (l < mn) mn = l; if (l > mx) mx = l; }
        if (R) { const l = lumAt(p + 1); if (l < mn) mn = l; if (l > mx) mx = l; }
        if (U) { const l = lumAt(p - W); if (l < mn) mn = l; if (l > mx) mx = l; }
        if (D) { const l = lumAt(p + W); if (l < mn) mn = l; if (l > mx) mx = l; }
        const l = lumAt(p);
        if (l < mn - 4 || l > mx + 4) continue;
        add[p] = 1; added++;
      }
    }
    if (!added) break;
    for (let p = 0; p < N; p++) if (add[p]) { m[p] = 255; s.gapMark[p] = 1; }
  }
}

function photoPolyFill(k, poly) {
  const s = PH.surf[k];
  if (!s || !poly || poly.length < 3) return;
  const W = PH.W, H = PH.H, m = s.mask;
  let minY = H, maxY = 0;
  for (let i = 0; i < poly.length; i++) {
    if (poly[i].y < minY) minY = poly[i].y;
    if (poly[i].y > maxY) maxY = poly[i].y;
  }
  minY = Math.max(0, Math.floor(minY)); maxY = Math.min(H - 1, Math.ceil(maxY));
  const xs = [];
  for (let y = minY; y <= maxY; y++) {
    xs.length = 0;
    const cy = y + 0.5;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      if ((a.y <= cy && b.y > cy) || (b.y <= cy && a.y > cy)) {
        xs.push(a.x + (cy - a.y) / (b.y - a.y) * (b.x - a.x));
      }
    }
    if (xs.length < 2) continue;
    xs.sort((p, q) => p - q);
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const x0 = Math.max(0, Math.round(xs[i])), x1 = Math.min(W - 1, Math.round(xs[i + 1]));
      const row = y * W;
      /* A shape drawn around a window must not paint the window: the outline is
         the fastest route when the fill struggles, so it skips what the edge
         detector already called an object. */
      for (let x = x0; x <= x1; x++) {
        const p = row + x;
        if (PH.busy[p] || PH.window[p] || PH.protect[p] || PH.barrier[p]) continue;
        m[p] = 255;
      }
    }
  }
}

/* The clean-up that runs automatically and again from the Clean edges button:
   snap the bottom to the skirting line, drop anything below it, open out thin
   trails, remove small stray blobs, and keep off the protected objects. */
/* The paint on a real wall does not stop in a ragged line: it runs up to the
   ceiling and down behind the units. So each column is carried on up to the
   ceiling line and on down over the soft shadow at the bottom of the paint,
   stopping at the first hard outline or protected object. */
function photoColumnExtend(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, m = s.mask, busy = PH.busy, edge = PH.ngrid.edge;
  const maxUp = Math.round(H * 0.18), maxDown = Math.round(H * 0.14);
  const lum = PH.grid.lum;
  if (s.ceilRow && s.ceilRow > 1) {
    /* The ceiling line slopes across a photo, and on his wall the ceiling is
       darker than the wall itself while the grime along the join is darker
       still. So the line is found per column as where the ceiling's own tone
       first drops away; everything below that, grime included, is wall. */
    const band = Math.min(H - 2, Math.round(H * 0.35));
    const colLine = new Int16Array(W);
    for (let x = 0; x < W; x++) {
      let ceil = 0, cn = 0;
      for (let y = 0; y < Math.min(20, H); y++) { ceil += lum[y * W + x]; cn++; }
      ceil /= Math.max(1, cn);
      let cy = 0;
      for (let y = 1; y < band; y++) {
        let sm = 0;
        for (let k = 0; k < 5; k++) sm += lum[Math.min(H - 1, y + k) * W + x];
        if (sm / 5 < ceil - 14) { cy = y; break; }
      }
      if (cy >= 2) colLine[x] = cy;
    }
    /* A ceiling line is a straight join, so the row is smoothed across the
       columns: a wobbly edge is the one thing that reads as fake. */
    for (let x = 0; x < W; x++) {
      const win = [];
      for (let k = -6; k <= 6; k++) {
        const xx = x + k;
        if (xx >= 0 && xx < W && colLine[xx]) win.push(colLine[xx]);
      }
      if (!win.length) continue;
      win.sort((a, b) => a - b);
      colLine[x] = win[win.length >> 1];
    }
    /* A second, wider smoothing turns the line into the straight join a ceiling
       makes, so the wall meets the ceiling without following the grime. */
    const smooth = new Int16Array(W);
    for (let x = 0; x < W; x++) {
      let sum = 0, n2 = 0;
      for (let k = -14; k <= 14; k++) {
        const xx = x + k;
        if (xx < 0 || xx >= W || !colLine[xx]) continue;
        sum += colLine[xx]; n2++;
      }
      smooth[x] = n2 ? Math.round(sum / n2) : 0;
    }
    for (let x = 0; x < W; x++) if (smooth[x]) colLine[x] = smooth[x];
    for (let x = 0; x < W; x++) {
      const cy = colLine[x];
      if (cy < 2) continue;
      let y0 = -1;
      for (let y = cy + 1; y < H; y++) { if (m[y * W + x]) { y0 = y; break; } }
      if (y0 < 0 || y0 - cy > maxUp) continue;
      for (let y = y0 - 1; y > cy; y--) {
        const p = y * W + x;
        if (m[p]) continue;
        m[p] = 255;
      }
    }
  }
  if (!s.skirtRow) {
    for (let x = 0; x < W; x++) {
      let y0 = -1;
      for (let y = H - 1; y >= 0; y--) { if (m[y * W + x]) { y0 = y; break; } }
      if (y0 < 0) continue;
      let run = 0;
      for (let y = y0 + 1; y < H && run < maxDown; y++) {
        const p = y * W + x;
        if (m[p]) continue;
        if (busy[p] || edge[p] > 34) break;
        m[p] = 255; run++;
      }
    }
  }
}

function photoClean(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, N = W * H, m = s.mask, t = s.tmp, auto = s.autoMask;
  const busy = PH.busy;
  // 1. keep off the protected objects
  const gapMark = s.gapMark;
  for (let p = 0; p < N; p++) if (m[p] && busy[p] && auto[p] && !gapMark[p]) m[p] = 0;
  // 2. nothing below the skirting line
  if (s.skirtRow && s.skirtRow < H) {
    for (let y = s.skirtRow; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) if (auto[row + x]) m[row + x] = 0;
    }
  }
  // 2b. the wall runs up to the ceiling line and down under the counter
  photoColumnExtend(k);
  // 3. opening: a trail one or two pixels wide does not survive
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let x = 0; x < W; x++) {
      const p = row + x;
      if (!m[p]) { t[p] = 0; continue; }
      if (!auto[p]) { t[p] = 255; continue; }
      const ok = (x > 0 && m[p - 1]) && (x < W - 1 && m[p + 1]) && (y > 0 && m[p - W]) && (y < H - 1 && m[p + W]);
      t[p] = ok ? 255 : 0;
    }
  }
  m.set(t);
  for (let y = 0; y < H; y++) {
    const row = y * W;
    for (let x = 0; x < W; x++) {
      const p = row + x;
      if (m[p]) { t[p] = 255; continue; }
      if (auto[p]) { t[p] = 0; continue; }
      const ok = (x > 0 && m[p - 1]) || (x < W - 1 && m[p + 1]) || (y > 0 && m[p - W]) || (y < H - 1 && m[p + W]);
      t[p] = ok ? 255 : 0;
    }
  }
  m.set(t);
  // 4. small disconnected blobs
  const seen = s.tmp2, stack = PH.stack;
  seen.fill(0);
  const minArea = 500;
  for (let p0 = 0; p0 < N; p0++) {
    if (!m[p0] || seen[p0]) continue;
    let sp = 0;
    const members = [];
    stack[sp++] = p0; seen[p0] = 1;
    while (sp) {
      const p = stack[--sp];
      members.push(p);
      const x = p % W;
      if (x > 0 && m[p - 1] && !seen[p - 1]) { seen[p - 1] = 1; stack[sp++] = p - 1; }
      if (x < W - 1 && m[p + 1] && !seen[p + 1]) { seen[p + 1] = 1; stack[sp++] = p + 1; }
      if (p >= W && m[p - W] && !seen[p - W]) { seen[p - W] = 1; stack[sp++] = p - W; }
      if (p < N - W && m[p + W] && !seen[p + W]) { seen[p + W] = 1; stack[sp++] = p + W; }
    }
    if (members.length < minArea) for (let i = 0; i < members.length; i++) m[members[i]] = 0;
  }
  // 5. nothing else: holes were closed before the brush edits, so an erase
  // the user made is not refilled by the automatic pass
}

function photoMorph(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, m = s.mask, t = s.tmp;
  const erode = () => {
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const p = row + x;
        if (!m[p]) { t[p] = 0; continue; }
        const ok = (x > 0 && m[p - 1]) && (x < W - 1 && m[p + 1]) && (y > 0 && m[p - W]) && (y < H - 1 && m[p + W]);
        t[p] = ok ? 255 : 0;
      }
    }
  };
  const dilate = () => {
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const p = row + x;
        if (m[p]) { t[p] = 255; continue; }
        const ok = (x > 0 && m[p - 1]) || (x < W - 1 && m[p + 1]) || (y > 0 && m[p - W]) || (y < H - 1 && m[p + W]);
        t[p] = ok ? 255 : 0;
      }
    }
  };
  for (let i = 0; i < 2; i++) {
    erode(); m.set(t);
    dilate(); m.set(t);
    dilate(); m.set(t);
    erode(); m.set(t);
  }
}

function photoFeather(k) {
  const s = PH.surf[k];
  if (!s) return;
  const W = PH.W, H = PH.H, m = s.mask, a = s.alpha, t = s.tmp;
  const pass = (src, dst) => {
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const i = row + x;
        const l1 = x > 0 ? src[i - 1] : src[i], l2 = x > 1 ? src[i - 2] : l1;
        const r1 = x < W - 1 ? src[i + 1] : src[i], r2 = x < W - 2 ? src[i + 2] : r1;
        dst[i] = (l2 + 4 * l1 + 6 * src[i] + 4 * r1 + r2) >> 4;
      }
    }
    for (let y = 0; y < H; y++) {
      const row = y * W;
      for (let x = 0; x < W; x++) {
        const i = row + x;
        const u1 = y > 0 ? dst[i - W] : dst[i], u2 = y > 1 ? dst[i - 2 * W] : u1;
        const d1 = y < H - 1 ? dst[i + W] : dst[i], d2 = y < H - 2 ? dst[i + 2 * W] : d1;
        src[i] = (u2 + 4 * u1 + 6 * dst[i] + 4 * d1 + d2) >> 4;
      }
    }
  };
  a.set(m);
  pass(a, t);
  pass(a, t);
}

function photoRebuild(k) {
  const s = PH.surf[k];
  if (!s) return;
  s.mask.fill(0);
  s.gapMark.fill(0);
  if (s.seeds.length) {
    s.lmask.fill(0);
    for (let i = 0; i < s.seeds.length; i++) photoFillLow(k, s.seeds[i]);
    photoUpsample(k);
    photoCarveBusy(k);
    photoEdgeTrim(k);
    photoLargest(k);
    photoHoles(k);
    photoFillSpecks(k);
    photoFillGaps(k);
    photoGrow(k, 2);
    s.autoMask.set(s.mask);
  }
  for (let i = 0; i < s.polys.length; i++) photoPolyFill(k, s.polys[i]);
  for (let i = 0; i < s.strokes.length; i++) photoStrokeApply(k, s.strokes[i]);
  photoClean(k);
  photoCarveEnclosed(k);
  photoMorph(k);
  /* Last, after the carving and the tidying: anything that sealed the seam
     earlier was carved open again by the object pass. */
  photoSealSeams(k);
  photoFeather(k);
}

/* Hue and saturation come from the Tambour colour. The depth comes from the
   colour too: the wall's own mean brightness is mapped onto the swatch's
   brightness, and each pixel keeps its brightness relative to that mean. So the
   wall sits at the depth of the swatch, and its light and shade still read as
   light and shade instead of one flat fill. */
function photoComposite() {
  if (!PH.ready) return;
  const W = PH.W, H = PH.H, N = W * H, base = PH.base, out = PH.out.data;
  out.set(base);
  const idx = PH.idx, ac = PH.ac;
  idx.fill(0); ac.fill(0);
  const tgt = [];
  for (let i = 0; i < SURFACES.length; i++) {
    const key = SURFACES[i];
    const c = byCode(S.photo.colours[key]);
    const rgb = c && c.hx ? hexRgb(c.hx) : null;
    const hs = rgb ? rgbToHueSat(rgb[0], rgb[1], rgb[2]) : null;
    /* [hue, saturation, lightness] of the swatch itself. */
    tgt[i + 1] = hs ? [hs[0], hs[1], (Math.max(rgb[0], rgb[1], rgb[2]) + Math.min(rgb[0], rgb[1], rgb[2])) / 510] : null;
    if (!rgb) continue;
    const s = PH.surf[key];
    if (!s) continue;
    const a = s.alpha, t = i + 1, op = Math.max(0, Math.min(100, s.opacity)) / 100;
    if (op <= 0) continue;
    for (let p = 0; p < N; p++) {
      const v = a[p] * op;
      if (v > ac[p]) { ac[p] = v; idx[p] = t; }
    }
  }
  /* The wall's mean brightness, measured on the smoothed copy so a stain does
     not drag it around. */
  const lumS = PH.lumS || PH.grid.lum;
  const sumL = new Float64Array(SURFACES.length + 1), cntL = new Float64Array(SURFACES.length + 1);
  for (let p = 0; p < N; p++) {
    const al = ac[p];
    if (!al) continue;
    const t = idx[p];
    if (!tgt[t]) continue;
    sumL[t] += lumS[p] * al; cntL[t] += al;
  }
  const f = Math.max(0, Math.min(1, PH.strength / 100));
  for (let p = 0; p < N; p++) {
    const al = ac[p];
    if (!al) continue;
    const th = tgt[idx[p]];
    if (!th) continue;
    const pi = p * 4;
    const r = base[pi], g = base[pi + 1], b = base[pi + 2];
    const l0 = (Math.max(r, g, b) + Math.min(r, g, b)) / 510;
    /* Smooth the fine patchiness, keep the broad light and shade. */
    const l = l0 + (lumS[p] / 255 - l0) * 0.8;
    const mean = cntL[idx[p]] ? sumL[idx[p]] / cntL[idx[p]] / 255 : 0.5;
    let rel = l / Math.max(0.06, mean);
    if (rel > 1.45) rel = 1.45; else if (rel < 0.65) rel = 0.65;
    let lt = th[2] * rel;
    if (lt > 0.97) lt = 0.97; else if (lt < 0.03) lt = 0.03;
    const lUse = l + (lt - l) * f;
    const sat = th[1] * (0.55 + 0.45 * f);
    const c2 = hueSatToRgb(th[0], sat, lUse);
    const fv = al / 255;
    out[pi] = r + (c2[0] - r) * fv;
    out[pi + 1] = g + (c2[1] - g) * fv;
    out[pi + 2] = b + (c2[2] - b) * fv;
  }
  const cv = $('#photoCanvas');
  if (cv) {
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    cv.getContext('2d').putImageData(PH.out, 0, 0);
  }
  photoDrawPoly();
}

function photoDrawPoly() {
  const cv = $('#photoCanvas');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const pts = PH.poly;
  if (!pts || !pts.length) return;
  const dpr = 1;
  ctx.save();
  ctx.lineWidth = 2 * dpr;
  ctx.strokeStyle = '#ffffff';
  ctx.fillStyle = '#17605c';
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();
  for (let i = 0; i < pts.length; i++) {
    ctx.beginPath();
    ctx.arc(pts[i].x, pts[i].y, 4 * dpr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}
function photoLoad(file) {
  if (!file) return;
  const fail = msg => {
    const el = $('#photoStatus');
    if (el) el.textContent = msg || t('photoLoadErr');
  };
  const show = (src, iw, ih) => {
    if (!iw || !ih) return fail();
    const scale = Math.min(1, PHOTO_MAX / Math.max(iw, ih));
    const W = Math.max(1, Math.round(iw * scale));
    const H = Math.max(1, Math.round(ih * scale));
    const off = document.createElement('canvas');
    off.width = W; off.height = H;
    const ctx = off.getContext('2d');
    let data = null;
    try {
      ctx.drawImage(src, 0, 0, W, H);
      data = ctx.getImageData(0, 0, W, H);
    } catch (e) { data = null; }
    if (!data) return fail();
    // Put the photo on screen first, so a failure later cannot leave a blank view.
    const cv = $('#photoCanvas');
    if (cv) {
      cv.width = W; cv.height = H;
      try { cv.getContext('2d').drawImage(off, 0, 0); } catch (e) { /* ignore */ }
    }
    const stage = $('#photoStage');
    if (stage) stage.hidden = false;
    try {
      PH.W = W; PH.H = H;
      PH.base = new Uint8ClampedArray(data.data);
      PH.undo = []; PH.drag = null; PH.poly = null;
      photoAllocate();
      PH.ready = true;
      const tools = $('#photoTools');
      if (tools) tools.hidden = false;
      photoComposite();
      renderPhotoSurfaces();
      photoStatus(scale < 1 ? t('photoScaled', { w: W, h: H }) : '');
    } catch (e) {
      PH.ready = false;
      fail(t('photoLoadErr'));
    }
  };
  // The <img> path decodes and scales in one step and works in every Android
  // WebView; createImageBitmap is the fallback if the image element cannot read
  // the file at all.
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => {
    show(img, img.naturalWidth, img.naturalHeight);
    try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
  };
  img.onerror = () => {
    try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
    if (!window.createImageBitmap) return fail();
    createImageBitmap(file).then(bmp => show(bmp, bmp.width, bmp.height)).catch(() => fail());
  };
  img.src = url;
}

function photoPointToPixel(clientX, clientY) {
  const cv = $('#photoCanvas');
  if (!cv || !PH.ready) return null;
  const r = cv.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  const x = Math.floor((clientX - r.left) / r.width * PH.W);
  const y = Math.floor((clientY - r.top) / r.height * PH.H);
  if (x < 0 || y < 0 || x >= PH.W || y >= PH.H) return null;
  return { x: x, y: y };
}

function photoTintRgba(k) {
  const c = byCode(S.photo.colours[k]);
  const rgb = c && c.hx ? hexRgb(c.hx) : [23, 96, 92];
  const s = PH.surf[k];
  const op = s ? Math.max(0.15, Math.min(1, s.opacity / 100)) : 1;
  return 'rgba(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ',' + op.toFixed(2) + ')';
}

/* Preview while a brush stroke is in flight: the real mask is rebuilt once, on
   pointer up, so a drag does not re-render the whole photo on every move. */
function photoStrokePreview(pts, mode, size, k) {
  const cv = $('#photoCanvas');
  if (!cv || !pts.length) return;
  const ctx = cv.getContext('2d');
  ctx.save();
  ctx.lineWidth = Math.max(2, size);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = mode === 'erase' ? 'rgba(255,255,255,0.55)' : photoTintRgba(k);
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  if (pts.length === 1) ctx.lineTo(pts[0].x + 0.1, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  ctx.stroke();
  ctx.restore();
}

function photoDown(e) {
  const p = photoPointToPixel(e.clientX, e.clientY);
  if (!p) return;
  const k = S.photo.active;
  const s = PH.surf[k];
  if (!s) return;
  if (PH.mode === 'poly') {
    if (!PH.poly || PH.poly.k !== k) PH.poly = { k: k, pts: [] };
    PH.poly.pts.push(p);
    photoComposite();
    photoStatus();
    return;
  }
  if (PH.mode === 'brush' || PH.mode === 'erase') {
    PH.drag = { k: k, mode: PH.mode, size: PH.brush, pts: [p] };
    photoStrokePreview([p], PH.mode, PH.brush, k);
    return;
  }
  s.seeds.push(p);
  PH.undo.push({ k: k, kind: 'seed' });
  photoRebuild(k);
  photoComposite();
  renderPhotoSurfaces();
  photoStatus();
  if (!S.photo.colours[k]) pickPhotoColour(k);
}

function photoMove(e) {
  const d = PH.drag;
  if (!d) return;
  const p = photoPointToPixel(e.clientX, e.clientY);
  if (!p) return;
  const last = d.pts[d.pts.length - 1];
  const dx = p.x - last.x, dy = p.y - last.y;
  if (dx * dx + dy * dy < 4) return;
  d.pts.push(p);
  photoStrokePreview([last, p], d.mode, d.size, d.k);
}

function photoUp() {
  const d = PH.drag;
  PH.drag = null;
  if (!d || !d.pts.length) return;
  const s = PH.surf[d.k];
  if (!s) return;
  const stroke = { mode: d.mode, size: d.size, pts: d.pts.slice() };
  s.strokes.push(stroke);
  PH.undo.push({ k: d.k, kind: 'stroke', ref: stroke });
  photoRebuild(d.k);
  photoComposite();
  renderPhotoSurfaces();
  photoStatus();
}

function photoUndoLast() {
  const u = PH.undo.pop();
  if (!u) return;
  const s = PH.surf[u.k];
  if (!s) return;
  if (u.kind === 'seed') s.seeds.pop();
  else if (u.kind === 'stroke') {
    const i = s.strokes.indexOf(u.ref);
    if (i >= 0) s.strokes.splice(i, 1);
  } else if (u.kind === 'poly') {
    const i = s.polys.indexOf(u.ref);
    if (i >= 0) s.polys.splice(i, 1);
  }
  photoRebuild(u.k);
  photoComposite();
  renderPhotoSurfaces();
  photoStatus();
}

function photoClearAll() {
  if (!PH.ready) return;
  SURFACES.forEach(k => {
    const s = PH.surf[k];
    if (!s) return;
    s.seeds = []; s.strokes = []; s.polys = [];
    s.mask.fill(0); s.lmask.fill(0); s.alpha.fill(0);
  });
  PH.undo = []; PH.poly = null;
  photoComposite();
  renderPhotoSurfaces();
  photoStatus();
}

function photoClosePoly() {
  if (!PH.poly || PH.poly.pts.length < 3) { photoStatus(t('photoPolyNeed')); return; }
  const k = PH.poly.k;
  const s = PH.surf[k];
  const pts = PH.poly.pts.slice();
  PH.poly = null;
  s.polys.push(pts);
  PH.undo.push({ k: k, kind: 'poly', ref: pts });
  photoRebuild(k);
  photoComposite();
  renderPhotoSurfaces();
  photoStatus();
}

function photoCancelPoly() {
  PH.poly = null;
  photoComposite();
  photoStatus();
}

function pickPhotoColour(k) {
  S.photo.active = k;
  saveState();
  renderPhotoSurfaces();
  openPicker(t(k), code => {
    S.photo.colours[k] = code;
    saveState();
    closeModal();
    photoRebuild(k);
    photoComposite();
    renderPhotoSurfaces();
    photoStatus();
  });
}

function renderPhotoSurfaces() {
  const box = $('#photoSurfaceList');
  if (!box) return;
  box.innerHTML = SURFACES.map((k, i) => {
    const code = S.photo.colours[k];
    const c = code ? byCode(code) : null;
    const on = S.photo.active === k;
    const sw = c && c.hx
      ? 'style="background:' + c.hx + '"'
      : 'style="background:repeating-linear-gradient(45deg,#f2efe9,#f2efe9 6px,#e6e1d8 6px,#e6e1d8 12px)"';
    const s = PH.surf[k];
    const n = s ? s.seeds.length + s.strokes.length + s.polys.length : 0;
    const op = s ? s.opacity : 100;
    const l1 = '<span class="l1">' + esc(t(k)) + (c ? '<span class="code">' + esc(c.c) + '</span>' : '') + '</span>';
    const l2 = c
      ? '<span class="l2" dir="ltr">' + esc(c.en) + (c.hx ? '' : ' · ' + esc(t('noColourData'))) + '</span>'
      : '<span class="l2 none">' + esc(t('noColour')) + '</span>';
    const meta = (n ? '<span class="l2 regions">' + esc(t('photoRegions', { n: n })) + (op < 100 ? ' · ' + op + '%' : '') + '</span>' : '');
    return '<div class="srow photo-row' + (on ? ' active' : '') + '" data-photo-row="' + k + '">' +
      '<span class="snum">' + (i + 1) + '</span>' +
      '<span class="ssw" ' + sw + '></span>' +
      '<span class="smeta">' + l1 + l2 + meta + '</span>' +
      '<span class="sbtns"><button class="btn small" type="button" data-photo-pick="' + k + '">' + esc(t('pick')) + '</button>' +
      (c ? '<button class="btn small" type="button" data-photo-clear="' + k + '" aria-label="' + esc(t('clear')) + '">✕</button>' : '') +
      '</span></div>';
  }).join('');

  $$('[data-photo-row]').forEach(el => el.addEventListener('click', () => {
    S.photo.active = el.dataset.photoRow;
    if (PH.poly && PH.poly.k !== S.photo.active) PH.poly = null;
    saveState();
    renderPhotoSurfaces();
    photoSyncControls();
    photoComposite();
    photoStatus();
  }));
  $$('[data-photo-pick]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    pickPhotoColour(b.dataset.photoPick);
  }));
  photoChip();
  $$('[data-photo-clear]').forEach(b => b.addEventListener('click', e => {
    e.stopPropagation();
    const k = b.dataset.photoClear;
    S.photo.colours[k] = '';
    saveState();
    const s = PH.surf[k];
    if (s) { s.seeds = []; s.strokes = []; s.polys = []; s.mask.fill(0); s.lmask.fill(0); s.alpha.fill(0); }
    PH.undo = PH.undo.filter(u => u.k !== k);
    photoComposite();
    renderPhotoSurfaces();
    photoStatus();
  }));
}

/* Keep the sliders and the mode buttons showing the active surface's values. */
function photoChip() {
  const el = $('#photoChip');
  if (!el) return;
  const k = S.photo.active;
  const c = byCode(S.photo.colours[k]);
  const sw = c && c.hx
    ? 'style="background:' + c.hx + '"'
    : 'style="background:repeating-linear-gradient(45deg,#f2efe9,#f2efe9 6px,#e6e1d8 6px,#e6e1d8 12px)"';
  el.hidden = false;
  el.innerHTML = '<span class="chip-sw" ' + sw + '></span>' +
    '<span class="chip-meta">' +
    '<span class="chip-code">' + (c ? esc(c.c) : '—') + '</span>' +
    '<span class="chip-name" dir="ltr">' + (c ? esc(c.en || c.he || '') : esc(t('noColour'))) + '</span>' +
    '<span class="chip-surf">' + esc(t(k)) + '</span></span>';
}

function photoSyncControls() {
  const s = PH.surf[S.photo.active];
  const op = $('#photoOpacity'), opv = $('#photoOpacityVal');
  if (op && s) { op.value = String(s.opacity); if (opv) opv.textContent = s.opacity + '%'; }
  const st = $('#photoStrength'), stv = $('#photoStrengthVal');
  if (st) { st.value = String(PH.strength); if (stv) stv.textContent = PH.strength + '%'; }
  const bs = $('#photoBrush'), bsv = $('#photoBrushVal');
  if (bs) { bs.value = String(PH.brush); if (bsv) bsv.textContent = PH.brush; }
  const tl = $('#photoTol'), tlv = $('#photoTolVal');
  if (tl) { tl.value = String(PH.tol); if (tlv) tlv.textContent = PH.tol; }
  $$('#photoModes .mode').forEach(b => {
    if (b.dataset.mode === PH.mode) b.setAttribute('aria-pressed', 'true');
    else b.removeAttribute('aria-pressed');
  });
  const bw = $('#photoBrushRow');
  if (bw) bw.hidden = !(PH.mode === 'brush' || PH.mode === 'erase');
  const pw = $('#photoPolyRow');
  if (pw) pw.hidden = PH.mode !== 'poly';
}

function photoStatus(extra) {
  const el = $('#photoStatus');
  if (!el) return;
  if (!PH.ready) { el.textContent = t('photoNoPhoto'); return; }
  const k = S.photo.active;
  const key = PH.mode === 'brush' ? 'photoBrushHint'
    : PH.mode === 'erase' ? 'photoEraseHint'
    : PH.mode === 'poly' ? 'photoPolyHint'
    : (S.photo.colours[k] ? 'photoActive' : 'photoNeedColour');
  let text = t(key, { k: t(k) });
  if (extra) text += ' ' + extra;
  el.textContent = text;
}

function renderPhoto() {
  const stage = $('#photoStage'), tools = $('#photoTools');
  if (stage) stage.hidden = !PH.ready;
  if (tools) tools.hidden = !PH.ready;
  renderPhotoSurfaces();
  photoSyncControls();
  photoStatus();
  if (PH.ready) photoComposite();
}

/* ---------------- palettes ---------------- */
function renderPalettes() {
  const box = $('#paletteList');
  if (!box) return;
  if (!palettes.length) { box.innerHTML = '<p class="hint">' + esc(t('noPalettes')) + '</p>'; return; }
  const list = palettes.slice().sort((a, b) => b.ts - a.ts);
  box.innerHTML = list.map(p => {
    const chips = SURFACES.map(k => {
      const c = p.room && p.room[k] ? byCode(p.room[k]) : null;
      const bg = c && c.hx ? c.hx : '#f0ece4';
      return '<span class="chip" style="background:' + bg + '" title="' + esc(t(k)) + '"></span>';
    }).join('');
    const codes = SURFACES.map(k => (p.room && p.room[k]) ? t(k) + ' ' + p.room[k] : '').filter(Boolean).join(' · ');
    return '<div class="pal">' +
      '<div class="pal-head"><span class="pal-name">' + esc(p.name) + '</span>' +
      '<span class="pal-date">' + esc(new Date(p.ts).toLocaleDateString(S.lang === 'he' ? 'he-IL' : 'en-GB')) + '</span></div>' +
      '<div class="pal-strip">' + chips + '</div>' +
      '<div class="micro" style="direction:ltr;text-align:start">' + esc(codes) + '</div>' +
      '<div class="pal-actions" style="margin-top:8px">' +
      '<button class="btn small primary" type="button" data-load="' + esc(p.id) + '">' + esc(t('load')) + '</button>' +
      '<button class="btn small" type="button" data-rename="' + esc(p.id) + '">' + esc(t('rename')) + '</button>' +
      '<button class="btn small danger" type="button" data-del="' + esc(p.id) + '">' + esc(t('del')) + '</button>' +
      '</div></div>';
  }).join('');

  $$('[data-load]').forEach(b => b.addEventListener('click', () => {
    const p = palettes.find(x => x.id === b.dataset.load);
    if (!p) return;
    SURFACES.forEach(k => { S.room[k] = (p.room && p.room[k]) || ''; });
    saveState(); setView('room');
  }));
  $$('[data-rename]').forEach(b => b.addEventListener('click', () => {
    const p = palettes.find(x => x.id === b.dataset.rename);
    if (!p) return;
    const name = window.prompt(t('renamePrompt'), p.name);
    if (name && name.trim()) { p.name = name.trim().slice(0, 40); savePalettes(); renderPalettes(); }
  }));
  $$('[data-del]').forEach(b => b.addEventListener('click', () => {
    if (!window.confirm(t('delConfirm'))) return;
    palettes = palettes.filter(x => x.id !== b.dataset.del);
    savePalettes(); renderPalettes();
  }));
}

function saveCurrentPalette() {
  const input = $('#paletteName');
  const name = (input.value || '').trim().slice(0, 40) || (t('savePalette') + ' ' + new Date().toLocaleDateString(S.lang === 'he' ? 'he-IL' : 'en-GB'));
  const any = SURFACES.some(k => S.room[k]);
  palettes.push({ id: 'p' + Date.now().toString(36), name: name, ts: Date.now(), room: Object.assign({}, S.room) });
  savePalettes();
  input.value = '';
  const toast = $('#saveToast');
  toast.textContent = any ? t('saved') : t('savedEmpty');
  toast.hidden = false;
  setTimeout(() => { toast.hidden = true; }, 2600);
  renderPalettes();
}

/* ---------------- calculator ---------------- */
function product(id) {
  return DATA.products.find(p => p.id === id) || DATA.products[0] || null;
}
function variantOf(p, i) {
  if (!p) return { low: 0, high: 0, en: '', he: '' };
  const idx = Math.min(Math.max(0, i || 0), p.variants.length - 1);
  return p.variants[idx];
}
function fillProductSelects() {
  const tops = DATA.products.filter(p => p.type === 'topcoat');
  const primes = DATA.products.filter(p => p.type === 'primer');
  const shortCode = p => String(p.codes).split(',')[0].replace(/\(.*?\)/g, '').trim();
  const opt = p => '<option value="' + esc(p.id) + '">' + esc(S.lang === 'he' ? p.he : p.en) + ' · ' + esc(shortCode(p)) + '</option>';
  $('#cTop').innerHTML = tops.map(opt).join('');
  $('#cPrime').innerHTML = primes.map(opt).join('');
  $('#cTop').value = S.calc.top;
  $('#cPrime').value = S.calc.prime;
  fillVariantSelects();
}
function fillVariantSelects() {
  const tp = product(S.calc.top), pp = product(S.calc.prime);
  const mk = (p, sel, wrap, val) => {
    const el = $(sel), w = $(wrap);
    if (!p) return;
    if (p.variants.length > 1) {
      el.innerHTML = p.variants.map((v, i) => '<option value="' + i + '">' + esc((S.lang === 'he' ? v.he : v.en) + ' · ' + v.low + '-' + v.high + ' m²/L') + '</option>').join('');
      el.value = String(Math.min(val, p.variants.length - 1));
      w.hidden = false;
    } else {
      el.innerHTML = '<option value="0">' + esc((S.lang === 'he' ? p.variants[0].he : p.variants[0].en) + ' · ' + p.variants[0].low + '-' + p.variants[0].high + ' m²/L') + '</option>';
      w.hidden = false;
    }
  };
  mk(tp, '#cTopVar', '#cTopVarWrap', S.calc.topVar);
  mk(pp, '#cPrimeVar', '#cPrimeVarWrap', S.calc.primeVar);
}
function defaultCov(which) {
  const p = which === 'top' ? product(S.calc.top) : product(S.calc.prime);
  const v = variantOf(p, which === 'top' ? S.calc.topVar : S.calc.primeVar);
  return v.low;
}
function fillCalcForm() {
  const c = S.calc;
  const set = (id, v) => { const el = $('#' + id); if (el) el.value = v; };
  set('cL', c.L); set('cW', c.W); set('cH', c.H);
  set('cDoors', c.doors); set('cDoorW', c.doorW); set('cDoorH', c.doorH);
  set('cWins', c.wins); set('cWinW', c.winW); set('cWinH', c.winH);
  set('cTrimLen', c.trimLen); set('cTrimH', c.trimH); set('cCoats', c.coats);
  set('cCanSizes', c.canSizes);
  $('#cTextured').checked = !!c.textured;
  $('#cIncCeil').checked = !!c.incCeil;
  $('#cIncTrim').checked = !!c.incTrim;
  $('#cIncDoors').checked = !!c.incDoors;
  set('cCovTop', c.covTop === '' ? defaultCov('top') : c.covTop);
  set('cCovPrime', c.covPrime === '' ? defaultCov('prime') : c.covPrime);
}
function syncCalcFromDom() {
  const n = id => { const v = parseFloat($('#' + id).value); return isFinite(v) ? v : 0; };
  const c = S.calc;
  c.L = n('cL'); c.W = n('cW'); c.H = n('cH');
  c.doors = n('cDoors'); c.doorW = n('cDoorW'); c.doorH = n('cDoorH');
  c.wins = n('cWins'); c.winW = n('cWinW'); c.winH = n('cWinH');
  c.trimLen = $('#cTrimLen').value === '' ? '' : n('cTrimLen');
  c.trimH = n('cTrimH'); c.coats = Math.max(1, Math.round(n('cCoats') || 2));
  c.canSizes = $('#cCanSizes').value;
  c.covTop = $('#cCovTop').value;
  c.covPrime = $('#cCovPrime').value;
  c.textured = $('#cTextured').checked;
  c.incCeil = $('#cIncCeil').checked;
  c.incTrim = $('#cIncTrim').checked;
  c.incDoors = $('#cIncDoors').checked;
  saveState();
}

function packCans(need, sizes) {
  const s = Array.from(new Set(sizes)).sort((a, b) => b - a);
  if (!s.length || need <= 0) return { cans: [], total: 0 };
  let best = null;
  const countCans = cans => cans.reduce((t, x) => t + x[1], 0);
  const walk = (i, remaining, acc) => {
    if (i === s.length - 1) {
      const n = Math.max(0, Math.ceil(remaining / s[i] - 1e-9));
      const cans = n ? acc.concat([[s[i], n]]) : acc.slice();
      const total = cans.reduce((tt, x) => tt + x[0] * x[1], 0);
      if (!best || total < best.total - 1e-9 || (Math.abs(total - best.total) < 1e-9 && countCans(cans) < countCans(best.cans))) {
        best = { cans: cans, total: total };
      }
      return;
    }
    const max = Math.ceil(remaining / s[i]);
    for (let n = 0; n <= max; n++) {
      walk(i + 1, remaining - n * s[i], n ? acc.concat([[s[i], n]]) : acc);
    }
  };
  walk(0, need, []);
  return best || { cans: [], total: 0 };
}

function fmt(n, d) {
  const v = Math.round((n + Number.EPSILON) * Math.pow(10, d || 2)) / Math.pow(10, d || 2);
  return v.toLocaleString(S.lang === 'he' ? 'he-IL' : 'en-GB', { minimumFractionDigits: d || 2, maximumFractionDigits: d || 2 });
}

function computeCalc() {
  const c = S.calc;
  const L = Math.max(0, c.L), W = Math.max(0, c.W), H = Math.max(0, c.H);
  const perim = 2 * (L + W);
  const wallGross = perim * H;
  const doorArea = Math.max(0, c.doors) * Math.max(0, c.doorW) * Math.max(0, c.doorH);
  const winArea = Math.max(0, c.wins) * Math.max(0, c.winW) * Math.max(0, c.winH);
  const wallsNet = Math.max(0, wallGross - doorArea - winArea);
  const ceilingArea = L * W;
  const trimLen = (c.trimLen === '' || c.trimLen === null || c.trimLen === undefined) ? perim : Math.max(0, c.trimLen);
  const trimArea = trimLen * Math.max(0, c.trimH);
  const topArea = wallsNet + (c.incCeil ? ceilingArea : 0) + (c.incTrim ? trimArea : 0) + (c.incDoors ? doorArea : 0);
  const primeArea = wallsNet + (c.incCeil ? ceilingArea : 0);

  const topProd = product(c.top), primeProd = product(c.prime);
  const topVar = variantOf(topProd, c.topVar), primeVar = variantOf(primeProd, c.primeVar);
  const covTopDef = topVar.low, covPrimeDef = primeVar.low;
  const covTop = (c.covTop !== '' && isFinite(parseFloat(c.covTop))) ? parseFloat(c.covTop) : covTopDef;
  const covPrime = (c.covPrime !== '' && isFinite(parseFloat(c.covPrime))) ? parseFloat(c.covPrime) : covPrimeDef;
  const coats = Math.max(1, Math.round(c.coats || 2));
  const texOn = !!(c.textured && topProd && topProd.texturedHalf);
  const practicalTop = covTop * 0.75 * (texOn ? 0.5 : 1);
  const litresTop = topArea > 0 ? (topArea / practicalTop) * (coats / 2) : 0;
  const litresPrime = primeArea > 0 ? (primeArea / (covPrime * 0.75)) : 0;
  const sizes = String(c.canSizes || '18,4,1').split(/[,\s]+/).map(x => parseFloat(x)).filter(x => isFinite(x) && x > 0);
  return {
    perim, wallGross, doorArea, winArea, wallsNet, ceilingArea, trimLen, trimArea,
    topArea, primeArea, topProd, primeProd, topVar, primeVar,
    covTop, covPrime, covTopDef, covPrimeDef, coats, texOn, practicalTop,
    litresTop, litresPrime,
    cansTop: packCans(litresTop, sizes),
    cansPrime: packCans(litresPrime, sizes),
    sizes
  };
}

function cansText(pack) {
  if (!pack || !pack.cans.length) return '—';
  return pack.cans.map(x => x[1] + ' × ' + x[0] + ' ' + t('litresShort')).join(' + ');
}

function renderCalc() {
  const out = $('#calcOut');
  if (!out) return;
  const r = computeCalc();
  const covBadge = (val, def) => val === def
    ? '<span class="badge sheet">' + esc(t('badgeSheet')) + '</span>'
    : '<span class="badge over">' + esc(t('badgeOverride')) + '</span>';
  const row = (label, val, cls) => '<tr' + (cls ? ' class="' + cls + '"' : '') + '><td>' + esc(label) + '</td><td>' + val + '</td></tr>';

  let html = '<h2>' + esc(t('areas')) + '</h2><table class="calc-table">';
  html += row(t('wallGross'), fmt(r.wallGross) + ' m²');
  html += row(t('openings'), '− ' + fmt(r.doorArea + r.winArea) + ' m²');
  html += row(t('wallNet'), fmt(r.wallsNet) + ' m²');
  if (S.calc.incCeil) html += row(t('ceiling'), fmt(r.ceilingArea) + ' m²');
  if (S.calc.incTrim) html += row(t('trimArea'), fmt(r.trimArea) + ' m² (' + fmt(r.trimLen, 2) + ' m × ' + fmt(S.calc.trimH, 2) + ' m)');
  if (S.calc.incDoors) html += row(t('door'), fmt(r.doorArea) + ' m²');
  html += row(t('areaTotal'), '<strong>' + fmt(r.topArea) + ' m²</strong>', 'tot');
  html += row(t('areaPrimer'), fmt(r.primeArea) + ' m²');
  html += '</table>';

  html += '<h3>' + esc(t('topcoat')) + ': ' + esc(S.lang === 'he' ? r.topProd.he : r.topProd.en) + '</h3>';
  html += '<p class="micro">' + esc(S.lang === 'he' ? r.topVar.he : r.topVar.en) + ' · ' + esc(r.topVar.low + '-' + r.topVar.high) + ' m²/L · <span dir="ltr">' + esc(r.topProd.codes) + '</span> · ' + esc(t('perTwoCoats')) + '</p>';
  html += '<table class="calc-table">';
  html += row(t('covUsed'), esc(String(r.covTop)) + ' m²/L ' + covBadge(r.covTop, r.covTopDef));
  html += row(t('practical'), '<span class="badge sheet">' + esc(t('badgeSheet')) + '</span>');
  html += row(t('coats'), String(r.coats));
  html += row(t('litres'), '<span class="big">' + fmt(r.litresTop, 2) + '</span> ' + esc(t('litresShort')), 'tot');
  html += row(t('cans'), esc(cansText(r.cansTop)) + (r.cansTop.total ? ' <span class="micro">(' + fmt(r.cansTop.total, 0) + ' ' + esc(t('litresShort')) + ')</span>' : ''));
  html += '</table>';

  html += '<h3>' + esc(t('primer')) + ': ' + esc(S.lang === 'he' ? r.primeProd.he : r.primeProd.en) + '</h3>';
  html += '<p class="micro">' + esc(S.lang === 'he' ? r.primeVar.he : r.primeVar.en) + ' · ' + esc(r.primeVar.low + '-' + r.primeVar.high) + ' m²/L · <span dir="ltr">' + esc(r.primeProd.codes) + '</span> · ' + esc(t('perOneCoat')) + '</p>';
  html += '<table class="calc-table">';
  html += row(t('covUsed'), esc(String(r.covPrime)) + ' m²/L ' + covBadge(r.covPrime, r.covPrimeDef));
  html += row(t('litres'), '<span class="big">' + fmt(r.litresPrime, 2) + '</span> ' + esc(t('litresShort')), 'tot');
  html += row(t('cans'), esc(cansText(r.cansPrime)) + (r.cansPrime.total ? ' <span class="micro">(' + fmt(r.cansPrime.total, 0) + ' ' + esc(t('litresShort')) + ')</span>' : ''));
  html += '</table>';

  if (r.topProd.id === 'supercryl-acrynol') html += '<p class="note">' + esc(t('acrynolNote')) + '</p>';
  if (S.calc.textured && !r.topProd.texturedHalf) html += '<p class="micro" style="margin-top:8px">' + esc(t('texturedNotApplied')) + '</p>';
  if (r.texOn) html += '<p class="micro" style="margin-top:8px">' + esc(t('texturedApplied')) + '</p>';
  html += '<p class="micro" style="margin-top:10px">' + esc(t('primeAreaNote')) + '</p>';
  html += '<p class="micro">' + esc(t('doorNote')) + ' ' + esc(t('trimNote')) + ' ' + esc(t('canNote')) + '</p>';

  out.innerHTML = html;

  const trimInput = $('#cTrimLen');
  if (trimInput) trimInput.placeholder = fmt(r.perim, 2);

  const note = $('#covNote');
  if (note) {
    note.innerHTML = '<a href="' + esc(r.topProd.url) + '" target="_blank" rel="noopener">' + esc(t('badgeSheet')) + ' · ' + esc(S.lang === 'he' ? r.topProd.he : r.topProd.en) + '</a> · ' +
      '<a href="' + esc(r.primeProd.url) + '" target="_blank" rel="noopener">' + esc(S.lang === 'he' ? r.primeProd.he : r.primeProd.en) + '</a>';
  }
  const shop = $('#shopList');
  if (shop) shop.textContent = buildShopList(r);
}

function buildShopList(r) {
  const r2 = r || computeCalc();
  const lines = [];
  const today = new Date().toISOString().slice(0, 10);
  lines.push(t('shopTitle') + ' — ' + today);
  lines.push('');
  lines.push(t('shopColours'));
  let any = false;
  SURFACES.forEach(k => {
    const code = S.room[k];
    if (!code) return;
    any = true;
    const c = byCode(code);
    lines.push('  ' + t(k) + ': ' + code + ' ' + (c ? c.en : '') + (c && c.hx ? ' ' + c.hx : ''));
  });
  if (!any) lines.push('  ' + t('noColoursAssigned'));
  lines.push('');
  lines.push(t('shopProducts'));
  lines.push('  ' + t('topcoat') + ': ' + r2.topProd.en + ' (' + r2.topVar.en + ', ' + r2.topProd.codes + ') — ' + fmt(r2.litresTop, 2) + ' L — ' + cansText(r2.cansTop));
  lines.push('  ' + t('primer') + ': ' + r2.primeProd.en + ' (' + r2.primeProd.codes + ') — ' + fmt(r2.litresPrime, 2) + ' L — ' + cansText(r2.cansPrime));
  lines.push('');
  lines.push(t('areas') + ': ' + t('wallNet') + ' ' + fmt(r2.wallsNet) + ' m², ' + t('ceiling') + ' ' + fmt(r2.ceilingArea) + ' m², ' + t('trimArea') + ' ' + fmt(r2.trimArea) + ' m²');
  lines.push(t('covUsed') + ': ' + r2.covTop + ' m²/L (' + t('perTwoCoats') + ') × 0.75; ' + r2.covPrime + ' m²/L (' + t('perOneCoat') + ') × 0.75');
  lines.push('');
  lines.push(t('shopNote'));
  lines.push('Colours verified 28 December 2026; coverage from Tambour technical sheets, same date.');
  return lines.join('\n');
}

/* ---------------- about ---------------- */
function renderAbout() {
  const box = $('#aboutBody');
  if (!box) return;
  const li = arr => '<ul>' + arr.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
  box.className = 'about';
  box.innerHTML =
    '<h2>' + esc(t('aboutTitle')) + '</h2>' +
    '<p>' + esc(t('aboutWhat')) + '</p>' +
    '<h2>' + esc(t('aboutProv')) + '</h2>' +
    '<p>' + esc(t('aboutProvText')) + '</p>' +
    '<p>' + esc(t('aboutColours', { n: DATA.colours.length })) + '</p>' +
    '<h2>' + esc(t('aboutRules')) + '</h2>' + li(t('aboutRulesList')) +
    '<h2>' + esc(t('aboutLimits')) + '</h2>' + li(t('aboutLimitsList')) +
    '<p>' + esc(t('aboutUnverified')) + '</p>' +
    '<p>' + esc(t('aboutAffil')) + '</p>' +
    '<p>' + esc(t('disclaimerShort')) + '</p>' +
    '<p>' + esc(t('aboutInstall')) + '</p>' +
    '<p class="meta">' + esc(t('version')) + ' 1.1 · ' + esc(DATA_DATE) + ' · ' + DATA.colours.length + ' colours · ' + DATA.products.length + ' products</p>';
}

/* ---------------- init ---------------- */
function wire() {
  const q = $('#q');
  let timer = null;
  q.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => renderResults(q.value), 50);
  });
  $('#qClear').addEventListener('click', () => { q.value = ''; renderResults(''); q.focus(); });
  $('#langBtn').addEventListener('click', () => {
    S.lang = S.lang === 'he' ? 'en' : 'he';
    saveState(); applyLang();
  });
  $('#aboutBtn').addEventListener('click', () => setView('about'));
  $$('#tabbar .tab').forEach(b => b.addEventListener('click', () => setView(b.dataset.nav)));
  $('#modalClose').addEventListener('click', closeModal);
  $('#modal').addEventListener('click', e => { if (e.target === $('#modal')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  $('#savePalette').addEventListener('click', saveCurrentPalette);

  const pf = $('#photoPick');
  if (pf) pf.addEventListener('click', () => $('#photoFile').click());
  const ps = $('#photoShoot');
  if (ps) ps.addEventListener('click', () => $('#photoCam').click());
  const onPhotoFile = e => {
    const input = e.target;
    const f = input.files && input.files[0];
    if (!f) return;
    photoLoad(f);
    // Clearing the input straight away makes some Android WebViews drop the
    // file before it is read, so it is cleared after the decode has started.
    setTimeout(() => { try { input.value = ''; } catch (err) { /* ignore */ } }, 2000);
  };
  const pfi = $('#photoFile');
  if (pfi) pfi.addEventListener('change', onPhotoFile);
  const pci = $('#photoCam');
  if (pci) pci.addEventListener('change', onPhotoFile);
  const pu = $('#photoUndo');
  if (pu) pu.addEventListener('click', photoUndoLast);
  const pr = $('#photoReset');
  if (pr) pr.addEventListener('click', photoClearAll);
  const pt = $('#photoTol');
  if (pt) pt.addEventListener('input', e => {
    PH.tol = parseInt(e.target.value, 10) || 65;
    const lv = $('#photoTolVal');
    if (lv) lv.textContent = String(PH.tol);
    clearTimeout(PH.tolT);
    PH.tolT = setTimeout(() => {
      if (!PH.ready) return;
      SURFACES.forEach(k => { const s = PH.surf[k]; if (s && (s.seeds.length || s.strokes.length || s.polys.length)) photoRebuild(k); });
      photoComposite();
    }, 180);
  });
  const po = $('#photoOpacity');
  if (po) po.addEventListener('input', e => {
    const v = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0));
    const s = PH.surf[S.photo.active];
    if (!s) return;
    s.opacity = v;
    S.photo.opacity[S.photo.active] = v;
    saveState();
    const lv = $('#photoOpacityVal');
    if (lv) lv.textContent = v + '%';
    photoComposite();
    renderPhotoSurfaces();
  });
  const pst = $('#photoStrength');
  if (pst) pst.addEventListener('input', e => {
    PH.strength = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0));
    const lv = $('#photoStrengthVal');
    if (lv) lv.textContent = PH.strength + '%';
    photoComposite();
  });
  const pcl2 = $('#photoCleanBtn');
  if (pcl2) pcl2.addEventListener('click', () => {
    if (!PH.ready) return;
    SURFACES.forEach(k => { const s = PH.surf[k]; if (s && (s.seeds.length || s.strokes.length || s.polys.length)) { photoClean(k); photoMorph(k); photoFeather(k); } });
    photoComposite();
    renderPhotoSurfaces();
    photoStatus(t('photoCleanDone'));
  });
  const pb = $('#photoBrush');
  if (pb) pb.addEventListener('input', e => {
    PH.brush = parseInt(e.target.value, 10) || 26;
    const lv = $('#photoBrushVal');
    if (lv) lv.textContent = String(PH.brush);
  });
  $$('#photoModes .mode').forEach(b => b.addEventListener('click', () => {
    PH.mode = b.dataset.mode;
    if (PH.mode !== 'poly') PH.poly = null;
    photoSyncControls();
    photoStatus();
    photoComposite();
  }));
  const pd = $('#photoPolyDone');
  if (pd) pd.addEventListener('click', photoClosePoly);
  const pcl = $('#photoPolyCancel');
  if (pcl) pcl.addEventListener('click', photoCancelPoly);
  const pcv = $('#photoCanvas');
  if (pcv) {
    pcv.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { pcv.setPointerCapture(e.pointerId); } catch (err) { /* no capture */ }
      photoDown(e);
    });
    pcv.addEventListener('pointermove', e => { if (PH.drag) { e.preventDefault(); photoMove(e); } });
    pcv.addEventListener('pointerup', e => { e.preventDefault(); photoUp(); });
    pcv.addEventListener('pointercancel', () => photoUp());
  }

  const ids = ['cL', 'cW', 'cH', 'cDoors', 'cDoorW', 'cDoorH', 'cWins', 'cWinW', 'cWinH', 'cTrimLen', 'cTrimH', 'cCoats', 'cCanSizes', 'cCovTop', 'cCovPrime'];
  ids.forEach(id => { const el = $('#' + id); if (el) el.addEventListener('input', () => { syncCalcFromDom(); renderCalc(); }); });
  ['cTextured', 'cIncCeil', 'cIncTrim', 'cIncDoors'].forEach(id => {
    const el = $('#' + id); if (el) el.addEventListener('change', () => { syncCalcFromDom(); renderCalc(); });
  });
  $('#cTop').addEventListener('change', e => {
    S.calc.top = e.target.value; S.calc.topVar = 0; S.calc.covTop = '';
    fillVariantSelects(); $('#cCovTop').value = defaultCov('top');
    syncCalcFromDom(); renderCalc();
  });
  $('#cPrime').addEventListener('change', e => {
    S.calc.prime = e.target.value; S.calc.primeVar = 0; S.calc.covPrime = '';
    fillVariantSelects(); $('#cCovPrime').value = defaultCov('prime');
    syncCalcFromDom(); renderCalc();
  });
  $('#cTopVar').addEventListener('change', e => {
    S.calc.topVar = parseInt(e.target.value, 10) || 0; S.calc.covTop = '';
    $('#cCovTop').value = defaultCov('top');
    syncCalcFromDom(); renderCalc();
  });
  $('#cPrimeVar').addEventListener('change', e => {
    S.calc.primeVar = parseInt(e.target.value, 10) || 0; S.calc.covPrime = '';
    $('#cCovPrime').value = defaultCov('prime');
    syncCalcFromDom(); renderCalc();
  });

  $('#copyList').addEventListener('click', async () => {
    const text = $('#shopList').textContent;
    try {
      await navigator.clipboard.writeText(text);
      toastCopy(t('copied'));
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toastCopy(t('copied')); } catch (e2) { toastCopy('—'); }
      document.body.removeChild(ta);
    }
  });
  $('#saveList').addEventListener('click', () => {
    const text = $('#shopList').textContent;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'tambour-shopping-list-' + new Date().toISOString().slice(0, 10) + '.txt';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  });
}
function toastCopy(msg) {
  const el = $('#copyToast');
  el.textContent = msg; el.hidden = false;
  setTimeout(() => { el.hidden = true; }, 2200);
}

async function init() {
  loadState();
  loadPalettes();
  try {
    const [cols, prods] = await Promise.all([
      fetch(DATA_URL.colours).then(r => r.json()),
      fetch(DATA_URL.products).then(r => r.json())
    ]);
    DATA.colours = cols;
    DATA.products = prods;
    DATA.byCode = new Map(cols.map(c => [String(c.c).toUpperCase(), c]));
  } catch (e) {
    document.body.innerHTML = '<div style="padding:24px;font-family:sans-serif">Data could not be loaded. Reload once with a connection.</div>';
    return;
  }
  fillProductSelects();
  fillCalcForm();
  wire();
  applyLang();
  setView('colours');
  renderResults('');

  if ('serviceWorker' in navigator) {
    try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* no sw */ }
  }
}

document.addEventListener('DOMContentLoaded', init);
