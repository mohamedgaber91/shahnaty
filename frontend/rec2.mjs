// usage: node rec2.mjs <A|B> <durations.json> <out.mp4>
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const [part, durFile, out] = process.argv.slice(2);
const DUR = JSON.parse(fs.readFileSync(durFile, 'utf8'));
const B = 'https://mohamedgaber91.github.io/shahnaty';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'], defaultViewport: null });
const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 });
const rec = await p.screencast({ path: out, speed: 1 });
const t0 = Date.now(); const marks = {};
async function step(id, fn) {
  marks[id] = (Date.now() - t0) / 1000; const s = Date.now();
  await fn(); const left = (DUR[id] ?? 4) * 1000 + 600 - (Date.now() - s); if (left > 0) await sleep(left);
}
const goto = async path => { await p.goto(B + path, { waitUntil: 'networkidle0' }); await sleep(800); };
const nav = async t => { await p.evaluate(t => { [...document.querySelectorAll('.pub-nav a')].find(a => a.textContent.includes(t))?.click() }, t); await sleep(1200); };
const scrollBy = async (px, ms) => { const steps = Math.max(1, Math.round(ms / 30)); await p.evaluate(async (px, steps) => { const per = px / steps; for (let i = 0; i < steps; i++) { scrollBy(0, per); await new Promise(r => setTimeout(r, 30)); } }, px, steps); };
const top = async () => { await p.evaluate(() => scrollTo({ top: 0, behavior: 'smooth' })); await sleep(900); };
const type = async (sel, txt, d = 55) => { await p.click(sel); await p.$eval(sel, e => { e.select(); }); await p.keyboard.press('Backspace'); await p.type(sel, txt, { delay: d }); };

if (part === 'A') {
  await step('a01', async () => { await goto('/'); });
  await step('a02', async () => { const d = (DUR.a02 ?? 6) * 1000; await sleep(d * .2); await p.click('.dot-btn:nth-child(2)'); await sleep(d * .3); await p.click('.dot-btn:nth-child(3)'); await sleep(d * .3); await p.click('.dot-btn:nth-child(1)'); });
  await step('a03', async () => { await scrollBy(1500, (DUR.a03 ?? 5) * 700); await top(); });
  await step('a04', async () => { await nav('كيف يعمل'); await scrollBy(900, (DUR.a04 ?? 5) * 600); });
  await step('a05', async () => { await nav('شركات الشحن'); await scrollBy(700, (DUR.a05 ?? 6) * 500); });
  await step('a06', async () => { await nav('من نحن'); await scrollBy(800, 3000); await nav('الأسئلة'); await p.evaluate(() => [...document.querySelectorAll('.faq summary')][1]?.click()); await sleep(1200); await p.evaluate(() => [...document.querySelectorAll('.faq summary')][3]?.click()); });
  await step('a07', async () => { await nav('تواصل'); await type('#c-name', 'محمد'); await type('#c-contact', 'm@store.test', 40); await type('#c-msg', 'أبي أبدأ الشحن عبر المنصة لمتجري.', 40); await p.click('.cform .btn'); await sleep(1500); });
  await step('a08', async () => { await nav('تتبّع شحنة'); await type('.track-form input', 'MOCK00000038', 70); await p.keyboard.press('Enter'); await sleep(1500); await scrollBy(300, 1200); });
  await step('a09', async () => {
    await goto('/register');
    await type('#name', 'محمد الغانم'); await type('#store', 'متجر الندى'); await type('#phone', '99001122'); await type('#email', 'nada@store.test', 40); await type('#password', 'password123', 40);
    await p.click('form .btn'); await p.waitForFunction(() => location.pathname.endsWith('/dashboard'), { timeout: 15000 }); await sleep(1000); });
  await step('a10', async () => { await scrollBy(600, 2500); await sleep(800); await top(); });
  await step('a11', async () => {
    await p.evaluate(() => document.querySelector('#rn')?.scrollIntoView({ block: 'center', behavior: 'smooth' })); await sleep(900);
    await type('#rn', 'سارة العتيبي'); await type('#rp', '99123456'); await type('#rc', 'مدينة الكويت'); await type('#ra', 'شرق، قطعة 3، شارع 12'); await type('#w', '0.8'); await type('#d', 'ملابس'); });
  let labelPage = null;
  await step('a12', async () => {
    const np = new Promise(res => b.once('targetcreated', async t => res(await t.page())));
    await p.evaluate(() => [...document.querySelectorAll('button')].find(x => x.textContent.includes('إنشاء الشحنة'))?.click());
    labelPage = await Promise.race([np, sleep(8000).then(() => null)]); });
  await step('a13', async () => { if (labelPage) { await labelPage.bringToFront(); await labelPage.setViewport({ width: 1280, height: 720 }); await sleep(Math.max(2000, (DUR.a13 ?? 5) * 1000 - 800)); await labelPage.close(); await p.bringToFront(); } });
  await step('a14', async () => { await p.evaluate(() => document.querySelector('table')?.scrollIntoView({ block: 'center', behavior: 'smooth' })); await sleep(2500); });
} else {
  await step('b01', async () => { await goto('/login'); await type('#email', 'admin@shahnaty.test', 50); await type('#password', 'password123', 50); await p.keyboard.press('Enter'); await p.waitForFunction(() => location.pathname.endsWith('/admin'), { timeout: 15000 }); });
  await step('b02', async () => { await sleep(1500); await scrollBy(300, 1500); await type('#n', 'شركة الخليج للشحن'); await type('#k', 'sandbox_demo_key', 40); await sleep(500); await p.click('form .btn-ink'); await sleep(1500); });
  await step('b03', async () => { await p.evaluate(() => [...document.querySelectorAll('button')].find(x => x.textContent.includes('اختبار الاتصال'))?.click()); await sleep(2500); await top(); });
  await step('b04', async () => { await sleep(1500); });
}
await rec.stop(); await b.close();
fs.writeFileSync(out + '.marks.json', JSON.stringify({ marks, total: (Date.now() - t0) / 1000 }));
console.log('done', JSON.stringify(marks));
