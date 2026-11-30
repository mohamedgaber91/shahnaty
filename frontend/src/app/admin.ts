import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Carrier, errorText } from './api';

@Component({
  imports: [FormsModule, DatePipe],
  template: `
  <main>
    <div class="note">
      شركة الشحن في هذه المرحلة <b>تجريبية (Mock)</b>. اكتب أي مفتاح يبدأ بـ <code>sandbox_</code> لينجح اختبار الاتصال.
      عند اختيار الشركة الحقيقية تُضاف لها وصلة تقنية جديدة بنفس الواجهة.
    </div>
    <div class="card">
      <h2>شركة الشحن</h2>
      @if (carrier(); as c) {
        <p>الحالة: @if (c.is_active) { <span class="badge">متصلة</span> } @else { <span class="badge" style="background:#fdecec;color:#b91c1c">غير متصلة</span> }
          @if (c.last_tested_at) { · آخر اختبار: {{ c.last_tested_at | date:"short" }} }</p>
      }
      <form (ngSubmit)="save()">
        <div class="grid">
          <div><label for="n">اسم الشركة</label><input id="n" name="n" [(ngModel)]="f.name" required></div>
          <div><label for="dr">النوع</label>
            <select id="dr" name="dr" [(ngModel)]="f.driver">@for (d of drivers(); track d) { <option [value]="d">{{ d }}</option> }</select></div>
          <div><label for="k">مفتاح الـAPI</label><input id="k" name="k" type="password" [(ngModel)]="f.api_key" required></div>
        </div>
        @if (msg()) { <div [class]="ok() ? 'ok' : 'err'">{{ msg() }}</div> }
        <button class="primary">حفظ</button>
        <button class="primary" type="button" style="margin-inline-start:8px" [disabled]="!carrier()" (click)="test()">اختبار الاتصال</button>
      </form>
    </div>
  </main>`,
})
export class Admin implements OnInit {
  private api = inject(Api);
  carrier = signal<Carrier | null>(null); drivers = signal<string[]>([]);
  f = { name: '', driver: 'mock', api_key: '' };
  msg = signal(''); ok = signal(false);

  async ngOnInit() {
    const r = await this.api.carrier();
    this.carrier.set(r.carrier); this.drivers.set(r.drivers);
    if (r.carrier) { this.f.name = r.carrier.name; this.f.driver = r.carrier.driver; }
  }
  async save() {
    try { const r = await this.api.saveCarrier(this.f); this.carrier.set(r.carrier); this.ok.set(true); this.msg.set('تم الحفظ. شغّل اختبار الاتصال.'); }
    catch (e) { this.ok.set(false); this.msg.set(errorText(e)); }
  }
  async test() {
    try { const r = await this.api.testCarrier(); this.carrier.set(r.carrier); this.ok.set(true); this.msg.set('نجح اختبار الاتصال'); }
    catch (e) { this.ok.set(false); this.carrier.set((await this.api.carrier()).carrier); this.msg.set('فشل اختبار الاتصال: تأكد من المفتاح'); }
  }
}
