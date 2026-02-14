import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Account } from './mts-acc-interface';
import { TransactionLog } from './transaction-log';

@Injectable({
  providedIn: 'root',
})
export class AccountService {

  EMPURL= "http://localhost:8181/api/v1/accounts";

  constructor(private http : HttpClient){}

  getAllAccounts(){
    return this.http.get<Account[]>(this.EMPURL+ '/getAllAccounts');
  }
  getAccount(id: number){
    return this.http.get<Account>(this.EMPURL + `/${id}`);
  }

  getBalance(id: number){
    return this.http.get<number>(this.EMPURL + `/${id}`+'/balance');
  }

  getTransactions(id:number){
    return this.http.get<TransactionLog[]>(this.EMPURL + `/${id}/transactions`);
  }
  
}
