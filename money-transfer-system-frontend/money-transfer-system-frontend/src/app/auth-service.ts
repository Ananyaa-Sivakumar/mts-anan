import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  SESSION_KEY: string = 'auth_user';
  username: string = '';
  password: string = '';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  private isBrowser(): boolean {
    return isPlatformBrowser(this.platformId);
  }

  authenticate(username: string, password: string) {
    return this.http.get(`http://localhost:8484/auth`, {
      headers: {
        authorization: 'Basic ' + window.btoa(username + ':' + password)
      }
    }).pipe(map(() => {
      this.username = username;
      this.password = password;
      if (this.isBrowser()) {
        sessionStorage.setItem(this.SESSION_KEY, username);
      }
    }));
  }

  logout() {
    if (this.isBrowser()) {
      sessionStorage.removeItem(this.SESSION_KEY);
    }
    this.username = '';
    this.password = '';
  }

  isUserLoggedin(): boolean {
    if (!this.isBrowser()) return false;  
    return sessionStorage.getItem(this.SESSION_KEY) !== null;
  }

  getLoggedinUser(): string {
    if (!this.isBrowser()) return '';
    return sessionStorage.getItem(this.SESSION_KEY) ?? '';
  }
}