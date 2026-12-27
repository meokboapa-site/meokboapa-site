// 하루 세 번: 장보기 상품 가격 기록 → 7일 평균보다 5% 이상 싸면 '가격 내려감', 골드박스에서 육아 특가 골라내기
// 결과: data/prices.json (화면이 읽는 파일), data/price-history.json (기록)
import crypto from 'node:crypto'; import fs from 'node:fs';
const AK = process.env.COUPANG_ACCESS_KEY, SK = process.env.COUPANG_SECRET_KEY;
const HOST = 'https://api-gateway.coupang.com', P = '/v2/providers/affiliate_open_api/apis/openapi';
const auth = (m, path, q) => { const d = new Date().toISOString().replace(/[-:]/g, '').slice(2, 15) + 'Z'; return `CEA algorithm=HmacSHA256, access-key=${AK}, signed-date=${d}, signature=${crypto.createHmac('sha256', SK).update(d + m + path + q).digest('hex')}`; };
const get = async (path, q = '') => { const r = await fetch(HOST + path + (q ? '?' + q : ''), { headers: { Authorization: auth('GET', path, q) } }); if (r.status === 429) throw new Error('rate limit'); return r.ok ? r.json() : null; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
fs.mkdirSync('data', { recursive: true });
const HIST = 'data/price-history.json';
const hist = fs.existsSync(HIST) ? JSON.parse(fs.readFileSync(HIST, 'utf8')) : {};
const now = Date.now(), kst = new Date(now + 9 * 3600e3), h = kst.getUTCHours();
const asof = h < 12 ? `오전 ${h}시` : (h < 18 ? `오후 ${h - 12}시` : `밤 ${h - 12}시`);

const src = fs.readFileSync('app/index.html', 'utf8');
// 웹 등록 추천템 전체(COUPANG_LINKS)를 읽는다. 식재료 = '저염간장' 칸부터 끝까지(식사도구·식판·찜기 제외) + 밀가루·달걀·실사용템_식재료·실사용템_시판이유식, 나머지는 용품·간식·책
const blk = src.slice(src.indexOf('const COUPANG_LINKS = {'));
const blkEnd = blk.indexOf('\n};'); const body = blk.slice(0, blkEnd);
const keyRe = /\n\s{2}"([^"]+)":\s*\[/g; const marks = []; let km;
while ((km = keyRe.exec(body))) marks.push({ key: km[1], at: km.index });
const FOOD_FROM = marks.findIndex(m => m.key === '저염간장');
const NOT_FOOD = new Set(['실리콘 흡착 식판(기본)', '실리콘 흡착 식판(칸분리형)', '실리콘 찜기']);
const items = []; const seen = new Set();
marks.forEach((m, i) => {
  const seg = body.slice(m.at, i + 1 < marks.length ? marks[i + 1].at : body.length);
  const food = ['밀가루', '달걀', '실사용템_식재료', '실사용템_시판이유식'].includes(m.key) || (i >= FOOD_FROM && !NOT_FOOD.has(m.key));
  for (const x of seg.matchAll(/label:"([^"]+)",\s*url:"https:\/\/link\.coupang\.com\/a\/([A-Za-z0-9]+)"/g)) {
    if (seen.has(x[2])) continue; seen.add(x[2]);
    const st = (x[1].match(/\((초기|중기|후기|완료기)부터\)/) || [])[1] || '';
    items.push({ label: x[1], id: x[2], g: food ? 'f' : 'p', s: st });
  }
});
// 화면이 읽는 목록(이름·시기·분류·링크) — 앱 코드와 항상 같게 다시 만든다
fs.writeFileSync('data/price-items.json', JSON.stringify(Object.fromEntries(items.map(it => [it.id, { n: it.label.split(' — ')[0].replace(/\s*\([^)]*\)\s*$/, ''), s: it.s, g: it.g }]))));
// 한 번에 25개씩 순환(하루 3회 × 25개 → 약 2일에 한 바퀴). 순번은 prices.json에 저장
const PREV = fs.existsSync('data/prices.json') ? JSON.parse(fs.readFileSync('data/prices.json', 'utf8')) : {};
const CHUNK = 25, chunks = Math.ceil(items.length / CHUNK), cursor = ((PREV.cursor | 0) + 1) % chunks;
const todo = items.slice(cursor * CHUNK, cursor * CHUNK + CHUNK);
const known = new Set(items.map(it => it.id));
const out = { asof, updated: new Date(now).toISOString(), cursor, items: Object.fromEntries(Object.entries(PREV.items || {}).filter(([id]) => known.has(id))), deals: [] };
for (const it of todo) {
  try {
    const r = await fetch('https://link.coupang.com/a/' + it.id, { redirect: 'manual' });
    const pid = ((r.headers.get('location') || '').match(/products\/(\d+)/) || [])[1];
    const j = await get(P + '/products/search', 'keyword=' + encodeURIComponent(it.label.split(' — ')[0].replace(/\s*\([^)]*(부터|~|이후)\)/, '')) + '&limit=10');
    const f = pid && ((j && j.data && j.data.productData) || []).find(x => String(x.productId) === pid);
    if (f) {
      const rec = (hist[it.id] = (hist[it.id] || []).filter(x => now - x.t < 7 * 864e5));
      const past = rec.slice();                     // 이번 가격을 넣기 전 7일 기록
      rec.push({ t: now, p: f.productPrice });
      const days = past.length ? (now - past[0].t) / 864e5 : 0;
      const avg = past.length ? past.reduce((a, x) => a + x.p, 0) / past.length : 0;
      const o = { price: f.productPrice, t: now };
      if (days >= 6 && f.productPrice <= avg * 0.95) o.drop = Math.round((avg - f.productPrice) / 10) * 10;
      out.items[it.id] = o;
    }
  } catch (e) { console.log('skip', it.label, e.message); if (/rate/.test(e.message)) break; }
  await sleep(1500);
}
try {
  const g = await get(P + '/products/goldbox');
  out.deals = ((g && g.data) || []).filter(x => /출산|유아/.test(x.categoryName) || /아기|베이비|유아|기저귀|분유|물티슈|이유식|젖병|키즈|아동|신생아/.test(x.productName))
    .slice(0, 3).map(x => ({ name: x.productName.replace(/\s+/g, ' ').slice(0, 40), price: x.productPrice, url: x.productUrl }));
} catch (e) { console.log('goldbox', e.message); }
fs.writeFileSync(HIST, JSON.stringify(hist));
fs.writeFileSync('data/prices.json', JSON.stringify(out));
console.log('items', Object.keys(out.items).length, 'drops', Object.values(out.items).filter(x => x.drop).length, 'deals', out.deals.length);
