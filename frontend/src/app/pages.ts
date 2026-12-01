import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Validate } from './validate';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Api, Tracking, errorText } from './api';
import { Reveal } from './reveal';

/** Shared title block for public pages. */
@Component({
  selector: 'app-page-hero',
  template: `
    <header class="ph">
      <span class="hero-kicker">{{ kicker }}</span>
      <h1>{{ title }}</h1>
      <p class="lead"><ng-content /></p>
    </header>`,
  inputs: ['kicker', 'title'],
})
export class PageHero { kicker = ''; title = ''; }

@Component({
  imports: [RouterLink, Reveal, PageHero],
  template: `
  <div class="pub">
    <app-page-hero kicker="كيف يعمل" title="من التسجيل إلى التسليم، في خمس خطوات.">
      كل خطوة هنا موجودة فعلاً في المنصة اليوم. ما نعرضه ليس وعداً، بل ما تراه عند تسجيل الدخول.
    </app-page-hero>

    <section class="pub-sec">
      <ol class="steps">
        <li reveal><span class="n">01</span>
          <div><h3>تسجّل متجرك</h3>
          <p>اسمك واسم المتجر ورقم جوالك. بعدها تدخل لوحة التاجر، ويمكنك إضافة المدينة والعنوان لاحقاً.</p></div>
          <span class="tag">أنت</span></li>
        <li reveal><span class="n">02</span>
          <div><h3>الإدارة تربط شركة الشحن</h3>
          <p>مسؤول المنصة يسجّل بيانات شركة الشحن ويجري اختبار اتصال. إلى أن ينجح الاختبار لا تُنشأ شحنات، حتى لا تصدر بوليصة بلا شركة تستلمها.</p></div>
          <span class="tag">الإدارة</span></li>
        <li reveal><span class="n">03</span>
          <div><h3>تنشئ الشحنة</h3>
          <p>نموذج واحد قصير: اسم المستلم وجواله ومدينته وعنوانه، والوزن ووصف الطرد. نرسل البيانات إلى شركة الشحن، ويصلك رقم التتبع في اللحظة نفسها.</p></div>
          <span class="tag">أنت</span></li>
        <li reveal><span class="n">04</span>
          <div><h3>تطبع البوليصة</h3>
          <p>تفتح البوليصة من جدول الشحنات وتطبعها بمقاس الملصق. الباركود فيها مولَّد من رقم التتبع نفسه. إذا كانت الشركة تصدر بوليصتها الخاصة نستخدمها.</p></div>
          <span class="tag">أنت</span></li>
        <li reveal><span class="n">05</span>
          <div><h3>تتابع الشحنة</h3>
          <p>كل شحناتك في جدول واحد بحالتها. ويمكنك إعطاء عميلك رقم التتبع ليفتح <a routerLink="/track">صفحة التتبع</a> بدون حساب.</p></div>
          <span class="tag">أنت وعميلك</span></li>
      </ol>
    </section>

    <section class="pub-sec" reveal>
      <div class="sec"><span class="no">+</span><h2>خلف الشاشة</h2></div>
      <div class="two">
        <p>شحنتي لا تنقل الطرود. هي الطبقة التي تتحدث مع شركة الشحن نيابة عنك: تحوّل بيانات نموذجك إلى الصيغة التي تفهمها الشركة، وتأخذ منها رقم التتبع والبوليصة، وتعرضهما لك بالعربية.</p>
        <p>كل تاجر يرى شحناته فقط. صفحة التتبع العامة تعرض الحالة والمدينة ولا تعرض اسم المستلم ولا جواله ولا عنوانه.</p>
      </div>
    </section>

    <div class="pub-cta" reveal>
      <h2>هل أنت مستعد للتجربة؟</h2>
      <a class="btn btn-primary" routerLink="/register">سجّل متجرك</a>
    </div>
  </div>`,
})
export class HowItWorks {}

@Component({
  imports: [RouterLink, Reveal, PageHero],
  template: `
  <div class="pub">
    <app-page-hero kicker="شركات الشحن" title="شركة الشحن تتغير، وشاشتك تبقى نفسها.">
      لكل شركة شحن محوّل ربط خاص داخل شحنتي. هكذا نضيف شركة جديدة دون أن تتغير طريقتك في الشحن.
    </app-page-hero>

    <section class="pub-sec">
      <div class="sec"><span class="no">01</span><h2>وضع الربط اليوم</h2></div>
      <div class="ledger" reveal>
        <div class="lrow head"><span>الشركة</span><span>الربط</span><span>الحالة</span></div>
        <div class="lrow"><span><b>الشركة الأولى</b></span><span>محوّل تجريبي للاختبار، وبعده الربط الحقيقي بعد فتح حساب API لدى الشركة المختارة</span><span><i class="stamp teal">قيد الإعداد</i></span></div>
        <div class="lrow"><span><b>شركتان إضافيتان</b></span><span>المرحلة الثالثة من الخطة</span><span><i class="stamp muted">قادمة</i></span></div>
        <div class="lrow"><span><b>مقارنة الأسعار بين الشركات</b></span><span>المرحلة الرابعة من الخطة</span><span><i class="stamp muted">قادمة</i></span></div>
      </div>
      <p class="note" reveal>لم نعلن أسماء شركات بعد، لأن الربط الحقيقي لا يبدأ إلا بعد اعتماد الشركة وحساب الربط. نكتب الاسم هنا حين يصبح الربط فعّالاً.</p>
    </section>

    <section class="pub-sec" reveal>
      <div class="sec"><span class="no">02</span><h2>كيف يتم الربط</h2></div>
      <div class="route">
        <div class="stop"><span class="no">01</span><h3>حساب API</h3><p>الشركة تعطينا بيانات الربط التجريبية ثم الحقيقية.</p></div>
        <div class="stop"><span class="no">02</span><h3>محوّل خاص</h3><p>نكتب محوّلاً يترجم بيانات الشحنة إلى صيغة الشركة ويقرأ ردّها.</p></div>
        <div class="stop"><span class="no">03</span><h3>اختبار اتصال</h3><p>الإدارة تختبر الاتصال من لوحتها. لا تفعيل بدون اختبار ناجح.</p></div>
      </div>
      <p class="note">بيانات الاعتماد تُحفظ مشفّرة في الخادم ولا تظهر في الواجهة بعد حفظها.</p>
    </section>

    <section class="pub-sec" reveal>
      <div class="sec"><span class="no">03</span><h2>أنت شركة شحن؟</h2></div>
      <div class="two">
        <p>إذا كانت لديك واجهة برمجية (API) وتريد أن تصل إلى التجار من خلال شحنتي، راسلنا واذكر نوع الربط المتاح لديك.</p>
        <p><a class="btn btn-ink" routerLink="/contact" [queryParams]="{ topic: 'carrier' }">راسلنا كشركة شحن</a></p>
      </div>
    </section>
  </div>`,
})
export class Carriers {}

@Component({
  imports: [RouterLink, Reveal, PageHero],
  template: `
  <div class="pub">
    <app-page-hero kicker="من نحن" title="نبني أداة شحن يستعملها التاجر كل يوم.">
      شحنتي منصة تجمع شركات الشحن في شاشة واحدة، مصممة بالعربية من أول سطر للتاجر في الكويت والخليج.
    </app-page-hero>

    <section class="pub-sec">
      <div class="sec"><span class="no">01</span><h2>ما هي شحنتي</h2></div>
      <div class="two" reveal>
        <p>شحنتي منصة تجمع التاجر وشركة الشحن في شاشة واحدة. تسجّل متجرك، تنشئ الشحنة، تطبع البوليصة، وتتابع التوصيل برقم تتبع واحد، كل ذلك بالعربية ومن اليمين إلى اليسار.</p>
        <p>تعمل المنصة اليوم مع شركة شحن تجريبية لإثبات الدورة كاملة، وهي مبنية على طبقة ربط (محوّل لكل شركة) حتى تُضاف الشركات الحقيقية دون تغيير في طريقة عمل التاجر.</p>
      </div>
    </section>

    <section class="pub-sec">
      <div class="sec"><span class="no">02</span><h2>المشكلة التي نحلّها</h2></div>
      <div class="two" reveal>
        <p>التاجر الصغير يشحن اليوم بين الاتصال بالشركة، والجداول، والرسائل. كل شحنة تأخذ وقتاً أطول من اللازم، وكل شركة لها طريقتها وشاشتها.</p>
        <p>شحنتي تجمع ذلك في مكان واحد: تدخل بيانات المستلم مرة واحدة، فتصدر البوليصة ويظهر رقم التتبع وتبقى الحالة أمامك.</p>
      </div>
    </section>

    <section class="pub-sec">
      <div class="sec"><span class="no">03</span><h2>لمن صُممت</h2></div>
      <div class="spec-list">
        <div class="spec-row" reveal><span class="no">/01</span><div><h3>التاجر</h3><p>يسجّل متجره، ينشئ شحناته، يطبع البوليصة ويتابع الحالة من لوحته. وعميله يتابع شحنته من صفحة التتبع العامة بدون حساب.</p></div><span class="mark"></span></div>
        <div class="spec-row" reveal><span class="no">/02</span><div><h3>شركة الشحن</h3><p>تُربط بالمنصة عبر واجهتها البرمجية (API) من خلال محوّل خاص بها، فتصلها شحنات التجار بنفس الصيغة دائماً.</p></div><span class="mark"></span></div>
        <div class="spec-row" reveal><span class="no">/03</span><div><h3>مدير المنصة</h3><p>يسجّل شركة الشحن ومفتاح الربط، ويختبر الاتصال قبل اعتمادها، من شاشة إدارة مخصصة.</p></div><span class="mark"></span></div>
      </div>
    </section>

    <section class="pub-sec">
      <div class="sec"><span class="no">04</span><h2>كيف تعمل</h2></div>
      <div class="spec-list">
        <div class="spec-row" reveal><span class="no">/01</span><div><h3>سجّل متجرك</h3><p>حساب بالبريد وكلمة المرور مع بيانات المتجر.</p></div><span class="mark"></span></div>
        <div class="spec-row" reveal><span class="no">/02</span><div><h3>أنشئ الشحنة</h3><p>بيانات المستلم والعنوان والوزن ووصف المحتوى، مرة واحدة.</p></div><span class="mark"></span></div>
        <div class="spec-row" reveal><span class="no">/03</span><div><h3>اطبع البوليصة</h3><p>بوليصة جاهزة للطباعة على ورق 100×150 مم، مع رقم التتبع.</p></div><span class="mark"></span></div>
        <div class="spec-row" reveal><span class="no">/04</span><div><h3>تابع التوصيل</h3><p>رقم التتبع يعمل في صفحة عامة، وحالة الشحنة تظهر لك ولعميلك.</p></div><span class="mark"></span></div>
      </div>
    </section>

    <section class="pub-sec">
      <div class="sec"><span class="no">05</span><h2>المتاح اليوم</h2></div>
      <div class="two" reveal>
        <p>تسجيل التاجر وبيانات المتجر، إنشاء الشحنة يدوياً، البوليصة المطبوعة، صفحة التتبع العامة، وشاشة الإدارة لتسجيل شركة شحن واختبار الاتصال بها.</p>
        <p>ما عدا ذلك مكتوب في خريطة الطريق أدناه على أنه قادم، ولا نعرضه كأنه جاهز.</p>
      </div>
    </section>

    <section class="pub-sec">
      <div class="sec"><span class="no">06</span><h2>الرؤية</h2></div>
      <div class="two" reveal>
        <p>أن تكون شحنتي الطبقة الواحدة بين التاجر وكل شركات الشحن في الكويت والخليج: تضيف شركة جديدة، ولا يتغير شيء في عمل التاجر اليومي.</p>
        <p>نسلّم قطعة تعمل قبل أن نبدأ التالية. الخطة عشر مراحل، وكل مرحلة نسخة تعمل ويمكن اعتمادها قبل الانتقال لما بعدها.</p>
      </div>
    </section>

    <section class="pub-sec">
      <div class="sec"><span class="no">07</span><h2>خريطة الطريق</h2></div>
      <div class="ledger" reveal>
        <div class="lrow head"><span>المرحلة</span><span>ما تتضمنه</span><span>الحالة</span></div>
        @for (m of roadmap; track m.n) {
          <div class="lrow"><span><b class="mono">{{ m.n }}</b></span><span>{{ m.t }}</span>
            <span><i class="stamp" [class.teal]="m.done" [class.muted]="!m.done">{{ m.done ? 'منفّذة' : 'قادمة' }}</i></span></div>
        }
      </div>
      <p class="note">الترتيب هو ترتيب الخطة المعتمدة. لا نضع مواعيد لأن كل مرحلة تُعتمد قبل التي بعدها.</p>
    </section>

    <div class="pub-cta" reveal>
      <h2>هل لديك سؤال عن الخطة؟</h2>
      <a class="btn btn-primary" routerLink="/contact">تواصل معنا</a>
    </div>
  </div>`,
})
export class About {
  roadmap = [
    { n: '01', t: 'النواة التشغيلية: تسجيل التاجر، ربط شركة، إنشاء شحنة وبوليصة', done: true },
    { n: '02', t: 'قائمة الشحنات والتتبع وإدارة التجار', done: false },
    { n: '03', t: 'شركات شحن إضافية وتحديثات الحالة التلقائية', done: false },
    { n: '04', t: 'مقارنة الأسعار والشحن الجماعي', done: false },
    { n: '05', t: 'ربط المتاجر الإلكترونية', done: false },
    { n: '06', t: 'الإشعارات وصفحة التتبع', done: false },
    { n: '07', t: 'الدفع عند الاستلام والمحفظة', done: false },
    { n: '08', t: 'المرتجعات والمطالبات والتقارير', done: false },
    { n: '09', t: 'الصلاحيات والفوترة والامتثال', done: false },
    { n: '10', t: 'الإطلاق والتوسع الخليجي', done: false },
  ];
}

@Component({
  imports: [RouterLink, Reveal, PageHero],
  template: `
  <div class="pub">
    <app-page-hero kicker="الأسئلة الشائعة" title="أجوبة مباشرة.">
      إذا لم تجد سؤالك هنا، اكتب لنا من صفحة <a routerLink="/contact">التواصل</a>.
    </app-page-hero>
    <section class="pub-sec">
      <div class="faq">
        @for (q of faqs; track q.q; let i = $index) {
          <details reveal [open]="i === 0">
            <summary><span class="no mono">{{ pad(i + 1) }}</span><span>{{ q.q }}</span><span class="plus" aria-hidden="true"></span></summary>
            <p>{{ q.a }}</p>
          </details>
        }
      </div>
    </section>
  </div>`,
})
export class Faq {
  pad(n: number) { return String(n).padStart(2, '0'); }
  faqs = [
    { q: 'ما هي شحنتي؟', a: 'منصة للتجار تجمع الشحن في شاشة واحدة: تنشئ الشحنة، تطبع البوليصة، وتتابع الحالة، بدل التعامل مع كل شركة على حدة.' },
    { q: 'كم تكلفة الخدمة؟', a: 'لا يوجد تسعير معلن حالياً. أي رسوم ستُعلن بوضوح هنا قبل أن تُطبَّق. للاستفسار اكتب لنا من صفحة التواصل.' },
    { q: 'مع أي شركة شحن تعملون؟', a: 'الربط الحقيقي مع الشركة الأولى قيد الإعداد، والشركات الإضافية ضمن مراحل الخطة. نكتب الأسماء في صفحة شركات الشحن حين يصبح الربط شغالاً.' },
    { q: 'لماذا لا أستطيع إنشاء شحنة؟', a: 'الشحنات لا تُنشأ إلا بعد أن تربط الإدارة شركة شحن وينجح اختبار الاتصال معها. إذا ظهرت لك رسالة بهذا المعنى، فالشركة لم تُفعَّل بعد.' },
    { q: 'كيف أطبع البوليصة؟', a: 'من جدول الشحنات اضغط على «طباعة البوليصة» أمام الشحنة. تفتح في صفحة جديدة بمقاس الملصق، وتطبعها من المتصفح.' },
    { q: 'هل يستطيع عميلي تتبع شحنته؟', a: 'نعم. يدخل رقم التتبع في صفحة التتبع بدون حساب، ويرى الحالة والمدينة فقط. لا يظهر اسم المستلم ولا جواله ولا عنوانه.' },
    { q: 'هل يرى تجار آخرون شحناتي؟', a: 'لا. كل تاجر يرى شحناته فقط.' },
    { q: 'هل تعملون خارج الكويت؟', a: 'الهدف هو الخليج، والإطلاق الخليجي هو المرحلة الأخيرة في الخطة. البداية من الكويت.' },
  ];
}

@Component({
  imports: [Validate, FormsModule, RouterLink, Reveal, PageHero],
  template: `
  <div class="pub">
    <app-page-hero kicker="تواصل معنا" title="اكتب لنا.">
      للتجار الذين يريدون البدء، ولشركات الشحن التي تريد الربط، ولأي ملاحظة على المنصة.
    </app-page-hero>
    <section class="pub-sec contact-grid">
      @if (sent()) {
        <div class="sent" reveal>
          <span class="stamp teal big">وصلت رسالتك</span>
          <p>سجّلنا رسالتك. سنرد على وسيلة التواصل التي كتبتها.</p>
          <button class="btn btn-ghost" (click)="sent.set(false)">رسالة أخرى</button>
        </div>
      } @else {
        <form class="panel cform" (ngSubmit)="submit()" reveal>
          <label for="c-name">الاسم</label>
          <input id="c-name" name="name" [(ngModel)]="f.name" required maxlength="120" autocomplete="name">
          <label for="c-contact">البريد أو رقم الجوال</label>
          <input id="c-contact" name="contact" [(ngModel)]="f.contact" required maxlength="190" dir="ltr" style="text-align:end" autocomplete="email">
          <label for="c-topic">الموضوع</label>
          <select id="c-topic" name="topic" [(ngModel)]="f.topic">
            <option value="merchant">أريد أن أبدأ كتاجر</option>
            <option value="carrier">أنا شركة شحن وأريد الربط</option>
            <option value="support">مشكلة أو ملاحظة</option>
            <option value="general">موضوع آخر</option>
          </select>
          <label for="c-msg">الرسالة</label>
          <textarea id="c-msg" name="message" [(ngModel)]="f.message" required minlength="10" maxlength="2000" rows="6"></textarea>
          @if (error()) { <div class="alert err"><span>{{ error() }}</span></div> }
          <div class="form-actions">
            <button class="btn btn-ink" [disabled]="busy()">
              @if (busy()) { <span class="btn-spinner"></span> جارٍ الإرسال... } @else { إرسال }
            </button>
          </div>
        </form>
      }
      <aside class="aside" reveal="120">
        <h3>قبل أن تكتب</h3>
        <ul>
          <li>تبحث عن شحنة؟ <a routerLink="/track">صفحة التتبع</a> أسرع.</li>
          <li>أسئلة عن الخدمة؟ <a routerLink="/faq">الأسئلة الشائعة</a> تجيب عن أغلبها.</li>
          <li>شركة شحن؟ اذكر نوع الواجهة البرمجية المتاحة لديك.</li>
        </ul>
      </aside>
    </section>
  </div>`,
})
export class Contact implements OnInit {
  private api = inject(Api);
  private route = inject(ActivatedRoute);
  f = { name: '', contact: '', topic: 'merchant', message: '' };
  busy = signal(false);
  sent = signal(false);
  error = signal('');

  ngOnInit() {
    const t = this.route.snapshot.queryParamMap.get('topic');
    if (t && ['merchant', 'carrier', 'support', 'general'].includes(t)) this.f.topic = t;
  }

  async submit() {
    this.error.set('');
    if (this.f.message.trim().length < 10) { this.error.set('اكتب رسالة أوضح قليلاً (10 أحرف على الأقل).'); return; }
    this.busy.set(true);
    try {
      await this.api.sendContact({ ...this.f });
      this.sent.set(true);
      this.f = { name: '', contact: '', topic: 'merchant', message: '' };
    } catch (e) { this.error.set(errorText(e)); }
    finally { this.busy.set(false); }
  }
}

const STAGES: { key: string; label: string; note: string }[] = [
  { key: 'created', label: 'تم الإنشاء', note: 'سُجّلت الشحنة وجُهزت بوليصتها للطباعة' },
  { key: 'in_transit', label: 'قيد النقل', note: 'الشحنة عند شركة الشحن في الطريق' },
  { key: 'out_for_delivery', label: 'خرجت للتوصيل', note: 'المندوب في طريقه للمستلم' },
  { key: 'delivered', label: 'تم التوصيل', note: 'سُلّمت للمستلم' },
];

@Component({
  imports: [Validate, FormsModule, RouterLink, DatePipe, PageHero],
  template: `
  <div class="pub">
    <app-page-hero kicker="تتبّع شحنة" title="أين شحنتي؟">
      أدخل رقم التتبع الذي أعطاك إياه المتجر. لا تحتاج حساباً.
    </app-page-hero>
    <section class="pub-sec">
      <form class="track-form" (ngSubmit)="search()">
        <input name="n" [(ngModel)]="num" dir="ltr" placeholder="MOCK00000041" aria-label="رقم التتبع" autocomplete="off" required>
        <button class="btn btn-ink" [disabled]="busy()">
          @if (busy()) { <span class="btn-spinner"></span> } @else { تتبّع }
        </button>
      </form>

      @if (miss()) {
        <div class="alert err"><span>لم نجد شحنة بهذا الرقم. تأكد من الرقم كما ورد من المتجر.</span></div>
      }
      @if (error()) { <div class="alert err"><span>{{ error() }}</span></div> }

      @if (t(); as r) {
        <div class="result">
          <div class="r-head">
            <div><small>رقم التتبع</small><b class="mono">{{ r.tracking_number }}</b></div>
            <div><small>المدينة</small><b>{{ r.recipient_city }}</b></div>
            <div><small>آخر تحديث</small><b>{{ r.updated_at | date: 'd MMM y' }}</b></div>
          </div>
          <ol class="tl big">
            @for (s of stages; track s.key; let i = $index) {
              <li [class.done]="i < idx()" [class.now]="i === idx()">
                <span class="d"></span><b>{{ s.label }}</b><small>{{ s.note }}</small>
              </li>
            }
          </ol>
        </div>
      } @else if (!miss() && !busy()) {
        <p class="note">الرقم يظهر على بوليصة الشحنة، وتجده في رسالة المتجر.</p>
      }
      <p class="note">أنت تاجر؟ <a routerLink="/login">ادخل إلى لوحتك</a> لمتابعة كل شحناتك.</p>
    </section>
  </div>`,
})
export class Track implements OnInit {
  private api = inject(Api);
  private route = inject(ActivatedRoute);
  stages = STAGES;
  num = '';
  busy = signal(false);
  miss = signal(false);
  error = signal('');
  t = signal<Tracking | null>(null);
  idx = () => Math.max(0, STAGES.findIndex(s => s.key === this.t()?.status));

  ngOnInit() {
    const n = this.route.snapshot.queryParamMap.get('n');
    if (n) { this.num = n; this.search(); }
  }

  async search() {
    if (!this.num.trim()) return;
    this.busy.set(true); this.miss.set(false); this.error.set(''); this.t.set(null);
    try { this.t.set(await this.api.track(this.num)); }
    catch (e) {
      if ((e as { status?: number }).status === 404) this.miss.set(true);
      else this.error.set(errorText(e));
    } finally { this.busy.set(false); }
  }
}
