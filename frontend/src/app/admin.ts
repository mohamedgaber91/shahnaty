import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Validate } from './validate';
import { Modal } from './modal';
import { Api, Carrier, Overview, errorText } from './api';
import { STATUS } from './dashboard';

@Component({
  imports: [Modal, Validate, FormsModule, DatePipe],
  template: `
  <main class="page" style="max-width:1000px">
    <div class="page-head">
      <div class="kicker">لوحة الإدارة</div>
      <h1>نظرة عامة</h1>
      @if (ov(); as o) {
        <div class="facts">
          <div class="fact"><div class="num">{{ o.stats.stores }}</div><div class="cap">المتاجر</div></div>
          <div class="fact"><div class="num">{{ o.stats.shipments }}</div><div class="cap">إجمالي الشحنات</div></div>
          <div class="fact"><div class="num">{{ o.stats.delivered }}</div><div class="cap">تم التوصيل</div></div>
          <div class="fact"><div class="num">{{ o.stats.active }}</div><div class="cap">قيد التوصيل</div></div>
          <div class="fact"><div class="num">{{ o.stats.created }}</div><div class="cap">بانتظار الاستلام</div></div>
        </div>
      }
    </div>

    @if (ov(); as o) {
      <div class="sec"><span class="no">01</span><h2>المتاجر</h2></div>
      <div class="panel" style="padding-top:10px">
        <div class="table-wrap"><table>
          <thead><tr><th>المتجر</th><th>صاحب المتجر</th><th>المدينة</th><th>الشحنات</th><th>تم التوصيل</th><th>آخر شحنة</th></tr></thead>
          <tbody>
          @for (s of o.stores; track s.id) {
            <tr><td><b style="font-weight:700">{{ s.store_name }}</b></td><td>{{ s.owner }}</td><td>{{ s.city }}</td><td>{{ s.shipments }}</td><td>{{ s.delivered }}</td><td>@if (s.last_at) { {{ s.last_at | date:'d MMM y' }} } @else { — }</td></tr>
          }
          </tbody>
        </table></div>
      </div>

      <div class="sec"><span class="no">02</span><h2>آخر الشحنات</h2></div>
      <div class="panel" style="padding-top:10px">
        <div class="table-wrap"><table>
          <thead><tr><th>رقم التتبع</th><th>المتجر</th><th>المدينة</th><th>شركة الشحن</th><th>التاريخ</th><th>الحالة</th></tr></thead>
          <tbody>
          @for (r of o.recent; track r.tracking_number) {
            <tr><td><span class="mono">{{ r.tracking_number }}</span></td><td>{{ r.store }}</td><td>{{ r.recipient_city }}</td><td>{{ r.carrier }}</td><td>{{ r.created_at | date:'d MMM y' }}</td>
            <td><span class="pill" [class]="cls(r.status)">{{ lbl(r.status) }}</span></td></tr>
          }
          </tbody>
        </table></div>
      </div>
      <div class="sec"><span class="no">03</span><h2>شركة الشحن</h2></div>
    }

    <div class="note">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" style="flex:none;margin-top:2px"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/></svg>
      <span>
        شركات الشحن الحالية <b>تجريبية (Mock)</b> — أي مفتاح يبدأ بـ <code>sandbox_</code> ينجح اختباره.
        عند اختيار الشركة الحقيقية، يُضاف لها موصّل تقني يعمل بالواجهة نفسها.
      </span>
    </div>

    <div class="sec" style="margin-top:22px"><span class="no">@if (ov()) { 03 } @else { 01 }</span><h2>شركات الشحن</h2>
      <button class="btn btn-primary btn-sm sec-btn" type="button" (click)="openAdd()">+ إضافة شركة شحن جديدة</button></div>
    @if (msg()) { <div class="alert" [class.ok]="ok()" [class.err]="!ok()">{{ msg() }}</div> }
    <div class="panel" style="padding-top:10px">
      @if (carriers().length === 0) {
        <div class="empty"><span class="barcode"></span><h3>لا توجد شركات شحن بعد</h3><p>أضف أول شركة شحن لتبدأ الربط.</p>
          <button class="btn btn-primary btn-sm" type="button" (click)="openAdd()">+ إضافة شركة شحن جديدة</button></div>
      } @else {
        <div class="table-wrap"><table>
          <thead><tr><th>الشركة</th><th>النوع</th><th>الحالة</th><th>آخر اختبار</th><th></th></tr></thead>
          <tbody>
          @for (c of carriers(); track c.id) {
            <tr>
              <td><b style="font-weight:700">{{ c.name }}</b></td>
              <td><span class="mono">{{ c.driver }}</span></td>
              <td>@if (c.is_active) { <span class="pill pill-green">متصلة</span> } @else { <span class="pill pill-red">غير متصلة</span> }</td>
              <td>@if (c.last_tested_at) { {{ c.last_tested_at | date:'d MMM y، h:mm a' }} } @else { لم تُختبر بعد }</td>
              <td><button class="btn btn-ghost btn-sm" type="button" [disabled]="testingId() === c.id" (click)="test(c)">
                @if (testingId() === c.id) { <span class="btn-spinner"></span> جارٍ الاختبار... } @else { اختبار الاتصال }
              </button></td>
            </tr>
          }
          </tbody>
        </table></div>
      }
    </div>

    @if (showAdd()) {
      <app-modal heading="إضافة شركة شحن جديدة" (closed)="showAdd.set(false)">
        <form (ngSubmit)="save()">
          <div class="grid">
            <div><label for="n">اسم الشركة</label><input id="n" name="n" [(ngModel)]="f.name" required placeholder="مثال: شركة الخليج للشحن"></div>
            <div><label for="dr">النوع</label>
              <select id="dr" name="dr" [(ngModel)]="f.driver">@for (d of drivers(); track d) { <option [value]="d">{{ d }}</option> }</select></div>
            <div><label for="k">مفتاح الـAPI</label><input id="k" name="k" type="password" [(ngModel)]="f.api_key" required placeholder="sandbox_..." dir="ltr" style="text-align:end"></div>
          </div>
          @if (formErr()) { <div class="alert err">{{ formErr() }}</div> }
          <div class="form-actions">
            <button class="btn btn-primary" [disabled]="saving()">
              @if (saving()) { <span class="btn-spinner"></span> حفظ... } @else { إضافة الشركة }
            </button>
            <button class="btn btn-ghost" type="button" (click)="showAdd.set(false)">إلغاء</button>
          </div>
        </form>
      </app-modal>
    }
  </main>`,
})
export class Admin implements OnInit {
  private api = inject(Api);
  ov = signal<Overview | null>(null);
  lbl(s: string) { return STATUS[s]?.label ?? s; }
  cls(s: string) { return STATUS[s]?.cls ?? 'pill-grey'; }
  carriers = signal<Carrier[]>([]); drivers = signal<string[]>(['mock']);
  f = { name: '', driver: 'mock', api_key: '' };
  msg = signal(''); ok = signal(false); formErr = signal('');
  showAdd = signal(false); saving = signal(false); testingId = signal(0);

  async ngOnInit() {
    this.api.overview().then(o => this.ov.set(o)).catch(() => { /* overview is optional */ });
    const r = await this.api.carriers();
    this.carriers.set(r.carriers); if (r.drivers.length) this.drivers.set(r.drivers);
  }
  openAdd() { this.f = { name: '', driver: this.drivers()[0] ?? 'mock', api_key: '' }; this.formErr.set(''); this.showAdd.set(true); }
  async save() {
    this.saving.set(true); this.formErr.set('');
    try {
      const c = await this.api.addCarrier(this.f);
      const list = (await this.api.carriers()).carriers;
      this.carriers.set(list.length ? list : [c]);
      this.ok.set(true); this.msg.set(`تمت إضافة «${c.name}». شغّل اختبار الاتصال من الجدول.`); this.showAdd.set(false);
    } catch (e) { this.formErr.set(errorText(e)); }
    this.saving.set(false);
  }
  async test(c: Carrier) {
    this.testingId.set(c.id); this.msg.set('');
    try {
      const u = await this.api.testCarrierById(c.id);
      this.carriers.update(l => l.map(x => x.id === c.id ? u : x)); this.ok.set(true); this.msg.set(`نجح اختبار الاتصال مع «${c.name}».`);
    } catch { this.ok.set(false); this.msg.set(`فشل اختبار الاتصال مع «${c.name}»، تحقق من المفتاح.`); }
    this.testingId.set(0);
  }
}
