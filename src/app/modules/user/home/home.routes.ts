import { Routes } from '@angular/router';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'allorders',
    pathMatch: 'full',
  },
  {
    path: 'allorders',
    loadComponent: () =>
      import('./pages/home/home.component').then((c) => c.HomeComponent),
  },
];
