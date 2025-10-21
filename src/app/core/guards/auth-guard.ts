import { CanActivateFn, Router, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';

export const authGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
): boolean | UrlTree => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const expectedRole = route.data['role']; // optional, for role-based
  const isLoggedIn = authService.hasToken(); // implement in your auth service
  const userRole = authService.getUserRole();

  if (!isLoggedIn) {
    // Not logged in → redirect to login
    return router.parseUrl('/login');
  }

  if (expectedRole && userRole !== expectedRole) {
    // Logged in but role mismatch → redirect to unauthorized page or home
    return router.parseUrl('/');
  }

  return true;
};