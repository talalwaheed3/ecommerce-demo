import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';

export const authAdminGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const router: Router = inject(Router);
  const loggedInUser = localStorage.getItem('loggedInUser');
  const parsedLoggin = loggedInUser ? JSON.parse(loggedInUser) : '';
  console.log('here in admin guard')
  if (!parsedLoggin) {
    router.navigate(['auth/login'])
    return false
  }
  return parsedLoggin.role === 'admin';
};
