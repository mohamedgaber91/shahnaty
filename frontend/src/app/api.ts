import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Profile { store_name: string; phone: string; city?: string | null; address?: string | null }
export interface User { id: number; name: string; email: string; role: 'merchant' | 'admin'; profile: Profile | null }
export interface Shipment {
  id: number; reference: string; tracking_number: string; recipient_name: string; recipient_phone: string;
  recipient_city: string; recipient_address: string; weight_kg: number; description?: string; status: string; created_at: string;
}
export interface Overview {
  stats: { stores: number; shipments: number; delivered: number; active: number; created: number; cancelled: number };
  stores: { id: number; store_name: string; owner: string; city: string; shipments: number; delivered: number; last_at: string | null }[];
  recent: { tracking_number: string; store: string; recipient_city: string; carrier: string; status: string; created_at: string }[];
}
export interface Tracking { tracking_number: string; status: string; recipient_city: string; created_at: string; updated_at: string }
export interface Carrier { id: number; name: string; driver: string; is_active: boolean; last_test_ok: boolean; last_tested_at: string | null; has_credentials: boolean }

const TOKEN_KEY = 'shahnaty_token';

@Injectable({ providedIn: 'root' })
export class Api {
  private http = inject(HttpClient);
  readonly user = signal<User | null>(null);

  get token() { return localStorage.getItem(TOKEN_KEY); }

  async restore() {
    if (!this.token) return;
    try { this.user.set(await firstValueFrom(this.http.get<User>('/api/me', this.auth()))); }
    catch { localStorage.removeItem(TOKEN_KEY); this.user.set(null); }
  }

  private auth() { return { headers: { Authorization: `Bearer ${this.token}`, Accept: 'application/json' } }; }
  private open(r: { token: string; user: User }) { localStorage.setItem(TOKEN_KEY, r.token); this.user.set(r.user); return r.user; }

  async login(email: string, password: string) {
    return this.open(await firstValueFrom(this.http.post<{ token: string; user: User }>('/api/login', { email, password })));
  }
  async register(body: Record<string, string>) {
    return this.open(await firstValueFrom(this.http.post<{ token: string; user: User }>('/api/register', body)));
  }
  async logout() {
    try { await firstValueFrom(this.http.post('/api/logout', {}, this.auth())); } catch { /* ignore */ }
    localStorage.removeItem(TOKEN_KEY); this.user.set(null);
  }
  async saveProfile(p: Profile) { this.user.set(await firstValueFrom(this.http.put<User>('/api/profile', p, this.auth()))); }
  shipments() { return firstValueFrom(this.http.get<Shipment[]>('/api/shipments', this.auth())); }
  createShipment(b: Record<string, unknown>) { return firstValueFrom(this.http.post<Shipment>('/api/shipments', b, this.auth())); }
  async labelHtml(id: number) {
    return firstValueFrom(this.http.get(`/api/shipments/${id}/label`, { ...this.auth(), responseType: 'text' }));
  }
  carrier() { return firstValueFrom(this.http.get<{ carrier: Carrier | null; drivers: string[] }>('/api/admin/carrier', this.auth())); }
  async carriers(): Promise<{ carriers: Carrier[]; drivers: string[] }> {
    try { return await firstValueFrom(this.http.get<{ carriers: Carrier[]; drivers: string[] }>('/api/admin/carriers', this.auth())); }
    catch { const r = await this.carrier(); return { carriers: r.carrier ? [r.carrier] : [], drivers: r.drivers }; }
  }
  async addCarrier(b: Record<string, string>): Promise<Carrier> {
    try { return (await firstValueFrom(this.http.post<{ carrier: Carrier }>('/api/admin/carriers', b, this.auth()))).carrier; }
    catch (e) { if ((e as { status?: number }).status !== 404) throw e; return (await this.saveCarrier(b)).carrier; }
  }
  async testCarrierById(id: number): Promise<Carrier> {
    try { return (await firstValueFrom(this.http.post<{ ok: boolean; carrier: Carrier }>(`/api/admin/carriers/${id}/test`, {}, this.auth()))).carrier; }
    catch (e) { if ((e as { status?: number }).status !== 404) throw e; return (await this.testCarrier()).carrier; }
  }
  saveCarrier(b: Record<string, string>) { return firstValueFrom(this.http.put<{ carrier: Carrier }>('/api/admin/carrier', b, this.auth())); }
  overview() { return firstValueFrom(this.http.get<Overview>('/api/admin/overview', this.auth())); }
  track(n: string) { return firstValueFrom(this.http.get<Tracking>(`/api/track/${encodeURIComponent(n.trim())}`)); }
  sendContact(b: Record<string, string>) { return firstValueFrom(this.http.post<{ ok: boolean }>('/api/contact', b)); }
  testCarrier() { return firstValueFrom(this.http.post<{ ok: boolean; carrier: Carrier }>('/api/admin/carrier/test', {}, this.auth())); }
}

/** Known English API messages translated to Arabic. */
const KNOWN_ERRORS: Record<string, string> = {
  'These credentials do not match our records.': 'بيانات الدخول غير صحيحة.',
  'Unauthenticated.': 'انتهت الجلسة، سجّل الدخول من جديد.',
};

export function errorText(e: unknown): string {
  const err = (e as { error?: { message?: string; errors?: Record<string, string[]> } })?.error;
  if (err?.errors) return Object.values(err.errors).flat().map(m => KNOWN_ERRORS[m] ?? m).join(' ');
  const msg = err?.message;
  if (!msg) return 'حدث خطأ، حاول مرة أخرى.';
  if (KNOWN_ERRORS[msg]) return KNOWN_ERRORS[msg];
  // Hide raw English server messages behind a clear Arabic fallback.
  if (!/[\u0600-\u06FF]/.test(msg)) return 'حدث خطأ غير متوقع، حاول مرة أخرى.';
  return msg;
}
