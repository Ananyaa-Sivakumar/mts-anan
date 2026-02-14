import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Getbalancecomponent } from './getbalancecomponent';

describe('Getbalancecomponent', () => {
  let component: Getbalancecomponent;
  let fixture: ComponentFixture<Getbalancecomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Getbalancecomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Getbalancecomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
