import { TestBed } from '@angular/core/testing';

import { HomeService } from './home';

describe('HomeService', () => {
  let service: HomeService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return the home data', () => {
    const data = service.getHomeData();

    expect(data.points).toBe(3250);
    expect(data.level).toBe(12);
    expect(data.todayPoints).toBe(120);
  });
});