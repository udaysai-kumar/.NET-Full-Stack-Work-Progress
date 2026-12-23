import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home.component').then((module) => module.HomeComponent),
  },
  {
    path: 'apply',
    loadComponent: () => import('./components/job-application-form/job-application-form.component').then((module) => module.JobApplicationFormComponent),
  },
  {
    path: 'applications',
    loadComponent: () =>
      import('./components/application-list/application-list.component').then((module) => module.ApplicationListComponent),
  },
  {
    path: 'applications/:id',
    loadComponent: () => import('./components/application-details/application-details.component').then((module) => module.ApplicationDetailsComponent),
  },
  { path: '**', redirectTo: 'home' },
];
