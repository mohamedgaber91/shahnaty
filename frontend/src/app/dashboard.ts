import { Component, inject, signal, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Api, Shipment, errorText } from './api';

const STATUS: Record<string, { label: string; cls: string }> = {
  created: { label: 'تم الإنشاء', cls: 'badge-teal' },
  picked_up: { label: 'تم الاستلام', cls: 'badge-blue' },
  in_transit: { label: 'قيد النقل', cls: 'badge-blue' },
  out_for_delivery: { label: 'خرج للتوصيل', cls: 'badge-amber' },
  delivered: { label: 'تم التوصيل', cls: 'badge-green' },
  cancelled: { label: 'ملغية', cls: 'badge-red' },
};

@Component({
  imports: [FormsModule, DatePipe],
  template: `
  <main class="page">
    <section class="dash-hero">
      <div>
        <h1>مرحباً، {{ storeName() }}</h1>
        <p class="hello">هذا ملخص نشاط متجرك اليوم</p>
      </div>
      <div class="stat-chips">
        <div class="stat-chip"><div class="num">{{ shipments().length }}</div><div class="cap">إجمالي الشحنات</div></div>
        <div class="stat-chip"><div class="num">{{ thisMonth() }}</div><div class="cap">شحنات هذا الشهر</div></div>
      </div>
    </section>

    <div class="card">
      <div class="card-head">
        <span class="card-icon">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9.5 12 4l9 5.5M5 11v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/><path d="M9 20v-6h6v6"/></svg>
        </span>
        <div><h2>بيانات المتجر</h2><p class="sub">تظهر على البوليصة كعنوان المُرسل</p></div>
      </div>
      <form (ngSubmit)="saveProfile()">
        <div class="grid">
          <div><label for="sn">اسم المتجر</label><input id="sn" name="sn" [(ngModel)]="p.store_name"></div>
          <div><label for="ph">الجوال</label><input id="ph" name="ph" [(ngModel)]="p.phone" dir="ltr" style="text-align:end"></div>
          <div><label for="ci">المدينة</label><input id="ci" name="ci" [(ngModel)]="p.city"></div>
          <div><label for="ad">العنوان</label><input id="ad" name="ad" [(ngModel)]="p.address"></div>
        </div>
        <div class="form-actions">
          <button class="btn btn-navy btn-sm" [disabled]="savingProfile()">
            @if (savingProfile()) { <span class="btn-spinner"></span> حفظ... } @else { حفظ البيانات }
          </button>
        </div>
        @if (profileMsg()) {
          <div class="alert" [class.ok]="profileOk()" [class.err]="!profileOk()">{{ profileMsg() }}</div>
        }
      </form>
    </div>

    <div class="card">
      <div class="card-head">
        <span class="card-icon">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"/><path d="M12 22V12m0 0 9-5m-9 5L3 7"/></svg>
        </span>
        <div><h2>شحنة جديدة</h2><p class="sub">أدخل بيانات المستلم وتظهر البوليصة فوراً</p></div>
      </div>
      <form (ngSubmit)="create()">
        <div class="grid">
          <div><label for="rn">اسم المستلم</label><input id="rn" name="rn" [(ngModel)]="s.recipient_name" required placeholder="مثال: سارة العتيبي"></div>
          <div><label for="rp">جوال المستلم</label><input id="rp" name="rp" [(ngModel)]="s.recipient_phone" required placeholder="٩٩xxxxxx" dir="ltr" style="text-align:end"></div>
          <div><label for="rc">المدينة</label><input id="rc" name="rc" [(ngModel)]="s.recipient_city" required placeholder="مثال: مدينة الكويت"></div>
          <div><label for="ra">العنوان</label><input id="ra" name="ra" [(ngModel)]="s.recipient_address" required placeholder="المنطقة، القطعة، الشارع"></div>
          <div><label for="w">الوزن (كجم)</label><input id="w" name="w" type="number" step="0.01" min="0.01" [(ngModel)]="s.weight_kg" required dir="ltr" style="text-align:end"></div>
          <div><label for="d">المحتوى (اختياري)</label><input id="d" name="d" [(ngModel)]="s.description" placeholder="مثال: ملابس"></div>
        </div>
        @if (error()) {
          <div class="alert err">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16.5v.01"/></svg>
            <span>{{ error() }}</span>
          </div>
        }
        <div class="form-actions">
          <button class="btn btn-primary" [disabled]="busy()">
            @if (busy()) { <span class="btn-spinner"></span> جاري الإنشاء... } @else { إنشاء الشحنة وطباعة البوليصة }
          </button>
        </div>
      </form>
    </div>

    <div class="card">
      <div class="card-head">
        <span class="card-icon">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>
        </span>
        <div><h2>شحناتي</h2><p class="sub">آخر شحنات متجرك وحالاتها</p></div>
      </div>

      @if (loading()) {
        <div class="skel-row"><div class="skeleton" style="width:18%"></div><div class="skeleton" style="width:22%"></div><div class="skeleton" style="width:16%"></div><div class="skeleton" style="width:14%"></div><div class="skeleton" style="width:12%"></div></div>
        <div class="skel-row"><div class="skeleton" style="width:20%"></div><div class="skeleton" style="width:18%"></div><div class="skeleton" style="width:19%"></div><div class="skeleton" style="width:12%"></div><div class="skeleton" style="width:12%"></div></div>
        <div class="skel-row"><div class="skeleton" style="width:16%"></div><div class="skeleton" style="width:24%"></div><div class="skeleton" style="width:15%"></div><div class="skeleton" style="width:15%"></div><div class="skeleton" style="width:12%"></div></div>
      } @else if (shipments().length === 0) {
        <div class="empty">
          <div class="empty-icon">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"/><path d="M12 22V12m0 0 9-5m-9 5L3 7"/></svg>
          </div>
          <h3>لا توجد شحنات بعد</h3>
          <p>أنشئ أول شحنة من النموذج أعلاه وستظهر هنا مع بوليصتها.</p>
        </div>
      } @else {
        <div class="table-wrap">
          <table>
            <thead><tr><th>المرجع</th><th>رقم التتبع</th><th>المستلم</th><th>المدينة</th><th>التاريخ</th><th>الحالة</th><th></th></tr></thead>
            <tbody>
            @for (x of shipments(); track x.id) {
              <tr>
                <td class="strong">{{ x.reference }}</td>
                <td><span class="mono">{{ x.tracking_number }}</span></td>
                <td>{{ x.recipient_name }}</td>
                <td>{{ x.recipient_city }}</td>
                <td style="white-space:nowrap">{{ x.created_at | date:'d MMM y' }}</td>
                <td><span class="badge" [class]="statusCls(x.status)">{{ statusLabel(x.status) }}</span></td>
                <td>
                  <button class="btn btn-ghost btn-sm" (click)="label(x)">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>
                    البوليصة
                  </button>
                </td>
              </tr>
            }
            </tbody>
          </table>
        </div>
      }
    </div>
  </main>`,
  providers: [DatePipe],
})
export class Dashboard implements OnInit {
  private api = inject(Api);
  p = { store_name: '', phone: '', city: '' as string | null, address: '' as string | null, ...(this.api.user()?.profile ?? {}) };
  s: any = { recipient_name: '', recipient_phone: '', recipient_city: '', recipient_address: '', weight_kg: 1, description: '' };
  shipments = signal<Shipment[]>([]);
  loading = signal(true);
  error = signal(''); busy = signal(false);
  profileMsg = signal(''); profileOk = signal(true); savingProfile = signal(false);

  ngOnInit() { this.load(); }

  storeName(): string {
    const u = this.api.user();
    return u?.profile?.store_name ?? u?.name ?? '';
  }

  thisMonth(): number {
    const now = new Date();
    return this.shipments().filter(x => {
      const d = new Date(x.created_at);
      return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
  }

  statusLabel(st: string): string { return STATUS[st]?.label ?? st; }
  statusCls(st: string): string { return STATUS[st]?.cls ?? 'badge-grey'; }

  async load() {
    this.loading.set(true);
    try { this.shipments.set(await this.api.shipments()); }
    catch { /* keep empty state */ }
    this.loading.set(false);
  }

  async saveProfile() {
    this.profileMsg.set(''); this.savingProfile.set(true);
    try { await this.api.saveProfile(this.p); this.profileOk.set(true); this.profileMsg.set('تم حفظ بيانات المتجر'); }
    catch (e) { this.profileOk.set(false); this.profileMsg.set(errorText(e)); }
    this.savingProfile.set(false);
  }

  async create() {
    this.busy.set(true); this.error.set('');
    try {
      const sh = await this.api.createShipment(this.s);
      await this.load();
      await this.label(sh);
    } catch (e) { this.error.set(errorText(e)); }
    this.busy.set(false);
  }

  async label(x: Shipment) {
    const html = await this.api.labelHtml(x.id);
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
    window.open(url, '_blank');
  }
}
