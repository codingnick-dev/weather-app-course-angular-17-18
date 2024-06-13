import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { OWDTOForecastResponse } from '../../models/api/open-weather/ow-dto-forecast-response.interface';
import { NinjaDTOCity } from '../../models/api/ninja/ninja-dto-city.interface';

@Injectable({
  providedIn: 'root',
})
export class WeatherDataApiService {
  private _httpClient = inject(HttpClient);

  apiToken = 'ccc8308375f3c8e3746f8d103476acb1';
  ninjaoApiToken = 'D2vH+ROQCiZ+KFGOoRT7FA==PmgDa7GscCr8LgHR';

  getDailyForecast(lat: number, lon: number, timeStampCount: number) {
    return this._httpClient.get<OWDTOForecastResponse>(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&cnt=${timeStampCount}&appid=${this.apiToken}`
    );
  }

  getQueryCities(query: string) {
    return this._httpClient.get<NinjaDTOCity[]>(
      `https://api.api-ninjas.com/v1/city?name=${query}&limit=10`,
      {
        headers: {
          'X-Api-Key': this.ninjaoApiToken,
        },
      }
    );
  }
}
