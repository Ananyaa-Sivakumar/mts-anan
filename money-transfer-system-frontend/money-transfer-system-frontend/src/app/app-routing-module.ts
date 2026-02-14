import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetAccountComponent } from './get-account-component/get-account-component';
import { Getallaccounts } from './getallaccounts/getallaccounts';
import { Getbalancecomponent } from './getbalancecomponent/getbalancecomponent';
import { Gettransactions } from './gettransactions/gettransactions';
import { Dashboard } from './dashboard/dashboard';
import { Posttransaction } from './posttransaction/posttransaction';
import { LoginComponent } from './login-component/login-component';

const routes: Routes = [
  { path: '',           redirectTo: 'login', pathMatch: 'full' },
  { path: 'login',      component: LoginComponent },
  { path: 'dashboard',  component: Dashboard },
  { path: 'getAccount', component: Getallaccounts },
  { path: 'profile',    component: GetAccountComponent },
  { path: 'balance',    component: Getbalancecomponent },
  { path: 'transactions', component: Gettransactions },
  { path: 'transfer',   component: Posttransaction },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }