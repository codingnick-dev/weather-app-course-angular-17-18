import { Component } from '@angular/core';
import { WeatherForecastDayComponent } from './weather-forecast-day/weather-forecast-day.component';
import { ForecastWeatherViewData } from '../../../models/forecast-weather-view-data.interface';

@Component({
  selector: 'app-weather-card-forecast',
  standalone: true,
  imports: [WeatherForecastDayComponent],
  templateUrl: './weather-card-forecast.component.html',
  styleUrl: './weather-card-forecast.component.scss',
})
export class WeatherCardForecastComponent {
  public weatherCardForecastDayForecast: ForecastWeatherViewData = {
    temp: 283,
    dt: new Date().valueOf() / 1000,
    humidity: 0,
    wind_speed: 0,
    weather: { description: 'Light Rain', icon: '10n', main: 'Raining' },
  };
}
