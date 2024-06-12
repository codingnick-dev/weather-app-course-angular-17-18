import { Component } from '@angular/core';
import { WeatherForecastDayComponent } from './weather-forecast-day/weather-forecast-day.component';

@Component({
  selector: 'app-weather-card-forecast',
  standalone: true,
  imports: [WeatherForecastDayComponent],
  templateUrl: './weather-card-forecast.component.html',
  styleUrl: './weather-card-forecast.component.scss',
})
export class WeatherCardForecastComponent {}
