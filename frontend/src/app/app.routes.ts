import { Routes } from '@angular/router';
import { Shell } from './layout/shell/shell/shell';
import { roleGuard } from './core/guards/role/role-guard';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        canActivate: [roleGuard(['center_owner'])],
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'teachers',
        canActivate: [roleGuard(['center_owner'])],
        loadComponent: () => import('./features/teachers/teachers').then((m) => m.Teachers),
      },
      {
        path: 'welcome',
        loadComponent: () => import('./features/welcome/welcome').then((m) => m.Welcome),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
