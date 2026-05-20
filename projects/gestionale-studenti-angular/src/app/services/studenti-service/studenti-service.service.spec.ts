import { TestBed } from '@angular/core/testing';

import { StudentiServiceService } from './studenti-service.service';

describe('StudentiServiceService', () => {
  let service: StudentiServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentiServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
