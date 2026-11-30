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
    this.io = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) { this.el.classList.add('in'); this.io?.disconnect(); }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    this.io.observe(this.el);
  }

  ngOnDestroy() { this.io?.disconnect(); }
}
