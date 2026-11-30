import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Api, errorText } from './api';

@Component({
  imports: [FormsModule, RouterLink],
  template: `
  <main class="auth"><div class="card">
    <h2>تسجيل الدخول</h2>
    <form (ngSubmit)="submit()">
      <label for="email">البريد الإلكتروني</label>
      <input id="email" name="email" type="email" [(ngModel)]="email" required>
      <label for="password">كلمة المرور</label>
      <input id="password" name="password" type="password" [(ngModel)]="password" required>
      @if (error()) { <div class="err">{{ error() }}</div> }
      <button class="primary" [disabled]="busy()">دخول</button>
    </form>
    <p>تاجر جديد؟ <a routerLink="/register">سجل متجرك</a></p>
  </div></main>`,
})
export class Login {
  private api = inject(Api); private router = inject(Router);
  email = ''; password = '';
  error = signal(''); busy = signal(false);
  async submit() {
    this.busy.set(true); this.error.set('');
    try { const u = await this.api.login(this.email, this.password); this.router.navigateByUrl(u.role === 'admin' ? '/admin' : '/'); }
    catch (e) { this.error.set(errorText(e)); }
    this.busy.set(false);
  }
}
