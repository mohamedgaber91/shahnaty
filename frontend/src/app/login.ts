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
      <h1>أهلاً بعودتك</h1>
      <p class="lead">شحناتك وبوليصاتك ومتجرك في مكان واحد.</p>
      <div class="auth-points">
        <div class="auth-point"><span class="tick">✓</span> إنشاء الشحنة والبوليصة في نفس الخطوة</div>
        <div class="auth-point"><span class="tick">✓</span> أرقام تتبع فورية لكل طرد</div>
        <div class="auth-point"><span class="tick">✓</span> لوحة عربية سريعة من الجوال والكمبيوتر</div>
      </div>
    </aside>

    <div class="auth-card">
      <h2>تسجيل الدخول</h2>
      <p class="sub">ادخل بحسابك لمتابعة شحناتك</p>
      <form (ngSubmit)="submit()">
        <label for="email">البريد الإلكتروني</label>
        <input id="email" name="email" type="email" [(ngModel)]="email" required
               placeholder="name@store.com" autocomplete="email" dir="ltr" style="text-align:end">
        <label for="password">كلمة المرور</label>
        <input id="password" name="password" type="password" [(ngModel)]="password" required
               placeholder="••••••••" autocomplete="current-password" dir="ltr" style="text-align:end">
        @if (error()) {
          <div class="alert err">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4.5M12 16.5v.01"/></svg>
            <span>{{ error() }}</span>
          </div>
        }
        <div class="form-actions">
          <button class="btn btn-primary btn-block" [disabled]="busy()">
            @if (busy()) { <span class="btn-spinner"></span> دخول... } @else { دخول }
          </button>
        </div>
      </form>
      <p class="switch">تاجر جديد؟ <a routerLink="/register">سجّل متجرك</a></p>
    </div>
  </main>`,
})
export class Login {
  private api = inject(Api); private router = inject(Router);
  email = ''; password = '';
  error = signal(''); busy = signal(false);
  async submit() {
    this.busy.set(true); this.error.set('');
    try {
      const u = await this.api.login(this.email, this.password);
      this.router.navigateByUrl(u.role === 'admin' ? '/admin' : '/dashboard');
    } catch (e) { this.error.set(errorText(e)); }
    this.busy.set(false);
  }
}
