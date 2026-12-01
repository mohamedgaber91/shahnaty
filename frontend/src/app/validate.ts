import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

type Ctl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9\u0660-\u0669][0-9\u0660-\u0669\s-]{5,17}[0-9\u0660-\u0669]$/;
const PHONE_IDS = ['phone', 'rp', 'ph'];

function check(el: Ctl): string {
  const v = (el.value ?? '').trim();
  if (!v) return el.required ? (el.name === 'n' && el.closest('.track-form') ? 'أدخل رقم التتبع' : 'مطلوب') : '';
  const id = el.id;
  if (el instanceof HTMLInputElement && el.type === 'email' && !EMAIL.test(v)) return 'صيغة البريد الإلكتروني غير صحيحة';
  if (PHONE_IDS.includes(id) && !PHONE.test(v)) return 'رقم الجوال غير صحيح';
  if (id === 'c-contact' && !EMAIL.test(v) && !PHONE.test(v)) return 'أدخل بريداً إلكترونياً أو رقم جوال صحيحاً';
  if (el instanceof HTMLInputElement && el.type === 'number') {
    const n = Number(v);
    if (!isFinite(n)) return 'أدخل رقماً صحيحاً';
    const min = el.min !== '' ? Number(el.min) : null;
    if (min !== null && min > 0 && n < min) return id === 'w' ? 'يجب أن يكون الوزن أكبر من صفر' : 'يجب أن تكون القيمة أكبر من صفر';
  }
  const ml = el.getAttribute('minlength');
  if (ml && v.length < Number(ml)) return `يجب ألا يقل عن ${ml} أحرف`;
  return '';
}

/** Blocks submit and shows a red message under each invalid field. Applies to every <form>. */
@Directive({ selector: 'form' })
export class Validate implements OnInit, OnDestroy {
  private form = inject<ElementRef<HTMLFormElement>>(ElementRef).nativeElement;
  private onSubmit = (e: Event) => {
    let first: Ctl | null = null;
    for (const el of Array.from(this.form.querySelectorAll<Ctl>('input, textarea, select'))) {
      if (el instanceof HTMLInputElement && ['hidden', 'checkbox', 'radio', 'button', 'submit'].includes(el.type)) continue;
      const msg = check(el);
      this.show(el, msg);
      if (msg && !first) first = el;
    }
    if (first) {
      e.preventDefault(); e.stopImmediatePropagation();
      first.focus({ preventScroll: false });
    }
  };
  private onInput = (e: Event) => {
    const el = e.target as Ctl;
    if (el?.classList?.contains('invalid')) this.show(el, check(el));
  };
  ngOnInit() {
    this.form.setAttribute('novalidate', '');
    this.form.addEventListener('submit', this.onSubmit, true);
    this.form.addEventListener('input', this.onInput);
    this.form.addEventListener('change', this.onInput);
  }
  ngOnDestroy() {
    this.form.removeEventListener('submit', this.onSubmit, true);
    this.form.removeEventListener('input', this.onInput);
    this.form.removeEventListener('change', this.onInput);
  }
  private show(el: Ctl, msg: string) {
    const host = el.parentElement!;
    let note = el.nextElementSibling?.classList.contains('field-err') ? (el.nextElementSibling as HTMLElement) : null;
    el.classList.toggle('invalid', !!msg);
    if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (!msg) { note?.remove(); return; }
    if (!note) { note = document.createElement('div'); note.className = 'field-err'; note.setAttribute('role', 'alert'); el.insertAdjacentElement('afterend', note); }
    note.textContent = msg;
    void host;
  }
}
