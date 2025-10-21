import { HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { AuthService } from '../../services/auth-service';
import { inject } from '@angular/core'; // Import inject

export const authInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService); // Use inject to get the AuthService instance

  const token = auth.getToken(); // Access the service instance directly
  if (token) {
    const cloned = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(cloned); // Use next as a function (HttpHandlerFn)
  }
  return next(req); // Use next as a function (HttpHandlerFn)
};