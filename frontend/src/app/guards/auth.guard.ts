import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const a=inject(AuthService),r=inject(Router);
  if(!a.isLoggedIn()){r.navigate(['/login']);return false;}
  return true;
};
export const ownerGuard: CanActivateFn = () => {
  const a=inject(AuthService),r=inject(Router);
  if(!a.isOwner()){r.navigate([a.isLoggedIn()?'/':'login']);return false;}
  return true;
};
export const guestGuard: CanActivateFn = () => {
  const a=inject(AuthService),r=inject(Router);
  if(a.isLoggedIn()){r.navigate([a.isOwner()?'/owner':'/']);return false;}
  return true;
};
