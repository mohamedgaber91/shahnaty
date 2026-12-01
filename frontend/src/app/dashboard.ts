import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Validate } from './validate';
import { Modal } from './modal';
import { Api, Shipment, errorText } from './api';

export const STATUS: Record<string, { label: string; cls: string }> = {
  created: { label: 'تم الإنشاء', cls: 'pill-teal' },
  picked_up: { label: 'تم الاستلام', cls: 'pill-blue' },
  in_transit: { label: 'قيد النقل', cls: 'pill-blue' },
  out_for_delivery: { label: 'خرج للتوصيل', cls: 'pill-amber' },
  delivered: { label: 'تم التوصيل', cls: 'pill-green' },
  cancelled: { label: 'ملغية', cls: 'pill-red' },
};

@Component({
  imports: [Modal, Validate, FormsModule, DatePipe],
  template: `
  <main class="page">
    <div class="page-head">
      <div class="kicker">لوحة التاجر</div>
      <h1>{{ storeName() }}</h1>
      <div class="facts">
        <div class="fact"><div class="num">{{ shipments().length }}</div><div class="cap">إجمالي الشحنات</div></div>
        <div class="fact"><div class="num">{{ thisMonth() }}</div><div class="cap">آخر 30 يوماً</div></div>
        <div class="fact"><div class="num">{{ count('delivered') }}</div><div class="cap">تم التوصيل</div></div>
        <div class="fact"><div class="num">{{ activeCount() }}</div><div class="cap">قيد التوصيل</div></div>
        <div class="fact"><div class="num">{{ lastRef() }}</div><div class="cap">آخر مرجع</div></div>
      </div>
    </div>

    <div class="sec"><span class="no">01</span><h2>شحناتي</h2>
      <button class="btn btn-primary btn-sm sec-btn" type="button" (click)="openCreate()">+ إنشاء شحنة</button></div>
    @if (created()) {
      <div class="alert ok"><span>تم إنشاء الشحنة برقم التتبع {{ created() }}. يمكنك طباعة بوليصتها من الجدول أدناه.</span></div>
    }
    <div class="panel" style="padding-top:10px">
      @if (loading()) {
        <div class="skel-row"><div class="skeleton" style="width:18%"></div><div class="skeleton" style="width:22%"></div><div class="skeleton" style="width:16%"></div><div class="skeleton" style="width:14%"></div><div class="skeleton" style="width:12%"></div></div>
        <div class="skel-row"><div class="skeleton" style="width:20%"></div><div class="skeleton" style="width:18%"></div><div class="skeleton" style="width:19%"></div><div class="skeleton" style="width:12%"></div><div class="skeleton" style="width:12%"></div></div>
        <div class="skel-row" style="border-bottom:0"><div class="skeleton" style="width:16%"></div><div class="skeleton" style="width:24%"></div><div class="skeleton" style="width:15%"></div><div class="skeleton" style="width:15%"></div><div class="skeleton" style="width:12%"></div></div>
      } @else if (shipments().length === 0) {
        <div class="empty">
          <span class="barcode"></span>
          <h3>لا توجد شحنات بعد</h3>
          <p>أول شحنة تنشئها تظهر هنا مع بوليصتها ورقم تتبعها.</p>
          <button class="btn btn-primary btn-sm" type="button" (click)="openCreate()">+ إنشاء شحنة</button>
        </div>
      } @else {
        <div class="table-wrap">
          <table>
            <thead><tr><th>المرجع</th><th>رقم التتبع</th><th>المستلم</th><th>المدينة</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead>
            <tbody>
            @for (x of shipments(); track x.id) {
              <tr>
                <td><span class="strong">{{ x.reference }}</span></td>
                <td><span class="mono">{{ x.tracking_number }}</span></td>
                <td>{{ x.recipient_name }}</td>
                <td>{{ x.recipient_city }}</td>
                <td>{{ x.created_at | date:'d MMM y' }}</td>
                <td><span class="pill" [class]="statusCls(x.status)">{{ statusLabel(x.status) }}</span></td>
                <td><button class="btn btn-ghost btn-sm" (click)="label(x)"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><rect x="6" y="14" width="12" height="7"/></svg> طباعة البوليصة</button></td>
              </tr>
            }
            </tbody>
          </table>
        </div>
      }
    </div>

    <div class="sec"><span class="no">02</span><h2>بيانات المتجر</h2>
      <button class="btn btn-ghost btn-sm sec-btn" type="button" (click)="openStore()">{{ storeComplete() ? 'تعديل بيانات المتجر' : 'إنشاء متجري' }}</button></div>
    @if (profileMsg()) { <div class="alert" [class.ok]="profileOk()" [class.err]="!profileOk()">{{ profileMsg() }}</div> }
    <div class="panel">
      @if (storeComplete()) {
        <dl class="dl">
          <div><dt>اسم المتجر</dt><dd>{{ p.store_name }}</dd></div>
          <div><dt>الجوال</dt><dd dir="ltr" style="text-align:start">{{ p.phone }}</dd></div>
          <div><dt>المدينة</dt><dd>{{ p.city }}</dd></div>
          <div><dt>العنوان</dt><dd>{{ p.address }}</dd></div>
        </dl>
      } @else {
        <p style="color:var(--ink-2)">أكمل بيانات متجرك لتظهر على البوليصة كعنوان المُرسل.</p>
      }
    </div>

    @if (showCreate()) {
      <app-modal heading="إنشاء شحنة" (closed)="showCreate.set(false)">
      <form (ngSubmit)="create()">
        <div class="grid">
          <div><label for="rn">اسم المستلم</label><input id="rn" name="rn" [(ngModel)]="s.recipient_name" required placeholder="مثال: سارة العتيبي"></div>
          <div><label for="rp">جوال المستلم</label><input id="rp" name="rp" [(ngModel)]="s.recipient_phone" required placeholder="99xxxxxx" dir="ltr" style="text-align:end"></div>
          <div><label for="rc">المدينة</label><input id="rc" name="rc" [(ngModel)]="s.recipient_city" required placeholder="مثال: مدينة الكويت"></div>
          <div><label for="ra">العنوان</label><input id="ra" name="ra" [(ngModel)]="s.recipient_address" required placeholder="المنطقة، القطعة، الشارع"></div>
          <div><label for="w">الوزن (كجم)</label><input id="w" name="w" type="number" step="0.01" min="0.01" [(ngModel)]="s.weight_kg" required dir="ltr" style="text-align:end"></div>
          <div><label for="d">المحتوى (اختياري)</label><input id="d" name="d" [(ngModel)]="s.description" placeholder="مثال: ملابس"></div>
        </div>
        @if (error()) {
          <div class="alert err">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16.5v.01"/></svg>
            <span>{{ error() }}</span>
          </div>
        }
        <div class="form-actions">
          <button class="btn btn-primary" [disabled]="busy()">
            @if (busy()) { <span class="btn-spinner"></span> جارٍ الإنشاء... } @else { إنشاء الشحنة }
          </button>
          <button class="btn btn-ghost" type="button" (click)="showCreate.set(false)">إلغاء</button>
        </div>
      </form>
      </app-modal>
    }

    @if (showStore()) {
      <app-modal [heading]="storeComplete() ? 'تعديل بيانات المتجر' : 'إنشاء متجري'" (closed)="showStore.set(false)">
        <form (ngSubmit)="saveProfile()">
          <div class="grid">
            <div><label for="sn">اسم المتجر</label><input id="sn" name="sn" [(ngModel)]="pf.store_name" required></div>
            <div><label for="ph">الجوال</label><input id="ph" name="ph" [(ngModel)]="pf.phone" required dir="ltr" style="text-align:end"></div>
            <div><label for="ci">المدينة</label><input id="ci" name="ci" [(ngModel)]="pf.city" required></div>
            <div><label for="ad">العنوان</label><input id="ad" name="ad" [(ngModel)]="pf.address" required></div>
          </div>
          @if (profileErr()) { <div class="alert err">{{ profileErr() }}</div> }
          <div class="form-actions">
            <button class="btn btn-primary" [disabled]="savingProfile()">
              @if (savingProfile()) { <span class="btn-spinner"></span> حفظ... } @else { حفظ البيانات }
            </button>
            <button class="btn btn-ghost" type="button" (click)="showStore.set(false)">إلغاء</button>
          </div>
        </form>
      </app-modal>
    }
  </main>`,
})
export class Dashboard implements OnInit {
  private api = inject(Api);
  p = { store_name: '', phone: '', city: '' as string | null, address: '' as string | null, ...(this.api.user()?.profile ?? {}) };
  s: any = { recipient_name: '', recipient_phone: '', recipient_city: '', recipient_address: '', weight_kg: 1, description: '' };
  shipments = signal<Shipment[]>([]);
  loading = signal(true);
  error = signal(''); busy = signal(false); created = signal('');
  showCreate = signal(false); showStore = signal(false); profileErr = signal('');
  pf = { store_name: '', phone: '', city: '' as string | null, address: '' as string | null };
  profileMsg = signal(''); profileOk = signal(true); savingProfile = signal(false);

  ngOnInit() { this.load(); }

  storeComplete(): boolean { return !!(this.p.store_name && this.p.phone && this.p.city && this.p.address); }
  openCreate() {
    this.s = { recipient_name: '', recipient_phone: '', recipient_city: '', recipient_address: '', weight_kg: 1, description: '' };
    this.error.set(''); this.showCreate.set(true);
  }
  openStore() { this.pf = { ...this.p }; this.profileErr.set(''); this.showStore.set(true); }

  storeName(): string {
    const u = this.api.user();
    return u?.profile?.store_name ?? u?.name ?? '';
  }

  thisMonth(): number {
    const from = Date.now() - 30 * 86400e3;
    return this.shipments().filter(x => new Date(x.created_at).getTime() >= from).length;
  }

  count(st: string): number { return this.shipments().filter(x => x.status === st).length; }
  activeCount(): number { return this.shipments().filter(x => ['picked_up', 'in_transit', 'out_for_delivery'].includes(x.status)).length; }
  lastRef(): string { return this.shipments()[0]?.reference ?? '—'; }

  statusLabel(st: string): string { return STATUS[st]?.label ?? st; }
  statusCls(st: string): string { return STATUS[st]?.cls ?? 'pill-grey'; }

  async load() {
    this.loading.set(true);
    try { this.shipments.set(await this.api.shipments()); }
    catch { /* keep empty state */ }
    this.loading.set(false);
  }

  async saveProfile() {
    this.profileMsg.set(''); this.profileErr.set(''); this.savingProfile.set(true);
    try {
      await this.api.saveProfile(this.pf);
      this.p = { ...this.p, ...this.pf };
      this.profileOk.set(true); this.profileMsg.set('تم حفظ بيانات المتجر.'); this.showStore.set(false);
    } catch (e) { this.profileErr.set(errorText(e)); }
    this.savingProfile.set(false);
  }

  async create() {
    this.busy.set(true); this.error.set(''); this.created.set('');
    try {
      const sh = await this.api.createShipment(this.s);
      await this.load();
      this.created.set(sh.tracking_number);
      this.showCreate.set(false);
    } catch (e) { this.error.set(errorText(e)); }
    this.busy.set(false);
  }

  async label(x: Shipment) {
    const html = await this.api.labelHtml(x.id);
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    window.open(url, '_blank');
  }
}
