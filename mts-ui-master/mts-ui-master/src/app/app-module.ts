import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { LoginComponent } from './login-component/login-component';
import { DashboardComponent } from './dashboard-component/dashboard-component';
import { TransferComponent } from './transfer-component/transfer-component';
import { HistoryComponent } from './history-component/history-component';
import { FormsModule } from '@angular/forms';
import { GetAccountComponent } from './get-account-component/get-account-component';
import { GetAllAccounts } from './get-all-accounts/get-all-accounts';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { GetBalanceComponent } from './get-balance-component/get-balance-component';
import { GetTransactionsComponent } from './get-transactions-component/get-transactions-component';

@NgModule({
  declarations: [
    App,
    LoginComponent,
    DashboardComponent,
    TransferComponent,
    HistoryComponent,
    GetAccountComponent,
    GetAllAccounts,
    GetBalanceComponent,
    GetTransactionsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch())
  ],
  bootstrap: [App]
})
export class AppModule { }
