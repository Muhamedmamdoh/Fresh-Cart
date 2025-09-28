import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) {}

  register(data: any): Observable<any> {
    return this.http.post(environment.baseUrl + '/auth/signup', data);
  }
  login(data: any): Observable<any> {
    return this.http.post(environment.baseUrl + '/auth/signin', data);
  }

  forgetPassword(data: any): Observable<any> {
    return this.http.post(environment.baseUrl + '/auth/forgotPasswords', data);
  }

  setToken(token: string) {
    if (typeof localStorage != 'undefined') {
      return localStorage.setItem('token', token);
    }
  }

  getToken(): string | null {
    if (typeof localStorage != 'undefined') {
      return localStorage.getItem('token');
    } else {
      return null;
    }
  }

  isLoggedIn() {
    return !!this.getToken();
  }
}
