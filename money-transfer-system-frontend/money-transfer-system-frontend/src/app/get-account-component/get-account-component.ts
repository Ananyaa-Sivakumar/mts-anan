import { ChangeDetectorRef, Component } from '@angular/core';
import { MtsService } from '../mts-service';
import { Account } from '../account';

@Component({
  selector: 'app-get-account-component',
  standalone: false,
  templateUrl: './get-account-component.html',
  styleUrls: ['./get-account-component.css'],
})
export class GetAccountComponent {
  id!: number;
  account?: Account;

  constructor(private service: MtsService, private cd: ChangeDetectorRef) {}

  getAccount() {
    console.log("Button clicked");
    console.log("Id entered: ", this.id);
    this.service.getAccount(this.id).subscribe({
      next: (account: Account) => {
        this.account = account;
      },
      error: (err: number) => {
        alert("Account not found!");
      }
    });
  }
}
