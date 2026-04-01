import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  },
  {
    path: 'auth',
    children: [
      // Placeholder for lazy-loaded or direct components
    ]
  },
  {
    path: 'admin',
    children: [
      // Placeholder
    ]
  },
  {
    path: 'customer',
    children: [
      // Placeholder
    ]
  },
  {
    path: 'officer',
    children: [
      // Placeholder
    ]
  }
];
