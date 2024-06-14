import { Component } from '@angular/core';
import { WeatherCardHeaderComponent } from './weather-card-header/weather-card-header.component';
import { WeatherCardForecastComponent } from './weather-card-forecast/weather-card-forecast.component';
import { ForecastWeatherViewData } from '../../models/forecast-weather-view-data.interface';
import { WeatherLocation } from '../../models/weather-location.interface';

@Component({
  selector: 'app-weather-card',
  standalone: true,
  imports: [WeatherCardHeaderComponent, WeatherCardForecastComponent],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.scss',
})
export class WeatherCardComponent {
  public weatherCardForecastDayForecast: ForecastWeatherViewData = {
    temp: 283,
    dt: new Date().valueOf() / 1000,
    humidity: 10,
    wind_speed: 3.23,
    weather: { description: 'Light Rain', icon: '10n', main: 'Raining' },
  };

  public weatherLocation: WeatherLocation = {
    name: 'Chicago',
    country: 'US',
  };
}
