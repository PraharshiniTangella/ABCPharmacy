import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/medicines/medicine-list/medicine-list')
        .then(m => m.MedicineListComponent)
  },
  {
    path: 'add',
    loadComponent: () =>
      import('./features/medicines/medicine-form/medicine-form')
        .then(m => m.MedicineFormComponent)
  }
];
