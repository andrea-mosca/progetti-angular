import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { autorizzazioneStudentiGuard } from './autorizzazione-studenti.guard';

describe('autorizzazioneStudentiGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => autorizzazioneStudentiGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
