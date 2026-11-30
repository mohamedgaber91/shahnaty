import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Api } from './api';
import { Logo } from './brand';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Logo],
  template: `
    <header class="shell-header">
      <div class="bar">
        <a class="brand-lockup" [routerLink]="api.user() ? (api.user()!.role === 'admin' ? '/admin' : '/dashboard') : '/'">
          <app-logo [size]="30" />
          <span>
            <span class="brand-name">شحنتي</span>
            <span class="brand-tag">شحن متجرك من شاشة واحدة</span>
          </span>
        </a>
        @if (api.user(); as u) {
          <nav class="shell-nav">
            @if (u.role === 'admin') {
              <a routerLink="/admin" routerLinkActive="active">لوحة الإدارة</a>
            } @else {
              <a routerLink="/dashboard" routerLinkActive="active">لوحة التحكم</a>
            }
          </nav>
          <span class="shell-spacer"></span>
          <span class="user-chip">
            <span class="user-avatar">{{ initial(u) }}</span>
            <span class="uname">{{ u.profile?.store_name ?? u.name }}</span>
          </span>
          <button class="btn-logout" (click)="logout()">خروج</button>
        } @else {
          <span class="shell-spacer"></span>
          <nav class="shell-nav">
            <a routerLink="/login">دخول</a>
            <a routerLink="/register">حساب جديد</a>
          </nav>
        }
      </div>
    </header>
    <router-outlet />
  `,
})
export class App {
  api = inject(Api);
  private router = inject(Router);

  initial(u: { name: string; profile: { store_name: string } | null }): string {
    return (u.profile?.store_name ?? u.name).trim().charAt(0) || 'ش';
  }

  async logout() {
    await this.api.logout();
    this.router.navigateByUrl('/');
  }
}
