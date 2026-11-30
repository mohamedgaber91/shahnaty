import { Directive, ElementRef, OnDestroy, OnInit, PLATFORM_ID, inject, input } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

/** Fades an element up once when it scrolls into view. Skipped for reduced-motion users. */
@Directive({
  selector: '[reveal]',
  host: { class: 'rv' },
})
export class Reveal implements OnInit, OnDestroy {
  delay = input<number | string>(0, { alias: 'reveal' });
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private io?: IntersectionObserver;
  private browser = isPlatformBrowser(inject(PLATFORM_ID));

  ngOnInit() {
    const still = !this.browser || !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still) { this.el.classList.add('in'); return; }
    const d = Number(this.delay()) || 0;
    if (d) this.el.style.transitionDelay = `${d}ms`;
    const show = () => { this.el.classList.add('in'); this.stop(); };
    const check = () => { const r = this.el.getBoundingClientRect(); if (r.top < innerHeight - 20 && r.bottom > 0) show(); };
    this.check = check;
    this.el.classList.add('pre');
    this.io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) show(); }, { threshold: 0, rootMargin: '0px 0px -20px 0px' });
    this.io.observe(this.el);
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    // Safety net: never leave content hidden.
    this.timer = setTimeout(show, 3500);
    setTimeout(check, 50);
  }

  private check?: () => void;
  private timer?: ReturnType<typeof setTimeout>;
  private stop() {
    this.io?.disconnect();
    clearTimeout(this.timer);
    if (this.check) { removeEventListener('scroll', this.check); removeEventListener('resize', this.check); }
  }

  ngOnDestroy() { this.stop(); }
}
