import { TestBed } from '@angular/core/testing';

import { WeatherDataApiService } from './weather-data-api.service';

describe('WeatherDataApiService', () => {
  let service: WeatherDataApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WeatherDataApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
