import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeroSlider } from './slider';
import { Reveal } from './reveal';

@Component({
  imports: [RouterLink, HeroSlider, Reveal],
  template: `
  <div class="landing">
    <app-hero-slider />

    <div class="ticker" aria-hidden="true">
      <div class="tape">
        @for (i of [0, 1]; track i) {
          <span>SH-2026-041 <b>خرج للتوصيل</b> · حولي</span>
          <span>SH-2026-040 <b>تم التوصيل</b> · السالمية</span>
          <span>SH-2026-039 <b>قيد النقل</b> · الجهراء</span>
          <span>SH-2026-038 <b>تم الإنشاء</b> · مدينة الكويت</span>
          <span>SH-2026-037 <b>تم التوصيل</b> · الفروانية</span>
          <span>SH-2026-036 <b>خرج للتوصيل</b> · الأحمدي</span>
        }
      </div>
    </div>

    <section class="landing-section" reveal>
      <div class="sec"><span class="no">01</span><h2>ماذا تقدّم لك شحنتي؟</h2></div>
      <div class="spec-list">
        <div class="spec-row" [reveal]="80">
          <span class="no">/01</span>
          <div><h3>بوليصة بنقرة واحدة</h3><p>كل شحنة تولّد بوليصتها بمقاس الطباعة الصحيح. تفتحها وتطبعها وتلصقها.</p></div>
          <span class="mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/><path d="M9 17h6" stroke-dasharray="2 2"/></svg>
          </span>
        </div>
        <div class="spec-row" [reveal]="80">
          <span class="no">/02</span>
          <div><h3>رقم تتبع من أول لحظة</h3><p>لا حاجة لانتظار رسالة من أحد. تُنشأ الشحنة ويظهر رقم تتبعها في الشاشة نفسها.</p></div>
          <span class="mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
          </span>
        </div>
        <div class="spec-row" [reveal]="80">
          <span class="no">/03</span>
          <div><h3>عربية من البداية</h3><p>الواجهة مبنية بالعربية منذ يومها الأول: الاتجاه والخط والأرقام، وليست ترجمة فوق قالب جاهز.</p></div>
          <span class="mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 6c0 6 3.5 9.5 8 11M4 6h8"/><path d="M12 6V4"/><path d="M14 20c1.5-3 4-5 6-5.5"/></svg>
          </span>
        </div>
      </div>
    </section>

    <section class="landing-section" reveal>
      <div class="sec"><span class="no">02</span><h2>كيف تبدأ؟</h2></div>
      <div class="route">
        <div class="stop"><span class="no">01</span><h3>سجّل متجرك</h3><p>اسمك واسم المتجر ورقم جوالك. تنتهي في دقيقة واحدة.</p></div>
        <div class="stop"><span class="no">02</span><h3>أضف الشحنة</h3><p>بيانات المستلم والوزن في نموذج واحد قصير.</p></div>
        <div class="stop"><span class="no">03</span><h3>اطبع واشحن</h3><p>تظهر شحنتك في جدولك، وتطبع بوليصتها من هناك ويبدأ التتبع.</p></div>
      </div>
    </section>

    <section class="landing-section" reveal>
      <div class="sec"><span class="no">03</span><h2>اعرف أكثر</h2></div>
      <div class="more-grid">
        <a routerLink="/how-it-works"><span class="no">/01</span><b>كيف يعمل</b><small>من التسجيل إلى التسليم، خطوة بخطوة</small><i class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></a>
        <a routerLink="/carriers"><span class="no">/02</span><b>شركات الشحن</b><small>كيف نربط الشركات ومتى تُضاف</small><i class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></a>
        <a routerLink="/track"><span class="no">/03</span><b>تتبّع شحنة</b><small>أدخل رقم التتبع لتعرف حالة الشحنة</small><i class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></a>
        <a routerLink="/about"><span class="no">/04</span><b>من نحن</b><small>الفكرة وخريطة الطريق</small><i class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></a>
        <a routerLink="/faq"><span class="no">/05</span><b>الأسئلة الشائعة</b><small>أجوبة مباشرة على أكثر ما يُسأل</small><i class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></a>
        <a routerLink="/contact"><span class="no">/06</span><b>تواصل معنا</b><small>للتجار وشركات الشحن</small><i class="go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg></i></a>
      </div>
    </section>

    <div class="landing-cta" reveal>
      <div class="cta-block">
        <div>
          <h2>أول شحنة لك أقرب مما تتوقع</h2>
          <p>سجّل متجرك، وأنشئ أول شحنة وأطبع بوليصتها في دقائق.</p>
        </div>
        <a class="btn btn-primary" routerLink="/register">ابدأ الآن</a>
      </div>
    </div>

  </div>
  `,
})
export class Landing {}
