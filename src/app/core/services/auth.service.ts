import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap, catchError, of, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { NotificationService } from '../../core/services/notification.service';

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken?: string;
  refreshToken?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private notify = inject(NotificationService);

  // Signal holding the active user profile
  private currentUserSignal = signal<User | null>(null);
  
  // Exposed state
  currentUser = this.currentUserSignal.asReadonly();
  
  constructor() {
    this.hydrate();
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return localStorage.getItem('access_token');
  }

  login(username: string, password: string): Observable<User> {
    return this.http.post<User>(`${environment.apiUrl}/auth/login`, {
      username,
      password
    }).pipe(
      tap((response) => {
        if (response.accessToken) {
           localStorage.setItem('access_token', response.accessToken);
           if (response.refreshToken) {
             localStorage.setItem('refresh_token', response.refreshToken);
           }
           this.currentUserSignal.set(response);
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('access_token');
    this.currentUserSignal.set(null);
    this.notify.info('Logged out', 'You have been signed out.');
    this.router.navigate(['/login']);
  }

  // Reloads user data on fresh browser load if token exists
  private hydrate() {
    const token = this.getToken();
    if (token) {
       this.http.get<User>(`${environment.apiUrl}/auth/me`).subscribe({
         next: (user) => {
           this.currentUserSignal.set(user);
         },
         error: () => {
           this.logout();
         }
       });
    }
  }
}
