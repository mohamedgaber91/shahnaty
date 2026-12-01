import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Validate } from './validate';
import { Router, RouterLink } from '@angular/router';
import { Api, errorText } from './api';
import { Logo } from './brand';

@Component({
  imports: [Validate, FormsModule, RouterLink, Logo],
  template: `
  <main class="auth-wrap">
    <div class="auth-frame auth-card">
      <div class="frame-head">
        <app-logo [size]="34" />
        <span class="frame-label">تاجر جديد</span>
        <span class="barcode"></span>
      </div>
      <h2>سجّل متجرك</h2>
      <p class="sub">دقيقة واحدة وتبدأ الشحن</p>
      <form (ngSubmit)="submit()">
        <label for="name">اسمك</label>
        <input id="name" name="name" [(ngModel)]="f.name" required placeholder="مثال: محمد الغانم" autocomplete="name">
        <label for="store">اسم المتجر</label>
        <input id="store" name="store_name" [(ngModel)]="f.store_name" required placeholder="مثال: متجر اللؤلؤة">
        <label for="phone">رقم الجوال</label>
        <input id="phone" name="phone" [(ngModel)]="f.phone" required placeholder="99xxxxxx" autocomplete="tel" dir="ltr" style="text-align:end">
        <label for="email">البريد الإلكتروني</label>
        <input id="email" name="email" type="email" [(ngModel)]="f.email" required placeholder="name@store.com" autocomplete="email" dir="ltr" style="text-align:end">
        <label for="password">كلمة المرور (٨ أحرف أو أكثر)</label>
        <input id="password" name="password" type="password" [(ngModel)]="f.password" required minlength="8"
               placeholder="••••••••" autocomplete="new-password" dir="ltr" style="text-align:end">
        @if (error()) {
          <div class="alert err">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16.5v.01"/></svg>
            <span>{{ error() }}</span>
          </div>
        }
        <div class="form-actions">
          <button class="btn btn-ink btn-block" [disabled]="busy()">
            @if (busy()) { <span class="btn-spinner"></span> لحظة من فضلك... } @else { إنشاء الحساب }
          </button>
        </div>
      </form>
      <p class="switch">هل لديك حساب؟ <a routerLink="/login">دخول</a></p>
    </div>
  </main>`,
})
export class Register {
  private api = inject(Api); private router = inject(Router);
  f = { name: '', store_name: '', phone: '', email: '', password: '' };
  error = signal(''); busy = signal(false);
  async submit() {
    this.busy.set(true); this.error.set('');
    try { await this.api.register(this.f); this.router.navigateByUrl('/dashboard'); }
    catch (e) { this.error.set(errorText(e)); }
    this.busy.set(false);
  }
}
