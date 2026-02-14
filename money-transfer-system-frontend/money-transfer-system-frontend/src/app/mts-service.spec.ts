import { TestBed } from '@angular/core/testing';

import { MtsService } from './mts-service';

describe('MtsService', () => {
  let service: MtsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MtsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
