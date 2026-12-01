import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Hero slider: three slides, auto-advances, pauses on hover/focus, keyboard and dot navigation. */
@Component({
  selector: 'app-hero-slider',
  imports: [RouterLink],
  template: `
  <section class="slider" aria-roledescription="carousel" aria-label="نبذة عن شحنتي"
           (mouseenter)="paused = true" (mouseleave)="paused = false"
           (focusin)="paused = true" (focusout)="paused = false">
    <div class="stage">
    <button class="arrow nav-prev" aria-label="السابق" (click)="go(i() + 2)"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
    <button class="arrow nav-next" aria-label="التالي" (click)="go(i() + 1)"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></button>
    <div class="slides">

      <article class="slide" [class.on]="i() === 0" [attr.aria-hidden]="i() !== 0">
        <div class="slide-copy">
          <span class="hero-kicker">منصة شحن للتجار، الكويت والخليج</span>
          <h1>شحن متجرك،<br>من <span class="accent">شاشة واحدة.</span></h1>
          <p class="lead">شحنتي يربط متجرك بشركة الشحن: تنشئ الشحنة، تطبع البوليصة، وتتابع التوصيل من مكان واحد.</p>
          <div class="hero-cta">
            <a class="btn btn-ink" routerLink="/register">سجّل متجرك</a>
            <a class="hero-link" routerLink="/how-it-works">كيف يعمل ←</a>
          </div>
        </div>
        <div class="slide-art" aria-hidden="true">
          <div class="laptop">
            <span class="ctag t1">شركة شحن (أ)</span>
            <span class="ctag t2">شركة شحن (ب)</span>
            <span class="ctag t3">شركة شحن (ج)</span>
            <div class="lp-screen">
              <div class="lp-side"><i></i><i></i><i></i><i></i></div>
              <div class="lp-main">
                <div class="lp-stats"><b></b><b></b><b></b></div>
                <div class="lp-rows">
                  @for (r of [0,1,2,3,4]; track r) { <div class="lp-row" [style.--i]="r"><span></span><span></span><span></span><em></em></div> }
                </div>
              </div>
            </div>
            <div class="lp-base"></div>
            <div class="waybill lp-wb">
              <div class="wb-trk">MOCK00000038</div>
              <div class="wb-foot"><span class="barcode"></span><span class="stamp teal">جاهزة للطباعة</span></div>
            </div>
          </div>
        </div>
      </article>

      <article class="slide" [class.on]="i() === 1" [attr.aria-hidden]="i() !== 1">
        <div class="slide-copy">
          <span class="hero-kicker">التتبع</span>
          <h1>كل طرد له <span class="accent">رقم</span>،<br>وكل رقم له حالة.</h1>
          <p class="lead">رقم التتبع يصدر لحظة إنشاء الشحنة. تتابعه من لوحتك، وعميلك يتابعه من صفحة التتبع العامة بدون حساب.</p>
          <div class="hero-cta">
            <a class="btn btn-ink" routerLink="/track">تتبّع شحنة</a>
            <a class="hero-link" routerLink="/faq">أسئلة شائعة ←</a>
          </div>
        </div>
        <div class="slide-art" aria-hidden="true">
          <div class="timeline-card">
            <div class="tl-head"><span class="mono">MOCK00000038</span><span class="stamp teal">قيد النقل</span></div>
            <ol class="tl">
              <li class="done"><span class="d"></span><b>تم الإنشاء</b><small>البوليصة صدرت</small></li>
              <li class="done"><span class="d"></span><b>استلمتها شركة الشحن</b><small>من المتجر</small></li>
              <li class="now"><span class="d"></span><b>قيد النقل</b><small>في الطريق للمدينة</small></li>
              <li><span class="d"></span><b>خرجت للتوصيل</b></li>
              <li><span class="d"></span><b>تم التوصيل</b></li>
            </ol>
          </div>
        </div>
      </article>

      <article class="slide" [class.on]="i() === 2" [attr.aria-hidden]="i() !== 2">
        <div class="slide-copy">
          <span class="hero-kicker">الربط مع شركات الشحن</span>
          <h1>شركة الشحن <span class="accent">تتغير</span>،<br>وشاشتك تبقى نفسها.</h1>
          <p class="lead">لكل شركة محوّل ربط خاص بها داخل شحنتي. تضيف شركة جديدة، ولا يتغير شيء في طريقة عملك اليومية.</p>
          <div class="hero-cta">
            <a class="btn btn-ink" routerLink="/carriers">شركات الشحن</a>
            <a class="hero-link" routerLink="/contact">تواصل معنا ←</a>
          </div>
        </div>
        <div class="slide-art" aria-hidden="true">
          <div class="hub">
            <div class="hub-node you"><b>شحنتي</b><small>شاشة واحدة</small></div>
            <div class="hub-wires"><i></i><i></i><i></i></div>
            <div class="hub-col">
              <div class="hub-node live"><b>الشركة الأولى</b><small>قيد الإعداد</small></div>
              <div class="hub-node"><b>شركة قادمة</b><small>ضمن الخطة</small></div>
              <div class="hub-node"><b>شركة قادمة</b><small>ضمن الخطة</small></div>
            </div>
          </div>
        </div>
      </article>
    </div>
    </div>

    <div class="slider-bar">
      <div class="dots" role="tablist">
        @for (n of [0, 1, 2]; track n) {
          <button role="tab" class="dot-btn" [class.on]="i() === n" [attr.aria-selected]="i() === n"
                  [attr.aria-label]="'الشريحة ' + (n + 1)" (click)="go(n)">
            <span class="fill" [style.animationDuration.ms]="delay"></span>
          </button>
        }
      </div>
    </div>
  </section>`,
})
export class HeroSlider implements OnInit, OnDestroy {
  i = signal(0);
  paused = false;
  delay = 7000;
  private t?: ReturnType<typeof setInterval>;
  private reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

  ngOnInit() {
    if (this.reduce) return;
    this.t = setInterval(() => { if (!this.paused && !document.hidden) this.go(this.i() + 1); }, this.delay);
  }
  ngOnDestroy() { clearInterval(this.t); }
  go(n: number) { this.i.set(n % 3); }
}
