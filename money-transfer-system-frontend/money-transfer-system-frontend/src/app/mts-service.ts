import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Account } from './account';
import { TransactionLog } from './transaction-log';
import { TransferResponse } from './transfer-response';
import { TransferRequest } from './transfer-request';


@Injectable({
  providedIn: 'root',
})
export class MtsService {
  ACTURL = "http://localhost:8484/api/v1";
  constructor(private http : HttpClient){}

  getAccounts()
  {
    return this.http.get<Account[]>(this.ACTURL+'/accounts');
  }
  // get account by id
  getAccount(id: number)
  {
    return this.http.get<Account>(this.ACTURL+`/accounts/${id}`);
  }
  getBalance(id: number)
  {
    return this.http.get<number>(this.ACTURL+`/accounts/${id}/balance`);
  }
  getAccountList()
  {
    return this.http.get<Account[]>(this.ACTURL+'/accounts');
  }
  getTransactions(id: number){
    return this.http.get<TransactionLog[]>(this.ACTURL+`/accounts/${id}/transactions`)
  }
  postTransfer(request: TransferRequest): Observable<TransferResponse> 
  { 
    return this.http.post<TransferResponse>(this.ACTURL + '/transfers', request); 
  }
}
