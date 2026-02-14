import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Posttransaction } from './posttransaction';

describe('Posttransaction', () => {
  let component: Posttransaction;
  let fixture: ComponentFixture<Posttransaction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Posttransaction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Posttransaction);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
