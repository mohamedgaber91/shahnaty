import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Api } from './api';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <header class="top">
      <h1 class="brand">شحنتي</h1>
      @if (api.user(); as u) {
        <div>{{ u.profile?.store_name ?? u.name }}
          <button (click)="logout()">خروج</button></div>
      }
    </header>
    <router-outlet />
  `,
})
export class App {
  api = inject(Api);
  private router = inject(Router);
  async logout() { await this.api.logout(); this.router.navigateByUrl('/login'); }
}
