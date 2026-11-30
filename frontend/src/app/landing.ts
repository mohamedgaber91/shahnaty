import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
  <div class="landing">
    <section class="landing-hero">
      <div>
        <span class="hero-kicker">منصة شحن للتجار — الكويت والخليج</span>
        <h1>شحن متجرك،<br>من <span class="accent">شاشة واحدة.</span></h1>
        <p class="lead">
          شحنتي يربط متجرك بشركات الشحن: تنشئ الشحنة، تطبع البوليصة،
          وتتابع التوصيل. بلا إيميلات، بلا جداول، بلا انتظار على الخط.
        </p>
        <div class="hero-cta">
          <a class="btn btn-ink" routerLink="/register">سجّل متجرك</a>
          <a class="hero-link" routerLink="/login">عندك حساب؟ دخول ←</a>
        </div>
        <div class="hero-facts">
          <span><b>بوليصة</b> خلال ثوانٍ من الإنشاء</span>
          <span><b>رقم تتبع</b> فوري لكل طرد</span>
          <span><b>تسجيل</b> مجاني</span>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="waybill">
          <div class="wb-head">
            <span class="wb-brand">شحنتي</span>
            <span class="mono" style="font-size:11px;color:var(--ink-3)">SH-2026-041</span>
          </div>
          <div class="wb-trk">MOCK00000041</div>
          <div class="wb-row"><span class="k">إلى</span><span>سارة العتيبي — مدينة الكويت</span></div>
          <div class="wb-row"><span class="k">من</span><span>متجر اللؤلؤة</span></div>
          <div class="wb-row"><span class="k">الوزن</span><span class="mono">0.50 kg</span></div>
          <div class="wb-foot">
            <span class="barcode"></span>
            <span class="stamp teal">جاهزة للطباعة</span>
          </div>
        </div>
        <div class="track-card">
          <span class="track-step done"><span class="dot"></span>تم الإنشاء</span>
          <span class="track-line"></span>
          <span class="track-step done"><span class="dot"></span>قيد النقل</span>
          <span class="track-line"></span>
          <span class="track-step"><span class="dot"></span>تم التوصيل</span>
        </div>
      </div>
    </section>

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

    <section class="landing-section">
      <div class="sec"><span class="no">01</span><h2>وش يقدم لك؟</h2></div>
      <div class="spec-list">
        <div class="spec-row">
          <span class="no">/01</span>
          <div><h3>بوليصة بضغطة</h3><p>كل شحنة تولّد بوليصتها بمقاس الطباعة الصحيح. تفتح، تطبع، تلصق.</p></div>
          <span class="mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/><path d="M9 17h6" stroke-dasharray="2 2"/></svg>
          </span>
        </div>
        <div class="spec-row">
          <span class="no">/02</span>
          <div><h3>رقم تتبع من أول لحظة</h3><p>ما تنتظر رسالة من أحد. الشحنة تنشأ ورقم تتبعها جاهز في نفس الشاشة.</p></div>
          <span class="mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>
          </span>
        </div>
        <div class="spec-row">
          <span class="no">/03</span>
          <div><h3>عربي من البداية</h3><p>الواجهة مبنية عربي من يومها الأول — اتجاه، خط، وأرقام — مش ترجمة فوق قالب.</p></div>
          <span class="mark">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 6c0 6 3.5 9.5 8 11M4 6h8"/><path d="M12 6V4"/><path d="M14 20c1.5-3 4-5 6-5.5"/></svg>
          </span>
        </div>
      </div>
    </section>

    <section class="landing-section">
      <div class="sec"><span class="no">02</span><h2>كيف تبدأ؟</h2></div>
      <div class="route">
        <div class="stop"><span class="no">01</span><h3>سجّل متجرك</h3><p>اسمك، اسم المتجر، جوالك. دقيقة واحدة وتخلص.</p></div>
        <div class="stop"><span class="no">02</span><h3>أضف الشحنة</h3><p>بيانات المستلم والوزن في نموذج واحد قصير.</p></div>
        <div class="stop"><span class="no">03</span><h3>اطبع واشحن</h3><p>البوليصة تظهر فوراً، والتتبع يبدأ من لوحتك.</p></div>
      </div>
    </section>

    <div class="landing-cta">
      <div class="cta-block">
        <div>
          <h2>أول شحنة لك أقرب مما تتوقع</h2>
          <p>التسجيل مجاني، والبوليصة الأولى على بعد دقيقتين.</p>
        </div>
        <a class="btn btn-primary" routerLink="/register">ابدأ الآن</a>
      </div>
    </div>

    <footer class="landing-footer">
      <span class="brand-name">شحنتي</span>
      <p>منصة تجميع الشحن للتجار — الكويت والخليج</p>
    </footer>
  </div>
  `,
})
export class Landing {}
