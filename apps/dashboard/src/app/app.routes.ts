import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'todo',
    loadChildren: () => import('todo/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'login',
    loadChildren: () => import('login/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: '',
    redirectTo: 'todo',
    pathMatch: 'full',
  },
];
