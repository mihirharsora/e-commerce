import { Routes } from '@angular/router';
import { MainLayoutComponent } from './core/layout/main-layout.component';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', loadComponent: () => import('./features/catalog/home/home.component').then(c => c.HomeComponent) },
      { path: 'products', loadComponent: () => import('./features/catalog/product-list/product-list.component').then(c => c.ProductListComponent) },
      { path: 'products/:id', loadComponent: () => import('./features/product-details/product-detail/product-detail.component').then(c => c.ProductDetailComponent) },
      { path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(c => c.CartComponent) },
      { path: 'checkout', canActivate: [authGuard], loadComponent: () => import('./features/checkout/checkout/checkout.component').then(c => c.CheckoutComponent) },
      { path: 'login', canActivate: [guestGuard], loadComponent: () => import('./features/auth/login.component').then(c => c.LoginComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];
