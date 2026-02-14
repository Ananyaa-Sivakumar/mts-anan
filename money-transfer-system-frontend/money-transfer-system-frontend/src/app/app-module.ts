import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { GetAccountComponent } from './get-account-component/get-account-component';
import { Getallaccounts } from './getallaccounts/getallaccounts';
import { Getbalancecomponent } from './getbalancecomponent/getbalancecomponent';
import { FormsModule } from '@angular/forms';
import { HTTP_INTERCEPTORS, HttpClient, HttpClientModule, provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { HttpinterceptorService } from './httpinterceptor-service';
import { Gettransactions } from './gettransactions/gettransactions';
import { Dashboard } from './dashboard/dashboard';
import { Posttransaction } from './posttransaction/posttransaction';
import { LoginComponent } from './login-component/login-component';

@NgModule({
  declarations: [
    App,
    GetAccountComponent,
    Getallaccounts,
    Getbalancecomponent,
    Gettransactions,
    Dashboard,
    Posttransaction,
  LoginComponent  ],
  imports: [
    FormsModule,
    BrowserModule,
    AppRoutingModule,
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: HttpinterceptorService,
      multi: true,         
    },
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), withInterceptorsFromDi())
  ],
  bootstrap: [App]
})
export class AppModule { }
