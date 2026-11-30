import { Component, input } from '@angular/core';

/** شحنتي logo mark: a cube parcel inside a rounded tile. */
@Component({
  selector: 'app-logo',
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="shahnaty-g" x1="0" y1="0" x2="44" y2="44">
          <stop offset="0" stop-color="#12b5a5" />
          <stop offset="1" stop-color="#0d9688" />
        </linearGradient>
      </defs>
      <rect width="44" height="44" rx="12" fill="url(#shahnaty-g)" />
      <path d="M22 9.5 33 15.75v12.5L22 34.5 11 28.25v-12.5L22 9.5Z"
            stroke="#fff" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M22 9.5V22m0 0 11-6.25M22 22 11 15.75"
            stroke="#fff" stroke-width="2.4" stroke-linejoin="round" />
      <path d="M27.5 12.4 16.5 18.6" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-linecap="round" />
    </svg>
  `,
})
export class Logo {
  size = input(34);
}
