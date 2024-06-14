import { Injectable, computed, signal } from '@angular/core';
import { ForecastWeatherViewData } from '../../models/forecast-weather-view-data.interface';
import { WeatherLocation } from '../../models/weather-location.interface';

@Injectable({
  providedIn: 'root',
})
export class WeatherDataService {
  weatherForecastStore = signal<{
    [key: string]: {
      location: WeatherLocation;
      weatherData: ForecastWeatherViewData[];
    };
  }>({
    Chicago: {
      location: { name: 'Chicago', country: 'US' },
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
}
