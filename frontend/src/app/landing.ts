import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
  <div class="landing">
    <section class="landing-hero">
      <div class="inner">
        <div>
          <span class="hero-eyebrow">منصة تجميع الشحن للتجار في الكويت والخليج</span>
          <h1>اشحن طرود متجرك <span class="accent">بضغطة واحدة</span></h1>
          <p class="lead">
            شحنتي تجمع شركات الشحن في لوحة عربية واحدة: أنشئ الشحنة، اطبع البوليصة،
            وتابع التوصيل — من مكان واحد وبدون تعقيد.
          </p>
          <div class="hero-cta">
            <a class="btn btn-primary" routerLink="/register">أنشئ حسابك مجاناً</a>
            <a class="btn btn-outline-light" routerLink="/login">تسجيل الدخول</a>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="hero-card">
            <div class="hc-head">
              <span class="hc-title">شحناتي</span>
              <span class="badge badge-teal">مباشر</span>
            </div>
            <div class="hero-row">
              <span><span class="who">سارة العتيبي</span><br><span class="city">مدينة الكويت</span></span>
              <span class="badge badge-teal">تم الإنشاء</span>
            </div>
            <div class="hero-row">
              <span><span class="who">محمد الرشيدي</span><br><span class="city">حولي</span></span>
              <span class="badge badge-blue">قيد النقل</span>
            </div>
            <div class="hero-row">
              <span><span class="who">نورة الفهد</span><br><span class="city">السالمية</span></span>
              <span class="badge badge-green">تم التوصيل</span>
            </div>
          </div>
          <div class="hero-card hero-card-2">
            <div class="hero-row">
              <span class="who">بوليصة SH-2026-041</span>
              <span class="badge badge-teal">جاهزة للطباعة</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="landing-section">
      <div class="section-head">
        <div class="kicker">لماذا شحنتي؟</div>
        <h2>كل ما يحتاجه متجرك للشحن</h2>
        <p>صُممت شحنتي لتريحك من متابعة شركات الشحن واحدة واحدة.</p>
      </div>
      <div class="features">
        <div class="feature">
          <div class="f-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"/><path d="M12 22V12m0 0 9-5m-9 5L3 7"/></svg>
          </div>
          <h3>شركات شحن في مكان واحد</h3>
          <p>اربط شركة الشحن مرة واحدة، وكل شحناتك تمر من نفس اللوحة تلقائياً.</p>
        </div>
        <div class="feature">
          <div class="f-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/></svg>
          </div>
          <h3>بوليصة جاهزة للطباعة</h3>
          <p>كل شحنة تولّد بوليصة بمقاس الطباعة الصحيح، تفتحها وتطبعها في ثوانٍ.</p>
        </div>
        <div class="feature">
          <div class="f-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 4v5"/><circle cx="15.5" cy="14.5" r="1.2" fill="currentColor"/></svg>
          </div>
          <h3>لوحة عربية بالكامل</h3>
          <p>واجهة عربية من اليمين لليسار، واضحة وسريعة، تشتغل من الجوال والكمبيوتر.</p>
        </div>
      </div>
    </section>

    <section class="landing-section">
      <div class="section-head">
        <div class="kicker">كيف تبدأ؟</div>
        <h2>ثلاث خطوات وتشحن أول طرد</h2>
      </div>
      <div class="steps">
        <div class="step"><div class="n">1</div><h3>سجّل متجرك</h3><p>حساب جديد بدقيقة واحدة: اسمك، متجرك، وجوالك.</p></div>
        <div class="step"><div class="n">2</div><h3>أنشئ الشحنة</h3><p>بيانات المستلم والوزن والمحتوى في نموذج واحد بسيط.</p></div>
        <div class="step"><div class="n">3</div><h3>اطبع البوليصة واشحن</h3><p>البوليصة تظهر فوراً برقم تتبع، وتتابع حالتها من لوحتك.</p></div>
      </div>
    </section>

    <section class="landing-section">
      <div class="landing-cta">
        <h2>جاهز تشحن أول طرد؟</h2>
        <p>سجّل الآن وابدأ الشحن لعملائك اليوم.</p>
        <a class="btn btn-primary" routerLink="/register" style="padding:14px 34px;font-size:16px">ابدأ مجاناً</a>
      </div>
    </section>

    <footer class="landing-footer">
      <span class="brand-name">شحنتي</span>
      <p>منصة تجميع الشحن للتجار — الكويت والخليج</p>
    </footer>
  </div>
  `,
})
export class Landing {}
