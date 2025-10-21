import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { authGuard } from '../../core/guards/auth-guard';
import { authloginguardGuard } from '../../core/guards/authloginguard-guard';

const routes: Routes = [
  { path: 'login', component: Login, canActivate: [authloginguardGuard] },
  { path: 'signup', component: Signup ,canActivate: [authloginguardGuard]}
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule { }
