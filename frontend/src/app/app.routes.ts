import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { Api } from './api';

const home = (u: { role: string } | null) => (!u ? '/login' : u.role === 'admin' ? '/admin' : '/dashboard');

const role = (r: 'merchant' | 'admin'): CanActivateFn => () => {
  const api = inject(Api), router = inject(Router);
  const u = api.user();
  if (!u) return router.parseUrl('/login');
  return u.role === r ? true : router.parseUrl(home(u));
};

/** Landing page: signed-in users go straight to their dashboard. */
const guestOnly: CanActivateFn = () => {
  const api = inject(Api), router = inject(Router);
  const u = api.user();
  return u ? router.parseUrl(home(u)) : true;
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', canActivate: [guestOnly], loadComponent: () => import('./landing').then(m => m.Landing) },
  { path: 'login', canActivate: [guestOnly], loadComponent: () => import('./login').then(m => m.Login) },
  { path: 'register', canActivate: [guestOnly], loadComponent: () => import('./register').then(m => m.Register) },
  { path: 'admin', canActivate: [role('admin')], loadComponent: () => import('./admin').then(m => m.Admin) },
  { path: 'dashboard', canActivate: [role('merchant')], loadComponent: () => import('./dashboard').then(m => m.Dashboard) },
  { path: 'how-it-works', loadComponent: () => import('./pages').then(m => m.HowItWorks) },
  { path: 'carriers', loadComponent: () => import('./pages').then(m => m.Carriers) },
  { path: 'about', loadComponent: () => import('./pages').then(m => m.About) },
  { path: 'faq', loadComponent: () => import('./pages').then(m => m.Faq) },
  { path: 'contact', loadComponent: () => import('./pages').then(m => m.Contact) },
  { path: 'track', loadComponent: () => import('./pages').then(m => m.Track) },
  { path: '**', redirectTo: '' },
];
