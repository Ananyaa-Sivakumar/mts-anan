import { ChangeDetectorRef, Component } from '@angular/core';
import { Account } from '../mts-acc-interface';
import { AccountService } from '../account-service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-get-balance-component',
  standalone: false,
  templateUrl: './get-balance-component.html',
  styleUrl: './get-balance-component.css',
})
export class GetBalanceComponent {
  bal:number | null=null;
  constructor(private serv: AccountService, private cd:ChangeDetectorRef, private activatedRoute : ActivatedRoute){}
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param)=>{
    var id = Number(param.get('id'));
    this.getMyBalance(id);
  })
}

  getMyBalance(id: number){
    this.serv.getBalance(id).subscribe(
      data=>{
        this.bal = data;
        this.cd.detectChanges();
      }
    )
  }
}
