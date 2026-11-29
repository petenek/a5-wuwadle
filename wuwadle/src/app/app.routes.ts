import { Routes } from '@angular/router';
import { Daily } from './pages/daily/daily';
import { Unlimited } from './pages/unlimited/unlimited';
import { Chests } from './pages/chests/chests';
import { Stats } from './pages/stats/stats';

export const routes: Routes = [
  { path: '', redirectTo: 'daily', pathMatch: 'full' },
  { path: 'daily', component: Daily },
  { path: 'unlimited', component: Unlimited },
  { path: 'chests', component: Chests },
  { path: 'stats', component: Stats },
];