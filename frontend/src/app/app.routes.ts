import { inject } from '@angular/core';
import { CanActivateFn, Router, Routes } from '@angular/router';
import { Api } from './api';

const role = (r: 'merchant' | 'admin'): CanActivateFn => () => {
  const api = inject(Api), router = inject(Router);
  const u = api.user();
  if (!u) return router.parseUrl('/login');
  return u.role === r ? true : router.parseUrl(u.role === 'admin' ? '/admin' : '/');
};

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./login').then(m => m.Login) },
  { path: 'register', loadComponent: () => import('./register').then(m => m.Register) },
  { path: 'admin', canActivate: [role('admin')], loadComponent: () => import('./admin').then(m => m.Admin) },
  { path: '', pathMatch: 'full', canActivate: [role('merchant')], loadComponent: () => import('./dashboard').then(m => m.Dashboard) },
  { path: '**', redirectTo: '' },
];
