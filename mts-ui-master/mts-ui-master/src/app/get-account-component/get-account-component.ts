import { ChangeDetectorRef, Component } from '@angular/core';
import { Account } from '../mts-acc-interface'; // Your Account interface
import { AccountService } from '../account-service'; // Your service to fetch account details

@Component({
  selector: 'app-get-account-component',
  standalone: false,
  templateUrl: './get-account-component.html',
  styleUrls: ['./get-account-component.css'],
})
export class GetAccountComponent {
  acct: Account | null = null;  // To store the account details
  accountId: number | null = null; // Account ID input by the user
  errorMessage: string = ''; // To store error messages

  constructor(
    private serv: AccountService, 
    private cd: ChangeDetectorRef
  ) {}

  // Function to fetch account details by Account ID
  getMyAccount(id: number): void {
    this.serv.getAccount(id).subscribe(
      (data) => {
        this.acct = data; // Store the account data in the `acct` variable
        this.errorMessage = ''; // Clear any existing error message
      },
      (error) => {
        this.acct = null; // Clear the account data on error
        this.errorMessage = 'Error fetching account details. Please try again later.'; // Show error message
      }
    );
  }

  // Function to fetch account details when the button is clicked
  fetchAccountDetails(): void {
    if (this.accountId) {
      this.getMyAccount(this.accountId); // Fetch the account details using the entered Account ID
    } else {
      this.errorMessage = 'Please enter a valid Account ID'; // Show error if Account ID is not provided
    }
  }
}
