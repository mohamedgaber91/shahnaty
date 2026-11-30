import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, throwError, delay } from 'rxjs';

/**
 * In-browser demo backend. Only active when index.html sets window.__SHAHNATY_DEMO__
 * (the static GitHub Pages build). Normal builds never set the flag and hit the real API.
 * All data below is made up.
 */
const merchant = {
  id: 2, name: 'محمد الغانم', email: 'm@store.test', role: 'merchant',
  profile: { store_name: 'متجر اللؤلؤة', phone: '99001122', city: 'مدينة الكويت', address: 'شرق، شارع مبارك الكبير' },
};
const freshMerchant = {
  id: 3, name: 'محمد الغانم', email: 'new@store.test', role: 'merchant',
  profile: { store_name: 'متجر اللؤلؤة', phone: '99001122', city: null, address: null },
};
const admin = { id: 1, name: 'مدير النظام', email: 'admin@shahnaty.test', role: 'admin', profile: null };

const statuses = ['delivered', 'out_for_delivery', 'in_transit', 'created', 'created', 'delivered'];
const names: string[][] = [
  ['سارة العتيبي', 'مدينة الكويت', 'شرق، قطعة 3، شارع 12', 'ملابس'],
  ['محمد الرشيدي', 'حولي', 'بلوك 4، شارع عبد الله السالم', 'عطور'],
  ['نورة الفهد', 'السالمية', 'شارع سالم المبارك، مجمع الرمال', 'إكسسوارات'],
  ['عبد الله المطيري', 'الجهراء', 'القصر، شارع 25', 'أحذية'],
  ['فاطمة الصباح', 'الفروانية', 'خيطان، شارع 8', 'هدايا'],
  ['يوسف القحطاني', 'الأحمدي', 'الفنطاس، شارع 3', 'كتب'],
];
const freshMine: any[] = [];
const shipments: any[] = names.map((n, i) => {
  const d = new Date(Date.now() - i * 3.2 * 86400e3);
  return {
    id: 100 - i, reference: `SH-2026-0${40 - i}`, tracking_number: `MOCK000000${40 - i}`,
    recipient_name: n[0], recipient_phone: `99${100000 + i * 7717}`.slice(0, 8),
    recipient_city: n[1], recipient_address: n[2], weight_kg: (0.5 + i * 0.4).toFixed(2),
    description: n[3], status: statuses[i], created_at: d.toISOString(),
  };
});

let carrier = {
  id: 1, name: 'شركة الخليج للشحن', driver: 'mock', is_active: true,
  last_test_ok: true, last_tested_at: new Date(Date.now() - 86400e3).toISOString(), has_credentials: true,
};

function bars(trk: string) {
  return [...trk].map((c: string) => `<i style="width:${(c.charCodeAt(0) % 4) + 1}px"></i>`).join('');
}

function labelHtml(s: any) {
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
    <div class="head"><span class="brand">شحنتي</span><span class="carrier">${carrier.name}</span></div>
    <div class="trk-wrap"><div class="bars">${bars(s.tracking_number)}</div><div class="trk">${s.tracking_number}</div></div>
    <div class="ref">المرجع: ${s.reference}</div>
    <div class="box"><div class="lbl">إلى</div>
      <div class="row"><b>${s.recipient_name}</b> | ${s.recipient_phone}</div>
      <div class="row">${s.recipient_city} - ${s.recipient_address}</div>
      <div class="row">الوزن: ${s.weight_kg} كجم</div>
      <div class="row">المحتوى: ${s.description}</div></div>
    <div class="box"><div class="lbl">من</div>
      <div class="row"><b>${merchant.profile.store_name}</b> | ${merchant.profile.phone}</div>
      <div class="row">${merchant.profile.city} ${merchant.profile.address}</div></div>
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
    const user = email.includes('admin') ? admin : email.includes('new') ? freshMerchant : merchant;
    const token = user.role === 'admin' ? 'demo-token-admin' : user.email.includes('new') ? 'demo-token-fresh' : 'demo-token';
    return ok({ token, user });
  }
  if (path === '/api/register' && req.method === 'POST')
    return ok({ token: 'demo-token-fresh', user: { ...freshMerchant, name: data['name'], email: data['email'], profile: { ...freshMerchant.profile, store_name: data['store_name'], phone: data['phone'] } } });
  if (!authed) return fail(401, { message: 'Unauthenticated.' }, u);
  if (path === '/api/me') return ok(isAdmin ? admin : isFresh ? freshMerchant : merchant);
  if (path === '/api/logout') return ok({});
  if (path === '/api/profile' && req.method === 'PUT') { Object.assign(merchant.profile, data); return ok(merchant); }
  if (path === '/api/shipments' && req.method === 'GET') return ok(isFresh ? freshMine : shipments);
  if (path === '/api/shipments' && req.method === 'POST') {
    const s = {
      id: 200 + shipments.length, reference: `SH-2026-0${50 + shipments.length}`,
      tracking_number: `MOCK000000${50 + shipments.length}`, ...data, status: 'created', created_at: new Date().toISOString(),
    };
    shipments.unshift(s);
    if (isFresh) freshMine.unshift(s);
    return ok(s, 201);
  }
  const lm = path.match(/^\/api\/shipments\/(\d+)\/label$/);
  if (lm) return ok(labelHtml(shipments.find(x => x.id === +lm[1]) ?? shipments[0]));
  if (path === '/api/admin/carrier' && req.method === 'GET') return ok({ carrier, drivers: ['mock'] });
  if (path === '/api/admin/carrier' && req.method === 'PUT') { carrier = { ...carrier, name: data['name'], driver: data['driver'], has_credentials: true }; return ok({ carrier }); }
  if (path === '/api/admin/carrier/test' && req.method === 'POST') {
    carrier = { ...carrier, is_active: true, last_test_ok: true, last_tested_at: new Date().toISOString() };
    return ok({ ok: true, carrier });
  }
  return fail(404, { message: 'not found' }, u);
};
