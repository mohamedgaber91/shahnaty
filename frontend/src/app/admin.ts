import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Validate } from './validate';
import { Api, Carrier, errorText } from './api';

@Component({
  imports: [Validate, FormsModule, DatePipe],
  template: `
  <main class="page" style="max-width:840px">
    <div class="page-head">
      <div class="kicker">لوحة الإدارة</div>
      <h1>شركة الشحن</h1>
    </div>

    <div class="note">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="flex:none;margin-top:2px"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
      <span>
        شركة الشحن الحالية <b>تجريبية (Mock)</b> — أي مفتاح يبدأ بـ <code>sandbox_</code> ينجح اختباره.
        عند اختيار الشركة الحقيقية، يُضاف لها موصّل تقني يعمل بالواجهة نفسها.
      </span>
    </div>

    <div class="panel">
      <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap">
        <h2 style="font-size:19px;font-weight:700">الربط الحالي</h2>
        @if (carrier(); as c) {
          @if (c.is_active) { <span class="stamp" style="color:var(--green)">متصلة</span> }
          @else { <span class="stamp" style="color:var(--stamp)">غير متصلة</span> }
        }
      </div>

      @if (carrier(); as c) {
        <p style="color:var(--ink-2);font-size:13.5px;margin-top:10px;padding-top:12px;border-top:1px solid var(--line)">
          <b style="color:var(--ink)">{{ c.name }}</b> · النوع: <span class="mono">{{ c.driver }}</span>
          @if (c.last_tested_at) { · آخر اختبار ناجح: {{ c.last_tested_at | date:'d MMM y، h:mm a' }} }
        </p>
      }

      <form (ngSubmit)="save()">
        <div class="grid">
          <div><label for="n">اسم الشركة</label><input id="n" name="n" [(ngModel)]="f.name" required placeholder="مثال: شركة الخليج للشحن"></div>
          <div><label for="dr">النوع</label>
            <select id="dr" name="dr" [(ngModel)]="f.driver">@for (d of drivers(); track d) { <option [value]="d">{{ d }}</option> }</select></div>
          <div><label for="k">مفتاح الـAPI</label><input id="k" name="k" type="password" [(ngModel)]="f.api_key" required placeholder="sandbox_..." dir="ltr" style="text-align:end"></div>
        </div>
        @if (msg()) {
          <div class="alert" [class.ok]="ok()" [class.err]="!ok()">{{ msg() }}</div>
        }
        <div class="form-actions">
          <button class="btn btn-ink" [disabled]="saving()">
            @if (saving()) { <span class="btn-spinner"></span> حفظ... } @else { حفظ }
          </button>
          <button class="btn btn-ghost" type="button" [disabled]="!carrier() || testing()" (click)="test()">
            @if (testing()) { <span class="btn-spinner"></span> جارٍ الاختبار... } @else { اختبار الاتصال }
          </button>
        </div>
      </form>
    </div>
  </main>`,
})
export class Admin implements OnInit {
  private api = inject(Api);
  carrier = signal<Carrier | null>(null); drivers = signal<string[]>([]);
  f = { name: '', driver: 'mock', api_key: '' };
  msg = signal(''); ok = signal(false);
  saving = signal(false); testing = signal(false);

  async ngOnInit() {
    const r = await this.api.carrier();
    this.carrier.set(r.carrier); this.drivers.set(r.drivers);
    if (r.carrier) { this.f.name = r.carrier.name; this.f.driver = r.carrier.driver; }
  }
  async save() {
    this.saving.set(true);
    try { const r = await this.api.saveCarrier(this.f); this.carrier.set(r.carrier); this.ok.set(true); this.msg.set('تم الحفظ. شغّل اختبار الاتصال الآن.'); }
    catch (e) { this.ok.set(false); this.msg.set(errorText(e)); }
    this.saving.set(false);
  }
  async test() {
    this.testing.set(true);
    try { const r = await this.api.testCarrier(); this.carrier.set(r.carrier); this.ok.set(true); this.msg.set('نجح اختبار الاتصال.'); }
    catch { this.ok.set(false); this.carrier.set((await this.api.carrier()).carrier); this.msg.set('فشل اختبار الاتصال، تحقق من المفتاح.'); }
    this.testing.set(false);
  }
}
