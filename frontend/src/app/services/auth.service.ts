import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { User, AuthResponse } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private API = environment.apiUrl;
  private _user  = signal<User|null>(this.loadUser());
  private _token = signal<string|null>(localStorage.getItem('cs_token'));

  user      = this._user.asReadonly();
  token     = this._token.asReadonly();
  isLoggedIn = computed(() => !!this._token());
  isOwner    = computed(() => this._user()?.role === 'owner');
  isBuyer    = computed(() => this._user()?.role === 'buyer');

  constructor(private http: HttpClient, private router: Router) {}

  private loadUser(): User|null {
    try { const u = localStorage.getItem('cs_user'); return u ? JSON.parse(u) : null; }
    catch { return null; }
  }

  login(email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.API}/login.php`, {email, password})
      .pipe(tap(r => this.save(r)));
  }
  register(name: string, email: string, password: string) {
    return this.http.post<AuthResponse>(`${this.API}/register.php`, {name, email, password})
      .pipe(tap(r => this.save(r)));
  }
  logout() {
    localStorage.removeItem('cs_token'); localStorage.removeItem('cs_user');
    this._token.set(null); this._user.set(null);
    this.router.navigate(['/login']);
  }
  getToken() { return this._token(); }
  private save(r: AuthResponse) {
    localStorage.setItem('cs_token', r.token);
    localStorage.setItem('cs_user', JSON.stringify(r.user));
    this._token.set(r.token); this._user.set(r.user);
  }
}
