import { TestBed } from '@angular/core/testing';
import { Teachersservice } from './teachersservice';

describe('Teachersservice', () => {
  let service: Teachersservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Teachersservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
