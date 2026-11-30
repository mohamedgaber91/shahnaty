import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Carrier, errorText } from './api';

@Component({
  imports: [FormsModule, DatePipe],
  template: `
  <main class="page" style="max-width:820px">
    <div class="note">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="flex:none;margin-top:2px"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
      <span>
        شركة الشحن في هذه المرحلة <b>تجريبية (Mock)</b>. اكتب أي مفتاح يبدأ بـ <code>sandbox_</code> لينجح اختبار الاتصال.
        عند اختيار الشركة الحقيقية تُضاف لها وصلة تقنية جديدة بنفس الواجهة.
      </span>
    </div>

    <div class="card">
      <div class="card-head">
        <span class="card-icon">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 8 12 3l10.5 5M12 3v18M4.5 10.2 12 14l7.5-3.8"/><path d="M3 8v8.5L12 21l9-4.5V8" opacity=".4"/></svg>
        </span>
        <div><h2>شركة الشحن</h2><p class="sub">الشركة التي تُرسَل لها شحنات التجار</p></div>
        <span class="shell-spacer" style="background:none;border:0;padding:0"></span>
        @if (carrier(); as c) {
          @if (c.is_active) { <span class="badge badge-green">متصلة</span> }
          @else { <span class="badge badge-red">غير متصلة</span> }
        }
      </div>

      @if (carrier(); as c) {
        <p style="color:var(--ink-2);font-size:13.5px;margin-bottom:4px">
          <b style="color:var(--navy-800)">{{ c.name }}</b> · النوع: <span class="mono">{{ c.driver }}</span>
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
          <button class="btn btn-primary" [disabled]="saving()">
            @if (saving()) { <span class="btn-spinner"></span> حفظ... } @else { حفظ }
          </button>
          <button class="btn btn-ghost" type="button" [disabled]="!carrier() || testing()" (click)="test()">
            @if (testing()) { <span class="btn-spinner" style="border-color:rgba(11,36,64,.25);border-top-color:var(--navy-800)"></span> جاري الاختبار... } @else { اختبار الاتصال }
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
    try { const r = await this.api.saveCarrier(this.f); this.carrier.set(r.carrier); this.ok.set(true); this.msg.set('تم الحفظ. شغّل اختبار الاتصال.'); }
    catch (e) { this.ok.set(false); this.msg.set(errorText(e)); }
    this.saving.set(false);
  }
  async test() {
    this.testing.set(true);
    try { const r = await this.api.testCarrier(); this.carrier.set(r.carrier); this.ok.set(true); this.msg.set('نجح اختبار الاتصال'); }
    catch { this.ok.set(false); this.carrier.set((await this.api.carrier()).carrier); this.msg.set('فشل اختبار الاتصال: تأكد من المفتاح'); }
    this.testing.set(false);
  }
}
