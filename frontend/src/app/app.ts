import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Api } from './api';
import { Logo } from './brand';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Logo],
  template: `
    @if (demo) { <div class="demo-bar">نسخة تجريبية ببيانات وهمية، لا يوجد خادم حقيقي خلف هذه الصفحة</div> }
    <header class="shell-header">
      <div class="bar">
        <a class="brand-lockup" [routerLink]="api.user() ? (api.user()!.role === 'admin' ? '/admin' : '/dashboard') : '/'">
          <app-logo [size]="30" />
          <span>
            <span class="brand-name">شحنتي</span>
            <span class="brand-tag">شحن متجرك من شاشة واحدة</span>
          </span>
        </a>
        <nav class="pub-nav" [class.open]="menu()" id="pub-nav" aria-label="التنقل الرئيسي">
          <a routerLink="/how-it-works" routerLinkActive="active">كيف يعمل</a>
          <a routerLink="/carriers" routerLinkActive="active">شركات الشحن</a>
          <a routerLink="/about" routerLinkActive="active">من نحن</a>
          <a routerLink="/faq" routerLinkActive="active">الأسئلة</a>
          <a routerLink="/contact" routerLinkActive="active">تواصل</a>
          <a routerLink="/track" routerLinkActive="active" class="trk">تتبّع شحنة</a>
        </nav>
        <span class="shell-spacer"></span>
        @if (api.user(); as u) {
          <a class="btn btn-ink btn-sm" [routerLink]="u.role === 'admin' ? '/admin' : '/dashboard'">{{ u.role === 'admin' ? 'لوحة الإدارة' : 'لوحتي' }}</a>
          <span class="user-chip">
            <span class="user-avatar">{{ initial(u) }}</span>
            <span class="uname">{{ u.profile?.store_name ?? u.name }}</span>
          </span>
          <button class="btn-logout" (click)="logout()">خروج</button>
        } @else {
          <a class="login-link" routerLink="/login">دخول</a>
          <a class="btn btn-ink btn-sm hide-sm" routerLink="/register">حساب جديد</a>
        }
        <button class="menu-btn" (click)="menu.set(!menu())" [attr.aria-expanded]="menu()" aria-controls="pub-nav" aria-label="القائمة">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
    <router-outlet />
    <footer class="site-footer">
      <div class="f-grid">
        <div>
          <a class="brand-lockup" routerLink="/"><app-logo [size]="28" /><span class="brand-name">شحنتي</span></a>
          <p class="f-about">منصة تجمع شركات الشحن في شاشة واحدة للتاجر في الكويت والخليج.</p>
        </div>
        <div><h4>المنصة</h4>
          <a routerLink="/how-it-works">كيف يعمل</a><a routerLink="/carriers">شركات الشحن</a><a routerLink="/track">تتبّع شحنة</a></div>
        <div><h4>الشركة</h4>
          <a routerLink="/about">من نحن</a><a routerLink="/faq">الأسئلة الشائعة</a><a routerLink="/contact">تواصل معنا</a></div>
        <div><h4>حسابك</h4>
          <a routerLink="/login">دخول</a><a routerLink="/register">تسجيل متجر</a></div>
      </div>
      <div class="f-base"><span>شحنتي</span><span class="barcode"></span></div>
    </footer>
  `,
})
export class App {
  api = inject(Api);
  private router = inject(Router);
  menu = signal(false);
  demo = !!(globalThis as { __SHAHNATY_DEMO__?: boolean }).__SHAHNATY_DEMO__;

  constructor() {
    this.router.events.subscribe(e => {
      if (e instanceof NavigationEnd && typeof window !== 'undefined') { this.menu.set(false); window.scrollTo(0, 0); }
    });
  }

  initial(u: { name: string; profile: { store_name: string } | null }): string {
    return (u.profile?.store_name ?? u.name).trim().charAt(0) || 'ش';
  }

  async logout() {
    await this.api.logout();
    this.router.navigateByUrl('/');
  }
}
