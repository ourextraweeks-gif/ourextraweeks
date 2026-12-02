// Our Extra Weeks – shared listing helpers (home page + week pages).
// Loaded as a plain script before each page's own script, so everything here is global.

// Google Sheet (published CSV): Weeks tab and resort-info tab
const CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRXQ7GNHxBOEM3TWX11WuudebrzNXPdfz8GNRP71rvScQQz9jg1s25J8ULjlH7pJdjVOsDsxm_e8Hje/pub?gid=1539875952&single=true&output=csv';
const RESORT_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRXQ7GNHxBOEM3TWX11WuudebrzNXPdfz8GNRP71rvScQQz9jg1s25J8ULjlH7pJdjVOsDsxm_e8Hje/pub?gid=836794829&single=true&output=csv';

let resortInfo = {};

const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const MONTH_SHORT = { jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,oct:10,nov:11,dec:12 };
const DEST_OF = { kaan: 'maui', north: 'maui', kier: 'az', pv: 'pv', cancun: 'cancun', cabos: 'cabos' };
const DESTS = [['maui','Maui'],['az','Scottsdale'],['pv','Puerto Vallarta'],['cancun','Cancún'],['cabos','Los Cabos']];
// Destinations shown crossed out in the filter when they have no weeks left. Remove the entry when weeks are added again.
const SOLDOUT_DESTS = { az: 'Sold out for 2027' };
const PLACE = { maui: 'Maui', az: 'Scottsdale', pv: 'Puerto Vallarta', cancun: 'Cancún', cabos: 'Los Cabos' };
const FLOWER = { maui: '#D8435B', az: '#EDB443', pv: '#8E5BB5', cancun: '#39B3C2', cabos: '#E05FA8' };
const RESORT_NAME = { kaan: 'The Westin Kāʻanapali Ocean Resort Villas', north: 'The Westin Kāʻanapali Ocean Resort Villas North', kier: 'The Westin Kierland Villas', pv: 'Garza Blanca Puerto Vallarta', cancun: 'Garza Blanca Cancún', cabos: 'Garza Blanca Los Cabos' };
const FLOWER_BY_RESORT = { kaan: '#D8435B', north: '#EE7B30', kier: '#EDB443', pv: '#8E5BB5', cancun: '#39B3C2', cabos: '#E05FA8' };

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function parseDate(str) {
  if (!str) return null;
  const m = str.trim().match(/([a-z]{3})\s+(\d+)\s+(\d{4})/i);
  if (!m) return null;
  return { month: MONTH_SHORT[m[1].toLowerCase()], year: parseInt(m[3]), display: `${m[1]} ${m[2]}` };
}

function formatDateRange(s, e) {
  const sd = parseDate(s), ed = parseDate(e);
  if (!sd) return s || '';
  if (!ed) return s;
  return `${sd.display} – ${ed.display}, ${ed.year}`;
}

function parseCSV(text) {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];
  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, '').toLowerCase());
  return lines.slice(1).map(line => {
    const vals = []; let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { inQ = !inQ; }
      else if (ch === ',' && !inQ) { vals.push(cur.trim()); cur = ''; }
      else { cur += ch; }
    }
    vals.push(cur.trim());
    const obj = {};
    headers.forEach((h, i) => { obj[h] = (vals[i] || '').replace(/^"|"$/g, '').trim(); });
    return obj;
  }).filter(r => r['resort'] && r['resort'].length > 0);
}

function getLocation(l) { return l['city'] || l['location'] || ''; }

function getDateDisplay(l) {
  const s = l['start date'] || l['startdate'] || l['start_date'] || '';
  const e = l['end date'] || l['enddate'] || l['end_date'] || '';
  if (s && e) return formatDateRange(s, e);
  return l['dates'] || s || '';
}

function getMonth(l) {
  const s = l['start date'] || l['startdate'] || l['start_date'] || l['dates'] || '';
  const d = parseDate(s);
  return d ? d.month : null;
}

function getPromo(l) {
  const price = parseFloat((l['promo price'] || '').replace(/[^0-9.]/g, ''));
  const m = (l['promo ends'] || '').trim().match(/([a-z]{3})\s+(\d+)\s+(\d{4})/i);
  if (!price || !m) return null;
  const end = new Date(parseInt(m[3]), MONTH_SHORT[m[1].toLowerCase()] - 1, parseInt(m[2]), 23, 59, 59);
  if (new Date() > end) return null;
  return { price, label: l['promo label'] || 'Special', ends: `${m[1]} ${m[2]}` };
}

function getResortInfo(l) {
  const resortKey = (l['resort'] || '').toLowerCase().trim();
  const typeKey = (l['type'] || '').toLowerCase().trim();
  const exactMatch = Object.values(resortInfo).find(r =>
    (r['resort'] || '').toLowerCase().trim() === resortKey &&
    (r['type'] || '').toLowerCase().trim() === typeKey
  );
  if (exactMatch) return exactMatch;
  const nameMatch = Object.values(resortInfo).find(r => (r['resort'] || '').toLowerCase().trim() === resortKey);
  return nameMatch || {};
}

// Which resort sticker a listing belongs to
function resortKey(l) {
  const r = (l['resort'] || '').toLowerCase();
  const loc = getLocation(l).toLowerCase();
  const ka = /k[aā][’'ʻ‘]?anapali/.test(r);
  if (ka && r.includes('north')) return 'north';
  if (ka) return 'kaan';
  if (r.includes('kierland')) return 'kier';
  if (loc.includes('cabo') || r.includes('cabo')) return 'cabos';
  if (loc.includes('cancun') || loc.includes('cancún') || r.includes('cancun') || r.includes('cancún')) return 'cancun';
  if (r.includes('garza') || loc.includes('vallarta')) return 'pv';
  return '';
}


const SOLD_OUT_YEARS = ['2026'];

// Fetches the Weeks tab (returned) and the resort-info tab (stored in resortInfo).
async function fetchSheets() {
  const [res1, res2] = await Promise.all([fetch(CSV_URL), fetch(RESORT_CSV_URL)]);
  if (!res1.ok) throw new Error(`HTTP ${res1.status}`);
  const [text1, text2] = await Promise.all([res1.text(), res2.text()]);
  parseCSV(text2).forEach(r => { resortInfo[Object.keys(resortInfo).length] = r; });
  const parsed = parseCSV(text1);
  if (parsed.length === 0) throw new Error('No rows parsed');
  return parsed;
}

function isAvailable(r) {
  const s = (r['status'] || '').toLowerCase().trim();
  return s === 'available' && !SOLD_OUT_YEARS.includes(String(r['year']).trim());
}

function flowerSvg(color) {
  const petals = [0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-9" rx="7" ry="10" transform="rotate(${a})"/>`).join('');
  return `<svg width="26" height="26" viewBox="-20 -20 40 40" aria-hidden="true"><g fill="${color}" stroke="#1A1A1A" stroke-width="2.5">${petals}</g><circle r="3.5" fill="#F6D365" stroke="#1A1A1A" stroke-width="2"/></svg>`;
}

function roomTypeKey(room) {
  const r = String(room || '').toLowerCase();
  if (r.includes('studio')) return 'studio';
  const m = r.match(/(\d)/);
  return m ? m[1] + 'br' : '';
}

// Week page and "book this week" links
function weekUrl(ref) { return '/week.html?ref=' + encodeURIComponent(ref); }
function bookUrl(ref) { return '/?week=' + encodeURIComponent(ref) + '#contact'; }

function usdHTML(n) { return `$${Number(n).toLocaleString()}<span class="cur"> USD</span>`; }

// Everything a card or week page shows about one row of the Weeks tab
function listingFacts(l) {
  const key = resortKey(l);
  const dest = DEST_OF[key] || 'maui';
  const loc = getLocation(l);
  const dateStr = getDateDisplay(l);
  // Only use the resort-info row for this exact room type, so a 1BR week never shows a 2BR row's details
  const info0 = getResortInfo(l);
  const sameType = (info0['type'] || '').toLowerCase().trim() === (l['type'] || '').toLowerCase().trim();
  const info = sameType ? info0 : {};
  const room = info['room'] || l['type'] || '2BR';
  const bath = info['bath'] || (sameType || !info0['resort'] ? '2' : '');
  const sleeps = info['sleeps'] || l['sleeps'] || '';
  const roomDisplay = room ? room.replace(/^(\d+)(BR|BA)?/i, '$1 Bedroom') : room;
  const promo = getPromo(l);
  const asking = l['asking'] && l['asking'] !== '' ? l['asking'] : '';
  const ref = l['ref'] || '';
  const metaParts = [l['view'], roomDisplay, bath ? `${bath} bath` : '', sleeps ? `sleeps ${sleeps}` : ''].filter(Boolean);
  return {
    key, dest, loc, dateStr, room, roomDisplay, bath, sleeps, promo, ref,
    view: l['view'] || '',
    resort: l['resort'] || '',
    place: PLACE[dest] || '',
    color: FLOWER_BY_RESORT[key] || FLOWER[dest],
    weekVal: `${ref ? '[' + ref + '] ' : ''}${l['resort']} – ${dateStr}`,
    metaParts,
    priceHTML: promo ? usdHTML(promo.price) : (asking ? usdHTML(asking) : 'Price on request'),
    wasHTML: promo && asking ? usdHTML(asking) : '',
    priceNum: promo ? promo.price : (parseFloat(asking) || 0),
    available: isAvailable(l)
  };
}

// ---- Dates and seasons ----
// Start date of a week as a Date (or null)
function startDate(l) {
  const s = l['start date'] || l['startdate'] || l['start_date'] || l['dates'] || '';
  const m = String(s).trim().match(/([a-z]{3})[a-z]*\.?\s+(\d{1,2}),?\s+(\d{4})/i);
  if (!m || !MONTH_SHORT[m[1].toLowerCase()]) return null;
  return new Date(parseInt(m[3], 10), MONTH_SHORT[m[1].toLowerCase()] - 1, parseInt(m[2], 10));
}
// Sort helper: earliest week first; weeks without a date go last
function byStartDate(a, b) {
  const da = startDate(a), db = startDate(b);
  return (da ? da.getTime() : Infinity) - (db ? db.getTime() : Infinity);
}
// Season a week belongs to, by its start date:
// Christmas & New Year = Dec 15 – Jan 7; Spring = Jan 8 – May; Summer = Jun – Sep; Fall = Oct – Dec 14
function seasonOf(l) {
  const d = startDate(l);
  if (!d) return { key: 'other', label: 'Other dates' };
  const m = d.getMonth() + 1, day = d.getDate(), y = d.getFullYear();
  if ((m === 12 && day >= 15) || (m === 1 && day <= 7)) {
    const y1 = m === 12 ? y : y - 1;
    return { key: 'xmas-' + y1, label: `Christmas & New Year ${y1}–${String(y1 + 1).slice(-2)}` };
  }
  if (m <= 5) return { key: 'spring-' + y, label: 'Spring ' + y };
  if (m <= 9) return { key: 'summer-' + y, label: 'Summer ' + y };
  return { key: 'fall-' + y, label: 'Fall ' + y };
}
// Splits date-sorted listings into season groups, in date order
function groupBySeason(list) {
  const groups = [];
  list.forEach(l => {
    const s = seasonOf(l);
    let g = groups.find(x => x.key === s.key);
    if (!g) { g = { key: s.key, label: s.label, items: [] }; groups.push(g); }
    g.items.push(l);
  });
  return groups;
}
function seasonHeadHTML(g) {
  const months = [...new Set(g.items.map(l => { const d = startDate(l); return d ? MONTH_NAME_SHORT[d.getMonth()] : ''; }).filter(Boolean))];
  const span = months.length > 1 ? `${months[0]} – ${months[months.length - 1]}` : (months[0] || '');
  const n = g.items.length;
  return `<div class="season-head" id="season-${esc(g.key)}"><h3>${esc(g.label)}</h3><span>${n} week${n !== 1 ? 's' : ''}${span ? ' · ' + esc(span) : ''}</span></div>`;
}
const MONTH_NAME_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
