import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api, errorText } from './api';

@Component({
  imports: [FormsModule, RouterLink],
  template: `
  <main class="auth"><div class="card">
    <h2>تسجيل تاجر جديد</h2>
    <form (ngSubmit)="submit()">
      <label for="name">اسمك</label><input id="name" name="name" [(ngModel)]="f.name" required>
      <label for="store">اسم المتجر</label><input id="store" name="store_name" [(ngModel)]="f.store_name" required>
      <label for="phone">رقم الجوال</label><input id="phone" name="phone" [(ngModel)]="f.phone" required>
      <label for="email">البريد الإلكتروني</label><input id="email" name="email" type="email" [(ngModel)]="f.email" required>
      <label for="password">كلمة المرور (8 أحرف على الأقل)</label>
      <input id="password" name="password" type="password" [(ngModel)]="f.password" required minlength="8">
      @if (error()) { <div class="err">{{ error() }}</div> }
      <button class="primary" [disabled]="busy()">إنشاء الحساب</button>
    </form>
    <p>عندك حساب؟ <a routerLink="/login">دخول</a></p>
  </div></main>`,
})
export class Register {
  private api = inject(Api); private router = inject(Router);
  f = { name: '', store_name: '', phone: '', email: '', password: '' };
  error = signal(''); busy = signal(false);
  async submit() {
    this.busy.set(true); this.error.set('');
    try { await this.api.register(this.f); this.router.navigateByUrl('/'); }
    catch (e) { this.error.set(errorText(e)); }
    this.busy.set(false);
  }
}
