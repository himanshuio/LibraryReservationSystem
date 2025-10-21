import { CanActivateFn, Router, UrlTree } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';

export const authloginguardGuard: CanActivateFn = (route, state): boolean | UrlTree => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.hasToken()) {
    // Already logged in → redirect to book list
    return router.parseUrl('/books');
  }
  return true; // allow access to login/signup
};