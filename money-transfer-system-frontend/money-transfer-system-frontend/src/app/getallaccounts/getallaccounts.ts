import { ChangeDetectorRef, Component } from '@angular/core';
import { MtsService } from '../mts-service';
import { Account } from '../account';

@Component({
  selector: 'app-getallaccounts',
  standalone: false,
  templateUrl: './getallaccounts.html',
  styleUrl: './getallaccounts.css',
})
export class Getallaccounts {
accounts: Account[] = [];
    constructor (private service: MtsService, private cd: ChangeDetectorRef){}
    ngOnInit(): void {
      this.service.getAccounts().subscribe(
      (data: Account[]) => {
        this.accounts = data;
        console.log(this.accounts);
        this.cd.detectChanges()
      }
    );
    }

    getAccountList()
    {
      this.service.getAccounts().subscribe(
      (data: Account[]) => {
        this.accounts = data;
        this.cd.detectChanges()
      }
    );
    }
}
