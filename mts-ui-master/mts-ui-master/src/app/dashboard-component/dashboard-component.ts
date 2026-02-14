import { Component, ChangeDetectorRef } from '@angular/core';
import { AccountService } from '../account-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dashboard-component',
  standalone: false,
  templateUrl: './dashboard-component.html',
  styleUrls: ['./dashboard-component.css'],
})
export class DashboardComponent {
  bal: number | null = null;  // To store the balance

  constructor(
    private serv: AccountService,  // Account service for fetching balance
    private cd: ChangeDetectorRef,  // Change detector to trigger change detection manually
    private activatedRoute: ActivatedRoute  // ActivatedRoute to get route parameters
  ) {}

  // This lifecycle hook is triggered when the component is initialized
  ngOnInit(): void {
    // Fetch the accountId from the route parameters
    this.activatedRoute.paramMap.subscribe((param) => {
      const id = Number(param.get('id'));
      this.getMyBalance(id);  // Call method to get the balance for this account ID
    });
  }

  // Method to fetch the account balance by account ID
  getMyBalance(id: number): void {
    this.serv.getBalance(id).subscribe(
      (data) => {
        this.bal = data;  // Store the fetched balance
        this.cd.detectChanges();  // Manually trigger change detection if needed
      },
      (error) => {
        console.error('Error fetching balance:', error);  // Log error if fetching fails
      }
    );
  }
}
