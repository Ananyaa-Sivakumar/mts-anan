import { ChangeDetectorRef, Component } from '@angular/core';
import { TransactionLog } from '../transaction-log';
import { MtsService } from '../mts-service';

@Component({
  selector: 'app-gettransactions',
  standalone: false,
  templateUrl: './gettransactions.html',
  styleUrl: './gettransactions.css',
})

export class Gettransactions {
 
  id!: number;
  transaction: TransactionLog[] = [];
 
  filter: 'all' | 'sent' | 'received' = 'all';
 
  constructor(private service: MtsService) {}
 
  getTransactions() {
    this.service.getTransactions(this.id).subscribe(
      (data: TransactionLog[]) => {
        this.transaction = data;
    });
  }
 
  setFilter(type: 'all' | 'sent' | 'received') {
    this.filter = type;
  }
 
  get filteredTransactions() {
 
    if (this.filter === 'sent') {
      return this.transaction.filter(
        tx => tx.fromAccountid === this.id
      );
    }
 
    if (this.filter === 'received') {
      return this.transaction.filter(
        tx => tx.toAccountid === this.id
      );
    }
 
    return this.transaction;
  }
 
}