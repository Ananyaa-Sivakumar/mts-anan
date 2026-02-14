import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Getallaccounts } from './getallaccounts';

describe('Getallaccounts', () => {
  let component: Getallaccounts;
  let fixture: ComponentFixture<Getallaccounts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Getallaccounts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Getallaccounts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
