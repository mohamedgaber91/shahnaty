import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { describe, it, expect, beforeEach } from 'vitest';
import { Api, errorText } from './api';

describe('errorText', () => {
  it('joins validation messages', () => {
    expect(errorText({ error: { errors: { email: ['a'], phone: ['b'] } } })).toBe('a b');
  });
  it('falls back to a generic message', () => {
    expect(errorText({})).toContain('حدث خطأ');
  });
});

describe('Api', () => {
  let api: Api; let http: HttpTestingController;
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    api = TestBed.inject(Api); http = TestBed.inject(HttpTestingController);
  });

  it('stores the token and user on login', async () => {
    const p = api.login('a@x.test', 'password');
    const req = http.expectOne('/api/login');
    expect(req.request.method).toBe('POST');
    req.flush({ token: 't1', user: { id: 1, name: 'A', email: 'a@x.test', role: 'merchant', profile: null } });
    await p;
    expect(api.token).toBe('t1');
    expect(api.user()?.role).toBe('merchant');
  });

  it('sends the bearer token when creating a shipment', async () => {
    localStorage.setItem('shahnaty_token', 'tok');
    const p = api.createShipment({ recipient_name: 'x' });
    const req = http.expectOne('/api/shipments');
    expect(req.request.headers.get('Authorization')).toBe('Bearer tok');
    req.flush({ id: 1 });
    await p;
  });

  it('clears the session on logout', async () => {
    localStorage.setItem('shahnaty_token', 'tok');
    const p = api.logout();
    http.expectOne('/api/logout').flush(null);
    await p;
    expect(api.token).toBeNull();
    expect(api.user()).toBeNull();
  });
});
