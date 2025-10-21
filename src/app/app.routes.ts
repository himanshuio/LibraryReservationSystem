import { Routes } from '@angular/router';
import { Login } from './features/auth/login/login';
import { Signup } from './features/auth/signup/signup';
import { Booklist } from './features/books/booklist/booklist';

export const routes: Routes = [
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth-routing-module').then((m) => m.AuthRoutingModule),
  },
  {
    path: 'books',
    loadChildren: () =>
      import('./features/books/books-routing-module').then((m) => m.BooksRoutingModule),
  },
  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },
  { path: '**', redirectTo: 'auth/login' },
  { path: 'signup', component: Signup },
];
