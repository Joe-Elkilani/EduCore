import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserRole } from '../../interfaces/user/user';
import { Auth } from '../../services/auth/auth';

export const roleGuard =
  (allowed: readonly UserRole[]): CanActivateFn =>
  () => {
    const auth = inject(Auth);
    const router = inject(Router);
    return auth.hasRole(allowed) ? true : router.createUrlTree(['/welcome']);
  };
