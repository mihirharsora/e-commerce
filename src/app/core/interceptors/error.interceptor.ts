import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // If 401 and it's not a login attempt, auto-logout
      if (error.status === 401 && !req.url.includes('/auth/login')) {
        authService.logout();
      }
      
      // In a real app we'd trigger a global toast message here
      console.error('HTTP Error caught by Interceptor:', error);
      
      return throwError(() => error);
    })
  );
};
