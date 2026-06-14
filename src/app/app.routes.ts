import { Routes } from '@angular/router';
import { FIRM } from './data/firm';

const firm = FIRM.shortName;

export const routes: Routes = [
  {
    path: '',
    title: `${FIRM.name} — ${FIRM.tagline}`,
    loadComponent: () => import('./pages/home-page').then((m) => m.HomePage),
  },
  {
    path: 'practice-areas',
    title: `Practice Areas — ${firm}`,
    loadComponent: () =>
      import('./pages/practice-areas-page').then((m) => m.PracticeAreasPage),
  },
  {
    path: 'about',
    title: `About — ${firm}`,
    loadComponent: () => import('./pages/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'team',
    title: `Our Team — ${firm}`,
    loadComponent: () => import('./pages/team-page').then((m) => m.TeamPage),
  },
  {
    path: 'contact',
    title: `Contact — ${firm}`,
    loadComponent: () =>
      import('./pages/contact-page').then((m) => m.ContactPage),
  },
  { path: '**', redirectTo: '' },
];
