import { Routes } from '@angular/router';
import { authGuard, ownerGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path:'',         loadComponent:()=>import('./pages/home/home.component').then(m=>m.HomeComponent) },
  { path:'cakes',    loadComponent:()=>import('./pages/cakes/cakes.component').then(m=>m.CakesComponent) },
  { path:'cakes/:id',loadComponent:()=>import('./pages/cake-detail/cake-detail.component').then(m=>m.CakeDetailComponent) },
{ 
  path:'cart',
  loadComponent:()=>import('./pages/cart/cart.component').then(m=>m.CartComponent)
},  { path:'login',    loadComponent:()=>import('./pages/login/login.component').then(m=>m.LoginComponent), canActivate:[guestGuard] },
  { path:'register', loadComponent:()=>import('./pages/register/register.component').then(m=>m.RegisterComponent), canActivate:[guestGuard] },
  { path:'orders',   loadComponent:()=>import('./pages/buyer-dashboard/buyer-dashboard.component').then(m=>m.BuyerDashboardComponent), canActivate:[authGuard] },
  { path:'owner',    loadComponent:()=>import('./pages/owner-dashboard/owner-dashboard.component').then(m=>m.OwnerDashboardComponent), canActivate:[ownerGuard] },
  { path:'**', redirectTo:'' }
];
