import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api, errorText } from './api';
import { Logo } from './brand';

@Component({
  imports: [FormsModule, RouterLink, Logo],
  template: `
  <main class="auth-wrap">
    <aside class="auth-brand">
      <app-logo [size]="52" />
      <h1>ابدأ الشحن اليوم</h1>
      <p class="lead">حساب واحد يربط متجرك بشركات الشحن، بدقيقة واحدة.</p>
      <div class="auth-points">
        <div class="auth-point"><span class="tick">✓</span> تسجيل مجاني بدون التزام</div>
        <div class="auth-point"><span class="tick">✓</span> بوليصة لكل شحنة برقم تتبع</div>
        <div class="auth-point"><span class="tick">✓</span> مصمم لتجار الكويت والخليج</div>
      </div>
    </aside>

    <div class="auth-card">
      <h2>تسجيل تاجر جديد</h2>
      <p class="sub">أنشئ حسابك وابدأ الشحن فوراً</p>
      <form (ngSubmit)="submit()">
        <label for="name">اسمك</label>
        <input id="name" name="name" [(ngModel)]="f.name" required placeholder="مثال: محمد الغانم" autocomplete="name">
        <label for="store">اسم المتجر</label>
        <input id="store" name="store_name" [(ngModel)]="f.store_name" required placeholder="مثال: متجر اللؤلؤة">
        <label for="phone">رقم الجوال</label>
        <input id="phone" name="phone" [(ngModel)]="f.phone" required placeholder="٩٩xxxxxx" autocomplete="tel" dir="ltr" style="text-align:end">
        <label for="email">البريد الإلكتروني</label>
        <input id="email" name="email" type="email" [(ngModel)]="f.email" required placeholder="name@store.com" autocomplete="email" dir="ltr" style="text-align:end">
        <label for="password">كلمة المرور (٨ أحرف على الأقل)</label>
        <input id="password" name="password" type="password" [(ngModel)]="f.password" required minlength="8"
               placeholder="••••••••" autocomplete="new-password" dir="ltr" style="text-align:end">
        @if (error()) {
          <div class="alert err">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16.5v.01"/></svg>
            <span>{{ error() }}</span>
          </div>
        }
        <div class="form-actions">
          <button class="btn btn-primary btn-block" [disabled]="busy()">
            @if (busy()) { <span class="btn-spinner"></span> إنشاء الحساب... } @else { إنشاء الحساب }
          </button>
        </div>
      </form>
      <p class="switch">عندك حساب؟ <a routerLink="/login">دخول</a></p>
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
