import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Booklist } from './booklist/booklist';
import { Addbook } from './addbook/addbook';
import { editbook } from './editbook/editbook';
import { authGuard } from '../../core/guards/auth-guard';
const routes: Routes = [
  { path: '', component: Booklist }, // accessible to everyone
  { path: 'add', component: Addbook, canActivate: [authGuard], data: { role: 'Admin' } },
  { path: 'edit/:id', component: editbook, canActivate: [authGuard], data: { role: 'Admin' } },
  // { path: 'my-reservations', component: MyReservationsComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BooksRoutingModule { }
