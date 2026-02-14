import { ChangeDetectorRef, Component } from '@angular/core';
import { TransactionLog } from '../transaction-log';
import { AccountService } from '../account-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-get-transactions-component',
  standalone: false,
  templateUrl: './get-transactions-component.html',
  styleUrl: './get-transactions-component.css',
})
export class GetTransactionsComponent {
  trans: TransactionLog[] = [];
  constructor(private serv: AccountService, private cd:ChangeDetectorRef, private activatedRoute : ActivatedRoute){}

  ngOnInit(): void{
    this.activatedRoute.paramMap.subscribe((param)=>{
    var id = Number(param.get('id'));
    this.getTrans(id);
  })
}

  getTrans(id:number){
    this.serv.getTransactions(id).subscribe(
      data=>{
        this.trans = data;
        this.cd.detectChanges();
      }
    )
  }
}
