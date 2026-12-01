import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, throwError, delay } from 'rxjs';

/**
 * In-browser demo backend. Only active when index.html sets window.__SHAHNATY_DEMO__
 * (the static GitHub Pages build). Normal builds never set the flag and hit the real API.
 * All data below is made up.
 */
const stores = [
  { id: 2, name: 'محمد الغانم', email: 'm@store.test', store: 'متجر اللؤلؤة', phone: '99001122', city: 'مدينة الكويت', address: 'شرق، شارع مبارك الكبير', n: 30, cats: ['ملابس', 'إكسسوارات', 'أحذية', 'حقائب'] },
  { id: 4, name: 'خالد العنزي', email: 'oud@store.test', store: 'بيت العطور', phone: '97001234', city: 'حولي', address: 'شارع تونس، قطعة 5', n: 22, cats: ['عطور', 'بخور', 'دهن عود', 'مباخر'] },
  { id: 5, name: 'ريم الدوسري', email: 'qahwa@store.test', store: 'ركن القهوة', phone: '66002345', city: 'السالمية', address: 'شارع سالم المبارك', n: 18, cats: ['قهوة مختصة', 'هيل', 'أدوات تحضير', 'حلويات'] },
  { id: 6, name: 'بدر المطيري', email: 'fashion@store.test', store: 'دار الأزياء', phone: '50003456', city: 'الجهراء', address: 'القصر، شارع 25', n: 16, cats: ['عبايات', 'دشاديش', 'أوشحة', 'ملابس أطفال'] },
  { id: 7, name: 'هند الكندري', email: 'gifts@store.test', store: 'زهرة الخليج للهدايا', phone: '55004567', city: 'الفروانية', address: 'خيطان، شارع 8', n: 12, cats: ['هدايا', 'ورد صناعي', 'شموع', 'تغليف'] },
  { id: 8, name: 'سلمان الشمري', email: 'books@store.test', store: 'مكتبة النخلة', phone: '60005678', city: 'الأحمدي', address: 'الفنطاس، شارع 3', n: 9, cats: ['كتب', 'قرطاسية', 'ألعاب تعليمية'] },
];
const users: any[] = stores.map(x => ({
  id: x.id, name: x.name, email: x.email, role: 'merchant',
  profile: { store_name: x.store, phone: x.phone, city: x.city, address: x.address },
}));
const merchant = users[0];
const freshMerchant = {
  id: 3, name: 'محمد الغانم', email: 'new@store.test', role: 'merchant',
  profile: { store_name: 'متجر اللؤلؤة', phone: '99001122', city: null, address: null },
};
const admin = { id: 1, name: 'مدير النظام', email: 'admin@shahnaty.test', role: 'admin', profile: null };
const carriers = ['شركة شحن تجريبية (أ)', 'شركة شحن تجريبية (ب)', 'شركة شحن تجريبية (ج)'];

const statuses = ['delivered', 'out_for_delivery', 'in_transit', 'created', 'created', 'delivered'];
const names: string[][] = [
  ['سارة العتيبي', 'مدينة الكويت', 'شرق، قطعة 3، شارع 12', 'ملابس'],
  ['محمد الرشيدي', 'حولي', 'بلوك 4، شارع عبد الله السالم', 'عطور'],
  ['نورة الفهد', 'السالمية', 'شارع سالم المبارك، مجمع الرمال', 'إكسسوارات'],
  ['عبد الله المطيري', 'الجهراء', 'القصر، شارع 25', 'أحذية'],
  ['فاطمة الصباح', 'الفروانية', 'خيطان، شارع 8', 'هدايا'],
  ['يوسف القحطاني', 'الأحمدي', 'الفنطاس، شارع 3', 'كتب'],
];
let seed = 20261201;
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
const pick = <T,>(a: T[]): T => a[Math.floor(rnd() * a.length)];
const first = ['سارة', 'نورة', 'فاطمة', 'مريم', 'هديل', 'دانة', 'لولوة', 'أمل', 'عبد الله', 'محمد', 'يوسف', 'فهد', 'ناصر', 'جاسم', 'مشاري', 'حمد', 'سلطان', 'أحمد', 'بدر', 'طلال'];
const last = ['العتيبي', 'المطيري', 'الرشيدي', 'العنزي', 'الدوسري', 'الشمري', 'الكندري', 'العجمي', 'الظفيري', 'الهاجري', 'الصباح', 'البلوشي', 'الفضلي', 'الخالدي'];
const places: string[][] = [
  ['مدينة الكويت', 'شرق، قطعة 2، شارع الخليج العربي'], ['مدينة الكويت', 'القبلة، شارع فهد السالم'], ['حولي', 'بلوك 3، شارع بيروت'], ['حولي', 'الشعب، قطعة 1'],
  ['السالمية', 'بلوك 10، شارع سالم المبارك'], ['السالمية', 'شارع المثنى، قطعة 4'], ['الجهراء', 'النعيم، قطعة 2'], ['الجهراء', 'تيماء، شارع 14'],
  ['الفروانية', 'العارضية، قطعة 6'], ['الأحمدي', 'الفنطاس، شارع 9'], ['الفحيحيل', 'بلوك 5، الشارع الساحلي'], ['مبارك الكبير', 'صباح السالم، قطعة 3'],
  ['الرقعي', 'قطعة 1، شارع 6'], ['الصباحية', 'بلوك 2، شارع 10'], ['الدسمة', 'شارع عبد العزيز حمد الصقر'], ['الجابرية', 'قطعة 7، شارع 3'],
];
const DAY = 86400e3;
const pad = (n: number, w: number) => String(n).padStart(w, '0');
const statusFor = (age: number): string => {
  const r = rnd();
  if (r < 0.05) return 'cancelled';
  if (age < 1) return 'created';
  if (age < 3) return r < 0.4 ? 'created' : r < 0.7 ? 'picked_up' : 'in_transit';
  if (age < 7) return r < 0.35 ? 'in_transit' : r < 0.6 ? 'out_for_delivery' : 'delivered';
  return r < 0.9 ? 'delivered' : 'in_transit';
};
const shipments: any[] = names.map((n, i) => {
  const d = new Date(Date.now() - i * 3.2 * DAY);
  return {
    id: 100 - i, owner_id: 2, carrier: carriers[i % 3], reference: `SH-2026-0${40 - i}`, tracking_number: `MOCK000000${40 - i}`,
    recipient_name: n[0], recipient_phone: `99${100000 + i * 7717}`.slice(0, 8),
    recipient_city: n[1], recipient_address: n[2], weight_kg: (0.5 + i * 0.4).toFixed(2),
    description: n[3], status: statuses[i], created_at: d.toISOString(),
  };
});
let seq = 100;
for (const st of stores) {
  for (let k = 0; k < st.n - (st.id === 2 ? 6 : 0); k++) {
    const age = rnd() * 45;
    const pl = pick(places);
    const created = new Date(Date.now() - age * DAY - rnd() * 6e6);
    shipments.push({
      id: 300 + seq, owner_id: st.id, carrier: pick(carriers), reference: `SH-2026-${pad(seq, 4)}`, tracking_number: `MOCK${pad(seq, 8)}`,
      recipient_name: `${pick(first)} ${pick(last)}`, recipient_phone: `${pick(['9', '6', '5'])}${pad(Math.floor(rnd() * 1e7), 7)}`,
      recipient_city: pl[0], recipient_address: pl[1], weight_kg: (0.3 + rnd() * 5.5).toFixed(2),
      description: pick(st.cats), status: statusFor(age), created_at: created.toISOString(),
    });
    seq++;
  }
}
shipments.sort((a, b) => b.created_at.localeCompare(a.created_at));
let nextNo = 5000;

let carrierSeq = 4;
let carrier = {
  id: 1, name: 'شركة الخليج للشحن', driver: 'mock', is_active: true,
  last_test_ok: true, last_tested_at: new Date(Date.now() - 86400e3).toISOString(), has_credentials: true,
};

const carrierList: any[] = carriers.map((nm, i) => ({ id: i + 1, name: nm, driver: 'mock', is_active: true, last_test_ok: true, last_tested_at: new Date(Date.now() - (i + 1) * 86400e3 * 1.3).toISOString(), has_credentials: true }));

function bars(trk: string) {
  return [...trk].map((c: string) => `<i style="width:${(c.charCodeAt(0) % 4) + 1}px"></i>`).join('');
}

function labelHtml(s: any) {
  const owner = users.find(x => x.id === s.owner_id) ?? (s.owner_id === 3 ? freshMerchant : merchant);
  return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>بوليصة ${s.reference}</title>
<style>
  @page { size: 100mm 150mm; margin: 0 }
  * { box-sizing: border-box; }
  body { font-family: "IBM Plex Sans Arabic", Tahoma, Arial, sans-serif; margin: 0; padding: 5mm; width: 90mm; color: #10263f; background: #fffefb; }
  .doc { border: 1.5px solid #10263f; border-radius: 2.5mm; overflow: hidden; }
  .head { display: flex; justify-content: space-between; align-items: center; padding: 3.5mm 4mm; background: #10263f; color: #f7f5f0; }
  .head .brand { font-size: 13pt; font-weight: 700; }
  .head .carrier { font-size: 8.5pt; opacity: .8; }
  .trk-wrap { padding: 3mm 4mm 2mm; border-bottom: 1.5px dashed #b9b09c; }
  .bars { display: flex; gap: 1.5px; align-items: stretch; height: 11mm; direction: ltr; }
  .bars i { background: #10263f; display: block; }
  .trk { font-family: ui-monospace, monospace; font-size: 13pt; letter-spacing: 3px; text-align: center; direction: ltr; margin-top: 1.5mm; }
  .ref { font-size: 8pt; color: #8a94a4; text-align: center; padding: 1.5mm 0; border-bottom: 1px solid #e3ded1; }
  .box { padding: 3mm 4mm; border-bottom: 1px solid #e3ded1; }
  .box:last-of-type { border-bottom: 0; }
  .lbl { color: #129c8c; font-size: 7.5pt; font-weight: 700; letter-spacing: 1px; margin-bottom: 1mm; }
  .row { font-size: 10pt; margin: .8mm 0 }
  .foot { display: flex; justify-content: space-between; align-items: center; padding: 2.5mm 4mm; background: #f7f5f0; border-top: 1.5px dashed #b9b09c; }
  .stamp { color: #129c8c; font-weight: 700; font-size: 8.5pt; border: 1.5px solid currentColor; border-radius: 1.5mm; padding: 1mm 3mm; transform: rotate(-2.5deg); }
</style></head><body>
  <div class="doc">
    <div class="head"><span class="brand">شحنتي</span><span class="carrier">${s.carrier ?? carrier.name}</span></div>
    <div class="trk-wrap"><div class="bars">${bars(s.tracking_number)}</div><div class="trk">${s.tracking_number}</div></div>
    <div class="ref">المرجع: ${s.reference}</div>
    <div class="box"><div class="lbl">إلى</div>
      <div class="row"><b>${s.recipient_name}</b> | ${s.recipient_phone}</div>
      <div class="row">${s.recipient_city} - ${s.recipient_address}</div>
      <div class="row">الوزن: ${s.weight_kg} كجم</div>
      <div class="row">المحتوى: ${s.description}</div></div>
    <div class="box"><div class="lbl">من</div>
      <div class="row"><b>${owner.profile.store_name}</b> | ${owner.profile.phone}</div>
      <div class="row">${owner.profile.city ?? ''} ${owner.profile.address ?? ''}</div></div>
    <div class="foot"><span class="stamp">بوليصة شحن</span></div>
  </div>
</body></html>`;
}


const ok = (body: unknown, status = 200) => of(new HttpResponse({ status, body })).pipe(delay(250));
const fail = (status: number, body: unknown, url: string) =>
  throwError(() => new HttpErrorResponse({ status, error: body, url })).pipe(delay(250));

export const demoInterceptor: HttpInterceptorFn = (req, next) => {
  if (!(globalThis as { __SHAHNATY_DEMO__?: boolean }).__SHAHNATY_DEMO__) return next(req);
  const path = new URL(req.url, 'http://x').pathname;
  if (!path.startsWith('/api')) return next(req);
  const data = (req.body ?? {}) as Record<string, any>;
  const auth = req.headers.get('Authorization') ?? '';
  const authed = auth.startsWith('Bearer ') && !auth.endsWith('null');
  const isAdmin = auth.includes('admin');
  const isFresh = auth.includes('fresh');
  const sm = auth.match(/demo-token-s(\d+)/);
  const ownerId = isFresh ? 3 : sm ? +sm[1] : 2;
  const me = isFresh ? freshMerchant : users.find(x => x.id === ownerId) ?? merchant;
  const u = req.url;

  if (path.startsWith('/api/track/')) {
    const n = decodeURIComponent(path.slice(11));
    const s = shipments.find(x => x.tracking_number === n);
    if (!s) return fail(404, { message: 'Shipment not found.' }, u);
    return ok({ tracking_number: s.tracking_number, status: s.status, recipient_city: s.recipient_city, created_at: s.created_at, updated_at: s.created_at });
  }
  if (path === '/api/contact' && req.method === 'POST') {
    if (!data['name'] || !data['contact'] || String(data['message'] ?? '').length < 10)
      return fail(422, { message: 'The given data was invalid.', errors: { message: ['The message field must be at least 10 characters.'] } }, u);
    return ok({ ok: true }, 201);
  }
  if (path === '/api/login' && req.method === 'POST') {
    if (data['password'] === 'wrong')
      return fail(422, { message: 'These credentials do not match our records.', errors: { email: ['These credentials do not match our records.'] } }, u);
    const email = String(data['email'] ?? '');
    const known = users.find(x => x.email === email.trim().toLowerCase());
    const user: any = email.includes('admin') ? admin : email.includes('new') ? freshMerchant : known ?? merchant;
    const token = user.role === 'admin' ? 'demo-token-admin' : user.id === 3 ? 'demo-token-fresh' : user.id === 2 ? 'demo-token' : `demo-token-s${user.id}`;
    return ok({ token, user });
  }
  if (path === '/api/register' && req.method === 'POST')
    return ok({ token: 'demo-token-fresh', user: { ...freshMerchant, name: data['name'], email: data['email'], profile: { ...freshMerchant.profile, store_name: data['store_name'], phone: data['phone'] } } });
  if (!authed) return fail(401, { message: 'Unauthenticated.' }, u);
  if (path === '/api/me') return ok(isAdmin ? admin : me);
  if (path === '/api/logout') return ok({});
  if (path === '/api/profile' && req.method === 'PUT') { Object.assign(me.profile, data); return ok(me); }
  if (path === '/api/shipments' && req.method === 'GET') return ok(shipments.filter(x => x.owner_id === ownerId));
  if (path === '/api/shipments' && req.method === 'POST') {
    const n = nextNo++;
    const sh = {
      id: 900 + n, owner_id: ownerId, carrier: carriers[n % 3], reference: `SH-2026-${n}`,
      tracking_number: `MOCK${pad(n, 8)}`, ...data, status: 'created', created_at: new Date().toISOString(),
    };
    shipments.unshift(sh);
    return ok(sh, 201);
  }
  if (path === '/api/admin/overview' && isAdmin) {
    const count = (f: (x: any) => boolean) => shipments.filter(f).length;
    const rows = stores.map(st => {
      const mine = shipments.filter(x => x.owner_id === st.id);
      return { id: st.id, store_name: st.store, owner: st.name, city: st.city, shipments: mine.length, delivered: mine.filter(x => x.status === 'delivered').length, last_at: mine[0]?.created_at ?? null };
    });
    return ok({
      stats: { stores: stores.length, shipments: shipments.length, delivered: count(x => x.status === 'delivered'),
        active: count(x => ['picked_up', 'in_transit', 'out_for_delivery'].includes(x.status)), created: count(x => x.status === 'created'), cancelled: count(x => x.status === 'cancelled') },
      stores: rows,
      recent: shipments.slice(0, 12).map(x => ({ tracking_number: x.tracking_number, store: (users.find(u => u.id === x.owner_id) ?? freshMerchant).profile.store_name, recipient_city: x.recipient_city, carrier: x.carrier, status: x.status, created_at: x.created_at })),
    });
  }
  const lm = path.match(/^\/api\/shipments\/(\d+)\/label$/);
  if (lm) return ok(labelHtml(shipments.find(x => x.id === +lm[1]) ?? shipments[0]));
  if (path === '/api/admin/carriers' && req.method === 'GET') return ok({ carriers: carrierList, drivers: ['mock'] });
  if (path === '/api/admin/carriers' && req.method === 'POST') {
    const c = { id: carrierSeq++, name: data['name'], driver: data['driver'] ?? 'mock', is_active: false, last_test_ok: false, last_tested_at: null, has_credentials: true };
    carrierList.push(c); return ok({ carrier: c }, 201);
  }
  const ct = path.match(/^\/api\/admin\/carriers\/(\d+)\/test$/);
  if (ct && req.method === 'POST') {
    const c = carrierList.find(x => x.id === +ct[1]); if (!c) return fail(404, { message: 'not found' }, u);
    Object.assign(c, { is_active: true, last_test_ok: true, last_tested_at: new Date().toISOString() }); return ok({ ok: true, carrier: c });
  }
  if (path === '/api/admin/carrier' && req.method === 'GET') return ok({ carrier, drivers: ['mock'] });
  if (path === '/api/admin/carrier' && req.method === 'PUT') { carrier = { ...carrier, name: data['name'], driver: data['driver'], has_credentials: true }; return ok({ carrier }); }
  if (path === '/api/admin/carrier/test' && req.method === 'POST') {
    carrier = { ...carrier, is_active: true, last_test_ok: true, last_tested_at: new Date().toISOString() };
    return ok({ ok: true, carrier });
  }
  return fail(404, { message: 'not found' }, u);
};
