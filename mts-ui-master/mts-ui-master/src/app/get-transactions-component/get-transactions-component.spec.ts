import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetTransactionsComponent } from './get-transactions-component';

describe('GetTransactionsComponent', () => {
  let component: GetTransactionsComponent;
  let fixture: ComponentFixture<GetTransactionsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GetTransactionsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetTransactionsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
