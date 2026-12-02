// Merges part*.json into diseases.json, applies defaults, creates slugs, and validates everything.
import fs from 'node:fs';

const GROUPS = [
  [1, 55, 'COMMUNICABLE'], [56, 140, 'NCD'], [141, 158, 'HIV'],
  [159, 174, 'CANCER_PATIENTS'], [175, 192, 'UNDER_FIVE'], [193, 210, 'PREGNANCY'],
];
const EXPECTED = { COMMUNICABLE: 55, NCD: 85, HIV: 18, CANCER_PATIENTS: 16, UNDER_FIVE: 18, PREGNANCY: 18 };
const AGES = new Set(['ALL', 'NB', 'U5', 'SCH', 'TEEN', 'AD', 'EL']);
const ZONES = new Set(['ALL','LAKE','COAST','URBAN','ASAL','HIGHLAND','WESTERN_HIGHLAND','RIFT']);
const SEX = new Set(['ALL', 'F', 'M']);

const cats = JSON.parse(fs.readFileSync('categories.json', 'utf8'));
const raw = [1,2,3,4,5].flatMap(i => JSON.parse(fs.readFileSync(`part${i}.json`, 'utf8')));
const errors = [];
const slugs = new Set();

const slugify = s => s.toLowerCase().replace(/&/g,' and ').replace(/\(.*?\)/g,' ')
  .replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60).replace(/-+$/,'');

const out = raw.sort((a,b)=>a.n-b.n).map(r => {
  const g = GROUPS.find(([lo,hi]) => r.n >= lo && r.n <= hi)?.[2];
  let slug = slugify(r.en); let k = 2;
  while (slugs.has(slug)) slug = `${slugify(r.en)}-${k++}`;
  slugs.add(slug);
  const e = {
    no: r.n, slug, group: g, category: r.cat,
    nameEn: r.en, nameSw: r.sw,
    ages: r.ages ?? ['ALL'], sex: r.sex ?? 'ALL',
    howSw: r.how ?? null,
    whereSw: r.where ?? null,
    counties: r.c ?? [], zones: r.z ?? [],
    aboutSw: r.about,
    urgent: r.urgent ?? false,
    provenance: r.src === 'ADDED' ? 'ADDED_NOT_IN_PDF_TEXT' : 'PDF',
    needsClinicianReview: true,
  };
  if (!cats[e.category]) errors.push(`#${e.no} unknown category ${e.category}`);
  if (!e.nameEn || !e.nameSw || !e.aboutSw) errors.push(`#${e.no} missing required text`);
  if (!e.ages.every(a => AGES.has(a))) errors.push(`#${e.no} bad ages ${e.ages}`);
  if (!SEX.has(e.sex)) errors.push(`#${e.no} bad sex`);
  if (!e.zones.every(z => ZONES.has(z))) errors.push(`#${e.no} bad zone ${e.zones}`);
  if (/[“”]|\\"/.test(e.aboutSw)) errors.push(`#${e.no} odd quotes`);
  return e;
});

const nums = out.map(e => e.no);
for (let i = 1; i <= 210; i++) if (!nums.includes(i)) errors.push(`missing #${i}`);
if (out.length !== 210) errors.push(`expected 210, got ${out.length}`);
const counts = {};
out.forEach(e => counts[e.group] = (counts[e.group] || 0) + 1);
for (const [g, n] of Object.entries(EXPECTED)) if (counts[g] !== n) errors.push(`group ${g}: ${counts[g]} != ${n}`);

if (errors.length) { console.error('VALIDATION FAILED\n' + errors.join('\n')); process.exit(1); }

fs.writeFileSync('diseases.json', JSON.stringify(out, null, 1));
const withWhere = out.filter(e => e.whereSw).length;
const ageCount = {}; out.forEach(e => e.ages.forEach(a => ageCount[a] = (ageCount[a]||0)+1));
console.log('OK', out.length, 'conditions');
console.log('groups', counts);
console.log('with prone-area text', withWhere, '| without', out.length - withWhere);
console.log('age tag counts', ageCount);
console.log('urgent', out.filter(e=>e.urgent).length, '| added (not in PDF text)', out.filter(e=>e.provenance!=='PDF').length);
