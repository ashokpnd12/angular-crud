import { Routes } from '@angular/router';
import { List } from './features/panditji/list/list';

export const routes: Routes = [
    {
    path: '',
    redirectTo: 'panditji',
    pathMatch: 'full'
  },
  {
    path: 'panditji',
    component: List
  }
];
