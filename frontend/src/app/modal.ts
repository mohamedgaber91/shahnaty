import { Component, ElementRef, HostListener, OnDestroy, OnInit, inject, input, output } from '@angular/core';

/** Dialog: centered on desktop, bottom sheet on mobile. Close with X, backdrop click or Esc. */
@Component({
  selector: 'app-modal',
  template: `
  <div class="modal-back" (mousedown)="backdrop($event)">
    <div class="modal-box" role="dialog" aria-modal="true" [attr.aria-label]="heading()">
      <div class="modal-head">
        <h3>{{ heading() }}</h3>
        <button type="button" class="modal-x" aria-label="إغلاق" (click)="closed.emit()">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="modal-body"><ng-content /></div>
    </div>
  </div>`,
})
export class Modal implements OnInit, OnDestroy {
  heading = input.required<string>();
  closed = output<void>();
  private el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  // Mounted on <body> so no transformed ancestor can break position: fixed.
  ngOnInit() { document.body.appendChild(this.el); document.body.style.overflow = 'hidden'; }
  ngOnDestroy() { document.body.style.overflow = ''; this.el.remove(); }
  @HostListener('document:keydown.escape') esc() { this.closed.emit(); }
  backdrop(e: MouseEvent) { if (e.target === e.currentTarget) this.closed.emit(); }
}
