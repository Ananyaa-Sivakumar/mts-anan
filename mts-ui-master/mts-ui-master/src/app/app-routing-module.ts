import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GetAccountComponent } from './get-account-component/get-account-component';
import { GetAllAccounts } from './get-all-accounts/get-all-accounts';
import { GetBalanceComponent } from './get-balance-component/get-balance-component';
import { GetTransactionsComponent } from './get-transactions-component/get-transactions-component';
import { DashboardComponent } from './dashboard-component/dashboard-component';

const routes: Routes = [
  {
    path: 'getAllAccounts',
    component: GetAllAccounts
  },

  {path: 'getAccount',
    component: GetAccountComponent
  },
  {
    path: 'getBalance/:id',
    component: DashboardComponent
  },
  {path: 'getTransactions/:id',
    component: GetTransactionsComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
