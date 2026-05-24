import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
      import('./features/contacts/contacts.routes').then((m) => m.CONTACTS_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
