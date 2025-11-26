import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
} from '@angular/router';

export const authClientGuard: CanActivateFn = (
  route: ActivatedRouteSnapshot,
  state: RouterStateSnapshot
) => {
  const router: Router = inject(Router);
  const loggedInUser = localStorage.getItem('loggedInUser');
  const parsedLoggin = loggedInUser ? JSON.parse(loggedInUser) : '';
  console.log('here in client guard')
  if (!parsedLoggin) {
    router.navigate(['auth/login'])
    return false
  }
  if(parsedLoggin.role === 'client'){
    return true
  }else{
    router.navigate(['admin'])
    return false
  }
};
