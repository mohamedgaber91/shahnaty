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
    <a class="wa-float" href="https://wa.me/966562737938" target="_blank" rel="noopener" aria-label="واتساب">
      <svg viewBox="0 0 32 32" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.4 8.6 3.4 15.5c0 2.4.7 4.7 1.9 6.600L3.200 29l7.100-2.100c1.800 1 3.800 1.500 5.700 1.500 7 0 12.600-5.600 12.600-12.500S23 3 16 3zm6.300 17.200c-.3.800-1.600 1.500-2.200 1.600-.6.100-1.300.100-2.100-.100-.5-.2-1.100-.4-1.900-.8-3.300-1.400-5.400-4.700-5.600-4.900-.2-.2-1.300-1.700-1.300-3.200s.8-2.300 1.100-2.600c.3-.3.600-.4.800-.4h.6c.2 0 .5-.1.700.5.300.6.900 2.100 1 2.300.1.200.1.400 0 .600-.1.200-.2.400-.4.600l-.5.600c-.2.200-.3.400-.1.700.2.300.8 1.300 1.700 2.100 1.100 1 2.100 1.300 2.400 1.500.3.100.5.100.700-.1.200-.2.800-.9 1-1.200.2-.3.400-.3.700-.2.300.1 1.800.8 2.100 1 .3.200.5.200.6.400.1.100.1.800-.2 1.600z"/></svg>
    </a>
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
