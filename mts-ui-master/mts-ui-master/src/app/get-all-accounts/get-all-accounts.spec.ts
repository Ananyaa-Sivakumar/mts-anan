import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetAllAccounts } from './get-all-accounts';

describe('GetAllAccounts', () => {
  let component: GetAllAccounts;
  let fixture: ComponentFixture<GetAllAccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GetAllAccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetAllAccounts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
