import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Api, Shipment, errorText } from './api';

@Component({
  imports: [FormsModule],
  template: `
  <main>
    <div class="card">
      <h2>بيانات المتجر</h2>
      <form (ngSubmit)="saveProfile()">
        <div class="grid">
          <div><label for="sn">اسم المتجر</label><input id="sn" name="sn" [(ngModel)]="p.store_name"></div>
          <div><label for="ph">الجوال</label><input id="ph" name="ph" [(ngModel)]="p.phone"></div>
          <div><label for="ci">المدينة</label><input id="ci" name="ci" [(ngModel)]="p.city"></div>
          <div><label for="ad">العنوان</label><input id="ad" name="ad" [(ngModel)]="p.address"></div>
        </div>
        <button class="primary">حفظ</button>
        @if (profileMsg()) { <div class="ok">{{ profileMsg() }}</div> }
      </form>
    </div>

    <div class="card">
      <h2>شحنة جديدة</h2>
      <form (ngSubmit)="create()">
        <div class="grid">
          <div><label for="rn">اسم المستلم</label><input id="rn" name="rn" [(ngModel)]="s.recipient_name" required></div>
          <div><label for="rp">جوال المستلم</label><input id="rp" name="rp" [(ngModel)]="s.recipient_phone" required></div>
          <div><label for="rc">المدينة</label><input id="rc" name="rc" [(ngModel)]="s.recipient_city" required></div>
          <div><label for="ra">العنوان</label><input id="ra" name="ra" [(ngModel)]="s.recipient_address" required></div>
          <div><label for="w">الوزن (كجم)</label><input id="w" name="w" type="number" step="0.01" min="0.01" [(ngModel)]="s.weight_kg" required></div>
          <div><label for="d">المحتوى (اختياري)</label><input id="d" name="d" [(ngModel)]="s.description"></div>
        </div>
        @if (error()) { <div class="err">{{ error() }}</div> }
        <button class="primary" [disabled]="busy()">إنشاء الشحنة وطباعة البوليصة</button>
      </form>
    </div>

    <div class="card">
      <h2>شحناتي</h2>
      @if (shipments().length === 0) { <p>لا توجد شحنات بعد.</p> } @else {
        <table>
          <thead><tr><th>المرجع</th><th>التتبع</th><th>المستلم</th><th>المدينة</th><th>الحالة</th><th></th></tr></thead>
          <tbody>
          @for (x of shipments(); track x.id) {
            <tr><td>{{ x.reference }}</td><td>{{ x.tracking_number }}</td><td>{{ x.recipient_name }}</td>
              <td>{{ x.recipient_city }}</td><td><span class="badge">{{ x.status === 'created' ? 'تم الإنشاء' : x.status }}</span></td>
              <td><button class="link" (click)="label(x)">البوليصة</button></td></tr>
          }
          </tbody>
        </table>
      }
    </div>
  </main>`,
})
export class Dashboard implements OnInit {
  private api = inject(Api);
  p = { store_name: '', phone: '', city: '' as string | null, address: '' as string | null, ...(this.api.user()?.profile ?? {}) };
  s: any = { recipient_name: '', recipient_phone: '', recipient_city: '', recipient_address: '', weight_kg: 1, description: '' };
  shipments = signal<Shipment[]>([]);
  error = signal(''); busy = signal(false); profileMsg = signal('');

  ngOnInit() { this.load(); }
  async load() { this.shipments.set(await this.api.shipments()); }

  async saveProfile() {
    this.profileMsg.set('');
    try { await this.api.saveProfile(this.p); this.profileMsg.set('تم الحفظ'); } catch (e) { this.profileMsg.set(errorText(e)); }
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
