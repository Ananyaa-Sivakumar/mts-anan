import { ChangeDetectorRef, Component } from '@angular/core';
import { MtsService } from '../mts-service';
import { Account } from '../account';
import { TransferResponse } from '../transfer-response';
import { TransferRequest } from '../transfer-request';


@Component({
  selector: 'app-posttransaction',
  standalone: false,
  templateUrl: './posttransaction.html',
  styleUrl: './posttransaction.css',
})
export class Posttransaction {

  fromAccountid!: number;
  toAccountid!: number;
  amount!: number;
  response?: TransferResponse;
  request!: TransferRequest;

  constructor(private service: MtsService, private cd: ChangeDetectorRef) {}

  postTransfer() {
    console.log("Button clicked");
    console.log("From account id: ", this.fromAccountid);
    console.log("To account id: ", this.toAccountid);
    console.log("Amount: ", this.amount);
    const request: TransferRequest = {
      fromAccountid: this.fromAccountid,
      toAccountId: this.toAccountid,
      amount: this.amount
};

this.service.postTransfer(request).subscribe({
  next: (data) => { this.response = data; console.log(this.response) },
  error: (err) => { console.error(err); }
});

  }}