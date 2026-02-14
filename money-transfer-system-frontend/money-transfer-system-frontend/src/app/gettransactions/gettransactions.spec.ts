import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Gettransactions } from './gettransactions';

describe('Gettransactions', () => {
  let component: Gettransactions;
  let fixture: ComponentFixture<Gettransactions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Gettransactions]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Gettransactions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
