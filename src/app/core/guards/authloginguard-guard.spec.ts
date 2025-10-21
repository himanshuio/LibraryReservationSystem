import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { authloginguardGuard } from './authloginguard-guard';

describe('authloginguardGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => authloginguardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
