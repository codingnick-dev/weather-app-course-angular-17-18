import { Injectable, computed, effect, inject, signal } from '@angular/core';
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

  constructor() {
    effect(() => {
      const currentWeatherValue = this.weatherForecastStore();
      localStorage.setItem('store', JSON.stringify(currentWeatherValue));
    });

    const localStorageString = localStorage.getItem('store');

    this.weatherForecastStore.set(
      localStorageString ? JSON.parse(localStorageString) : {}
    );

    if (Object.keys(this.weatherForecastStore()).length > 0) {
      const today = new Date();
      Object.entries(this.weatherForecastStore()).forEach(
        ([key, forecastData]) => {
          const todayForecastDate = new Date(
            forecastData.weatherData[0].dt * 1000
          );
          if (todayForecastDate.getDate() !== today.getDate()) {
            this.loadOrRefreshForecastForLocation(
              key,
              forecastData.extendedForecast ? undefined : 1
            );
          }
        }
      );
    }
  }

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

  loadOrRefreshForecastForLocation(cityKey: string, timeFrameCount = 30) {
    const { lat, long } = this.weatherForecastStore()[cityKey].location;
    this._weatherDataApiService
      .getDailyForecast(lat, long, timeFrameCount)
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
