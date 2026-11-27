import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export function roleGuard(expectedRole: 'PATIENT' | 'DOCTOR'): CanActivateFn {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const user = authService.getUser();

    if (!user) {
      return router.createUrlTree(['/login']);
    }
    if (user.role === expectedRole) {
      return true;
    }
    return router.createUrlTree([
      user.role === 'DOCTOR' ? '/doctor-dashboard' : '/patient-dashboard'
    ]);
  };
}
