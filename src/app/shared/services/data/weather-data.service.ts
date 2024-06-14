import { Injectable, computed, inject, signal } from '@angular/core';
import {
  ForecastWeatherViewData,
  transformOWDTPForecastWeatherToViewData,
} from '../../models/forecast-weather-view-data.interface';
import { WeatherLocation } from '../../models/weather-location.interface';
import { WeatherDataApiService } from '../api/weather-data-api.service';
import { NinjaDTOCity } from '../../models/api/ninja/ninja-dto-city.interface';
import { WeatherDataStore } from '../../models/store/weather-data-store.interface';
import { OWDTOForecastWeatherData } from '../../models/api/open-weather/ow-dto-forecast-weather-data.interface';

@Injectable({
  providedIn: 'root',
})
export class WeatherDataService {
  private _weatherDataApiService = inject(WeatherDataApiService);

  weatherForecastStore = signal<WeatherDataStore>({
    Chicago: {
      location: { name: 'Chicago', country: 'US', lat: 0, long: 0 },
      weatherData: [
        {
          temp: 283,
          dt: new Date().valueOf() / 1000,
          humidity: 10,
          wind_speed: 3.23,
          weather: { description: 'Light Rain', icon: '10n', main: 'Raining' },
        },
      ],
    },
  });

  savedWeatherForecastsKeys = computed(() =>
    Object.keys(this.weatherForecastStore())
  );

  constructor() {}

  getForecastDataForLocation(locationName: string) {
    /* Reason is because the Store returns reference with this
       Which means every change would get applied to the signal state
    */
    return JSON.parse(
      JSON.stringify(this.weatherForecastStore()[locationName])
    ) as {
      location: WeatherLocation;
      weatherData: ForecastWeatherViewData[];
    };
  }

  addForecastLocation(lat: number, long: number, city: NinjaDTOCity) {
    this._weatherDataApiService
      .getDailyForecast(lat, long, 1)
      .subscribe((forecast) => {
        this.weatherForecastStore.update((currentStoreValue) => {
          return {
            ...currentStoreValue,
            [city.name]: {
              location: {
                name: city.name,
                country: city.country,
                lat: city.latitude,
                long: city.longitude,
              },
              weatherData: forecast.list.map(
                (responseData: OWDTOForecastWeatherData) => {
                  return transformOWDTPForecastWeatherToViewData(responseData);
                }
              ),
            },
          };
        });
      });
  }

  deleteForecastForLocation(locationName: string) {
    this.weatherForecastStore.update((currentStoreValue) => {
      delete currentStoreValue[locationName];
      return { ...currentStoreValue };
    });
  }
}
