import { Routes } from '@angular/router';

import { isAuthGuard } from './core/guards/is-auth.guard';
import { isLoggedInGuard } from './core/guards/is-logged-in.guard';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./modules/user/users.routes').then((c) => c.USERS_ROUTES),
    canActivate: [isAuthGuard],
  },
  {
    path: '',
    loadChildren: () =>
      import('./modules/auth/auth.routes').then((c) => c.AUTH_ROUTES),
    canActivate: [isLoggedInGuard],
  },

  {
    path: '**',
    loadComponent: () =>
      import('./shared/components/not-found/not-found.component').then(
        (c) => c.NotFoundComponent,
      ),
  },
];
