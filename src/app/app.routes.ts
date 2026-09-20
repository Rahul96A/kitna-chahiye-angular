import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'calculator',
    loadComponent: () => import('./calculator/calculator.component').then(m => m.CalculatorComponent)
  },
  {
    path: 'methodology',
    loadComponent: () => import('./methodology/methodology.component').then(m => m.MethodologyComponent)
  },
  { path: '**', redirectTo: '' }
];