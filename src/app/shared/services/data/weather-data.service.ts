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

  weatherForecastStore = signal<WeatherDataStore>({});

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
              extendedForecast: false,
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

  loadOrRefreshForecastForLocation(cityKey: string) {
    const { lat, long } = this.weatherForecastStore()[cityKey].location;
    this._weatherDataApiService
      .getDailyForecast(lat, long, 30)
      .subscribe((forecast) => {
        const today = new Date();
        this.weatherForecastStore.update((currentStoreValue) => {
          return {
            ...currentStoreValue,
            [cityKey]: {
              ...currentStoreValue[cityKey],
              extendedForecast: true,
              weatherData: [
                forecast.list[0],
                ...forecast.list.filter((singleForecast) => {
                  const date = new Date(singleForecast.dt * 1000);
                  return (
                    date.getHours() > 10 &&
                    date.getHours() < 14 &&
                    today.getDate() !== date.getDate()
                  );
                }),
              ].map((responseData) =>
                transformOWDTPForecastWeatherToViewData(responseData)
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
