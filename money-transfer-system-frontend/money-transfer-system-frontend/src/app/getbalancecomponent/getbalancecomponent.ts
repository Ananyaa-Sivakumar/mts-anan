import { Component } from '@angular/core';
import { MtsService } from '../mts-service';


@Component({
  selector: 'app-getbalancecomponent',
  standalone: false,
  templateUrl: './getbalancecomponent.html',
  styleUrl: './getbalancecomponent.css',
})
export class Getbalancecomponent {
  id!: number;
  balance?: number;

  constructor(private service: MtsService){}

  getBalance()
  {
    console.log("Button clicked");
    console.log("Id entered: ", this.id);
    this.service.getBalance(this.id).subscribe({
      next: (data: number) => {
        this.balance = data;
      error: (err: number) => {
        alert("Account not found!")
      }
      }
    });
  }
}
