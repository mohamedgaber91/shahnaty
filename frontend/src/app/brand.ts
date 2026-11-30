import { Component, input } from '@angular/core';

/** شحنتي mark: a taped parcel, drawn in line art on an ink tile. */
@Component({
  selector: 'app-logo',
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <rect width="44" height="44" rx="11" fill="#10263f" />
      <path d="M22 10.5 32.5 16v12L22 33.5 11.5 28V16L22 10.5Z"
            stroke="#2ec4b3" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M11.5 16 22 21.5 32.5 16" stroke="#2ec4b3" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M22 21.5v12" stroke="#2ec4b3" stroke-width="2.2" stroke-linejoin="round" />
      <path d="M17.6 13.2l4.4 2.2v12.1h-2.6v-10Z" fill="#f7f5f0" opacity=".92" />
    </svg>
  `,
})
export class Logo {
  size = input(32);
}
