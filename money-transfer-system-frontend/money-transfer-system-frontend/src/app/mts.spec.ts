import { TestBed } from '@angular/core/testing';

import { Mts } from './mts';

describe('Mts', () => {
  let service: Mts;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Mts);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
