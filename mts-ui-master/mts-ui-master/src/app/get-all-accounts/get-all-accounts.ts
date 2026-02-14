import { ChangeDetectorRef, Component } from '@angular/core';
import { AccountService } from '../account-service';
import { Account } from '../mts-acc-interface';

@Component({
  selector: 'app-get-all-accounts',
  standalone: false,
  templateUrl: './get-all-accounts.html',
  styleUrl: './get-all-accounts.css',
})
export class GetAllAccounts {
  accts: Account[] = [];
  constructor(private serv: AccountService, private cd:ChangeDetectorRef){}

  ngOnInit(): void{
    this.getActList();
  }

  getActList(){
    this.serv.getAllAccounts().subscribe(
      data=>{
        this.accts = data;
        this.cd.detectChanges();
      }
    )
  }
}



